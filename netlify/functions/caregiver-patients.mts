import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { readCaregiverSession } from "./lib/sessions.mts";

const USERNAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,23}$/;
const MAX_PATIENTS = 20;

type CaregiverRecord = { email: string; hash: string; createdAt: string; patients: string[] };

async function readCaregiver(email: string) {
  return (await getStore({ name: "caregivers", consistency: "strong" }).get(email, {
    type: "json",
  })) as CaregiverRecord | null;
}

export default async (request: Request, context: Context) => {
  const session = await readCaregiverSession(request);
  if (!session) {
    return Response.json({ error: "Please sign in as a caregiver." }, { status: 401 });
  }

  try {
    if (request.method === "GET") {
      const record = await readCaregiver(session.email);
      const patients: { username: string; createdAt: string | null }[] = [];
      for (const username of record?.patients ?? []) {
        const profile = (await getStore({ name: "patients", consistency: "strong" }).get(username, {
          type: "json",
        })) as { username: string; createdAt: string } | null;
        patients.push({ username, createdAt: profile?.createdAt ?? null });
      }
      return Response.json({ patients });
    }

    if (request.method === "POST") {
      const body = await request.json();
      const username = typeof body?.username === "string" ? body.username.trim() : "";

      if (!USERNAME_PATTERN.test(username)) {
        return Response.json({ error: "That is not a valid patient name." }, { status: 400 });
      }

      const profile = await getStore({ name: "patients", consistency: "strong" }).get(username, { type: "json" });
      if (!profile) {
        return Response.json(
          { error: "No patient with that name has talked to VYASYA yet. Ask them to set their name first." },
          { status: 404 },
        );
      }

      const store = getStore({ name: "caregivers", consistency: "strong" });
      const record = (await readCaregiver(session.email)) as CaregiverRecord;
      const patients = Array.isArray(record.patients) ? record.patients : [];
      if (!patients.includes(username)) {
        if (patients.length >= MAX_PATIENTS) {
          return Response.json({ error: "Twenty patients is the limit for one caregiver." }, { status: 400 });
        }
        patients.push(username);
        await store.set(session.email, JSON.stringify({ ...record, patients }));
      }
      return Response.json({ patients: patients.sort() }, { status: 201 });
    }

    if (request.method === "DELETE") {
      const body = await request.json();
      const username = typeof body?.username === "string" ? body.username.trim() : "";

      const store = getStore({ name: "caregivers", consistency: "strong" });
      const record = await readCaregiver(session.email);
      if (!record || !record.patients.includes(username)) {
        return Response.json({ error: "That patient is not on your list." }, { status: 404 });
      }

      const patients = record.patients.filter((name) => name !== username);
      await store.set(session.email, JSON.stringify({ ...record, patients }));
      return Response.json({ patients });
    }

    return Response.json({ error: "Method not allowed." }, { status: 405 });
  } catch (error) {
    console.error("Caregiver patients request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "The patient list is unavailable right now." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/caregiver/patients",
};
