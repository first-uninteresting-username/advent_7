export const DATA_DIR = process.env.AD_7_PUBLIC_DIR ?? "./public";
export const OIDC_CLIENT_ID = process.env.AD_7_OIDC_CLIENT_ID ?? "";
export const OIDC_CLIENT_SECRET = process.env.AD_7_OIDC_CLIENT_SECRET ?? "";
export const OIDC_REDIRECT_URI =
  process.env.AD_7_OIDC_REDIRECT_URI ?? "http://localhost:3124/auth/callback";
