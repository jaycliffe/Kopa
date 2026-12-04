// Issues a guarantor code in the database (service role) and texts it to the GUARANTOR's phone via Africa's Talking.
// The officer never sees the code: it only ever travels DB -> this function -> SMS.
import { cors, env, json, mfaUser, serviceClient } from "../_shared.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json(405, { ok: false, message: "Method not allowed." });
  const actor = await mfaUser(req);
  if (!actor) return json(401, { ok: false, message: "Sign in with two-factor verification." });
  const { borrower_id } = await req.json().catch(() => ({}));
  if (!/^[0-9a-f-]{36}$/.test(String(borrower_id))) return json(400, { ok: false, message: "Invalid request." });

  const { data: r, error } = await serviceClient().rpc("guarantor_issue_code", { p_actor: actor, p_borrower: borrower_id });
  if (error || !r?.ok) return json(403, { ok: false, message: r?.message ?? "Not allowed." });

  const res = await fetch("https://api.africastalking.com/version1/messaging", {
    method: "POST",
    headers: { apiKey: env("AT_API_KEY"), "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams({ username: env("AT_USERNAME"), to: r.phone, message: `${env("APP_NAME") || "Your lender"}: ${r.code} is the code to confirm you are a guarantor. Never share it except with the loan officer in person. Expires in 15 minutes.` }),
  });
  if (!res.ok) return json(502, { ok: false, message: "The SMS could not be sent. Try again shortly." });
  return json(200, { ok: true });            // the code is never returned to the browser
});
