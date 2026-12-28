import { getStore } from "@netlify/blobs";
import { randomBytes } from "node:crypto";
import type { Config, Context } from "@netlify/functions";
import { readPatientSession } from "./lib/sessions.mts";

const SESSION_COOKIE = "drift_patient_session";
const USERNAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,23}$/;
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

async function createSession(username: string) {
  const token = randomBytes(32).toString("hex");
  await getStore({ name: "patient-sessions", consistency: "strong" }).set(
    token,
    JSON.stringify({ username, expiresAt: Date.now() + SESSION_MAX_AGE * 1000 }),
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
      const session = await readPatientSession(request);
      if (!session) return Response.json({ patient: null });
      return Response.json({ patient: { username: session.username } });
    }

    if (request.method === "POST") {
      const body = await request.json();
      const username = typeof body?.username === "string" ? body.username.trim() : "";

      if (!USERNAME_PATTERN.test(username)) {
        return Response.json(
          { error: "Use 2-24 characters: letters, numbers, dots, dashes or underscores." },
          { status: 400 },
        );
      }

      const profileStore = getStore({ name: "patients", consistency: "strong" });
      const existing = await profileStore.get(username, { type: "json" });
      await profileStore.set(
        username,
        JSON.stringify({
          username,
          createdAt: existing && typeof (existing as { createdAt?: string }).createdAt === "string" ? (existing as { createdAt: string }).createdAt : new Date().toISOString(),
          lastSeen: new Date().toISOString(),
        }),
      );

      const token = await createSession(username);
      context.cookies.set({ ...cookie, value: token, maxAge: SESSION_MAX_AGE });
      return Response.json({ patient: { username } }, { status: 201 });
    }

    if (request.method === "DELETE") {
      const session = await readPatientSession(request);
      if (session) {
        await getStore({ name: "patient-sessions", consistency: "strong" }).delete(session.token);
      }
      context.cookies.set({ ...cookie, value: "", maxAge: 0 });
      return Response.json({ patient: null });
    }

    return Response.json({ error: "Method not allowed." }, { status: 405 });
  } catch (error) {
    console.error("Patient session request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Sign-in is unavailable right now." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/patient",
};
