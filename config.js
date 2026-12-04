// Public settings only. The anon key is designed to be public: Row Level Security and MFA protect the data.
// NEVER put the service_role key here or anywhere in the browser.
window.APP_CONFIG = {
  APP_NAME: "",              // TYPE THE CLIENT'S SYSTEM NAME HERE, e.g. "Zuri Credit". It shows in the browser tab, header and sign-in screens

  REQUIRE_MFA: false,        // false = password only (current choice). true = also ask for an authenticator code. Must match the database setting in 003_mfa_switch.sql
  SUPABASE_URL: "https://eztmrwfjavahjvfuacds.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Rt04UKMJvsmWezF_TqUWXA_qPEJshBz"
};
