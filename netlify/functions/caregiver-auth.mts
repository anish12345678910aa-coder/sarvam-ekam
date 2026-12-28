import { getStore } from "@netlify/blobs";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { Config, Context } from "@netlify/functions";
import { readCaregiverSession } from "./lib/sessions.mts";

const SESSION_COOKIE = "drift_caregiver_session";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

type CaregiverRecord = { email: string; hash: string; createdAt: string; patients: string[] };

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

function verifyPassword(password: string, stored: string) {
  const [salt, digest] = stored.split(":");
  if (!salt || !digest) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(digest, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

async function createSession(email: string) {
      const token = randomBytes(32).toString("hex");
  await getStore({ name: "caregiver-sessions", consistency: "strong" }).set(
    token,
    JSON.stringify({ email, expiresAt: Date.now() + SESSION_MAX_AGE * 1000 }),
  );
  return token;
}

export default async (request: Request, context: Context) => {
  const isSecure = new URL(request.url).protocol === "https:";
  const cookie = {
    name: SESSION_COOKIE,
    path: "/",
    httpOnly: true,
    secure: isSecure,
    sameSite: "Lax" as const,
  };

  try {
    if (request.method === "GET") {
      const session = await readCaregiverSession(request);
      if (!session) return Response.json({ caregiver: null });
      const record = (await getStore({ name: "caregivers", consistency: "strong" }).get(
        session.email,
        { type: "json" },
      )) as CaregiverRecord | null;
      return Response.json({ caregiver: { email: session.email, patients: record?.patients ?? [] } });
    }

    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405 });
    }

    const body = await request.json();
    const action = typeof body?.action === "string" ? body.action : "";

    if (action === "register") {
      const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body?.password === "string" ? body.password : "";

      if (!EMAIL_PATTERN.test(email) || email.length > 254) {
        return Response.json({ error: "Enter a valid email address." }, { status: 400 });
      }
      if (password.length < 8 || password.length > 128) {
        return Response.json({ error: "Use a password of at least 8 characters." }, { status: 400 });
      }

      const store = getStore({ name: "caregivers", consistency: "strong" });
      const existing = await store.get(email, { type: "json" });
      if (existing) {
        return Response.json({ error: "That email is already registered. Please sign in." }, { status: 400 });
      }

      const record: CaregiverRecord = {
        email,
        hash: hashPassword(password),
        createdAt: new Date().toISOString(),
        patients: [],
      };
      await store.set(email, JSON.stringify(record));
      const token = await createSession(email);
      context.cookies.set({ ...cookie, value: token, maxAge: SESSION_MAX_AGE });
      return Response.json({ caregiver: { email, patients: [] } }, { status: 201 });
    }

    if (action === "login") {
      const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body?.password === "string" ? body.password : "";

      const record = (await getStore({ name: "caregivers", consistency: "strong" }).get(email, {
        type: "json",
      })) as CaregiverRecord | null;
      if (!record || !verifyPassword(password, record.hash)) {
        return Response.json({ error: "Email or password is not right." }, { status: 401 });
      }

      const token = await createSession(email);
      context.cookies.set({ ...cookie, value: token, maxAge: SESSION_MAX_AGE });
      return Response.json({ caregiver: { email, patients: record.patients ?? [] } });
    }

    if (action === "logout") {
      const session = await readCaregiverSession(request);
      if (session) {
        await getStore({ name: "caregiver-sessions", consistency: "strong" }).delete(session.token);
      }
      context.cookies.set({ ...cookie, value: "", maxAge: 0 });
      return Response.json({ caregiver: null });
    }

    return Response.json({ error: "Unknown action." }, { status: 400 });
  } catch (error) {
    console.error("Caregiver auth request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Sign-in is unavailable right now." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/caregiver/auth",
};
