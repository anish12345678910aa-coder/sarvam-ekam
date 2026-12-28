import { getStore } from "@netlify/blobs";

const PATIENT_COOKIE = "drift_patient_session";
const CAREGIVER_COOKIE = "drift_caregiver_session";
const TOKEN_PATTERN = /^[0-9a-f]{64}$/;

export type PatientSession = { token: string; username: string };
export type CaregiverSession = { token: string; email: string };

export async function readPatientSession(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(new RegExp(`${PATIENT_COOKIE}=([a-f0-9]{64})`));
  if (!match) return null;
  const token = match[1];
  const session = (await getStore({ name: "patient-sessions", consistency: "strong" }).get(token, {
    type: "json",
  })) as { username: string; expiresAt: number } | null;
  if (!session || session.expiresAt < Date.now()) return null;
  return { token, username: session.username } satisfies PatientSession;
}

export async function readCaregiverSession(request: Request): Promise<CaregiverSession | null> {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(new RegExp(`${CAREGIVER_COOKIE}=([a-f0-9]{64})`));
  if (!match) return null;
  const token = match[1];
  const session = (await getStore({ name: "caregiver-sessions", consistency: "strong" }).get(token, {
    type: "json",
  })) as { email: string; expiresAt: number } | null;
  if (!session || session.expiresAt < Date.now()) return null;
  return { token, email: session.email };
}
