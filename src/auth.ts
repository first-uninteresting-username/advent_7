import type { BunRequest } from "bun";
import { OIDC_CLIENT_ID, OIDC_CLIENT_SECRET, OIDC_REDIRECT_URI } from "./env";

const ISSUER = "https://auth.hackclub.com";
const AUTHORIZE_URL = `${ISSUER}/oauth/authorize`;
const TOKEN_URL = `${ISSUER}/oauth/token`;
const USERINFO_URL = `${ISSUER}/oauth/userinfo`;

export type User = { sub: string; name?: string; nickname?: string };

const sessions = new Map<string, User>();

function randomToken() {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString(
    "base64url",
  );
}

export function getUser(req: BunRequest): User | null {
  const sessionId = req.cookies.get("session");
  return sessionId ? (sessions.get(sessionId) ?? null) : null;
}

export function login(req: BunRequest) {
  const state = randomToken();
  req.cookies.set("oidc_state", state, {
    httpOnly: true,
    sameSite: "lax",
    path: "/auth",
    maxAge: 600,
  });
  const url = new URL(AUTHORIZE_URL);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", OIDC_CLIENT_ID);
  url.searchParams.set("redirect_uri", OIDC_REDIRECT_URI);
  url.searchParams.set("scope", "openid profile");
  url.searchParams.set("state", state);
  return Response.redirect(url.toString(), 302);
}

export async function callback(req: BunRequest) {
  const params = new URL(req.url).searchParams;
  const code = params.get("code");
  const state = params.get("state");
  const expectedState = req.cookies.get("oidc_state");
  req.cookies.delete("oidc_state", { path: "/auth" });
  if (!code || !state || state !== expectedState) {
    return new Response("Invalid login callback", { status: 400 });
  }

  const tokenRes = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: OIDC_REDIRECT_URI,
      client_id: OIDC_CLIENT_ID,
      client_secret: OIDC_CLIENT_SECRET,
    }),
  });
  if (!tokenRes.ok) {
    return new Response("Token exchange failed", { status: 502 });
  }
  const { access_token } = (await tokenRes.json()) as { access_token: string };

  const userRes = await fetch(USERINFO_URL, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
  if (!userRes.ok) {
    return new Response("Userinfo request failed", { status: 502 });
  }
  const user = (await userRes.json()) as User;

  const sessionId = randomToken();
  sessions.set(sessionId, user);
  req.cookies.set("session", sessionId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return new Response(null, { status: 302, headers: { Location: "/" } });
}

export function me(req: BunRequest) {
  const user = getUser(req);
  return user
    ? Response.json(user)
    : Response.json({ error: "Not logged in" }, { status: 401 });
}

export function logout(req: BunRequest) {
  const sessionId = req.cookies.get("session");
  if (sessionId) sessions.delete(sessionId);
  req.cookies.delete("session", { path: "/" });
  return new Response(null, { status: 302, headers: { Location: "/" } });
}
