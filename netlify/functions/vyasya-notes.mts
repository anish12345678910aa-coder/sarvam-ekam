import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";
import { readPatientSession } from "./lib/sessions.mts";

const KINDS = new Set(["contact", "doctor", "medication", "note"]);
const MAX_NOTES = 60;

type CareNote = {
  id: string;
  kind: string;
  title: string;
  detail: string;
  createdAt: string;
};

function sortNotes(notes: CareNote[]) {
  return notes.sort((first, second) => second.createdAt.localeCompare(first.createdAt));
}

export default async (request: Request) => {
  const session = await readPatientSession(request);
  if (!session) {
    return Response.json({ error: "Set your patient profile first." }, { status: 401 });
  }
  const notesKey = `patients/${session.username}`;

  try {
    const store = getStore({ name: "vyasya-notes", consistency: "strong" });
    const data = await store.get(notesKey, { type: "json" });
    const notes = Array.isArray(data) ? (data as CareNote[]) : [];

    if (request.method === "GET") {
      return Response.json({ notes });
    }

    if (request.method === "POST") {
      const body = await request.json();
      const kind = typeof body?.kind === "string" && KINDS.has(body.kind) ? body.kind : "";
      const title = typeof body?.title === "string" ? body.title.trim().slice(0, 80) : "";
      const detail = typeof body?.detail === "string" ? body.detail.trim().slice(0, 500) : "";

      if (!kind || !title) {
        return Response.json({ error: "Pick a type and add a short label." }, { status: 400 });
      }
      if (notes.length >= MAX_NOTES) {
        return Response.json({ error: "The notes shelf is full. Remove an older note first." }, { status: 400 });
      }

      const note: CareNote = {
        id: crypto.randomUUID(),
        kind,
        title,
        detail,
        createdAt: new Date().toISOString(),
      };
      await store.set(notesKey, JSON.stringify(sortNotes([note, ...notes])));
      return Response.json({ note }, { status: 201 });
    }

    if (request.method === "DELETE") {
      const body = await request.json();
      const id = typeof body?.id === "string" ? body.id : "";

      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
        return Response.json({ error: "Invalid note." }, { status: 400 });
      }
      if (!notes.some((note) => note.id === id)) {
        return Response.json({ error: "Note not found." }, { status: 404 });
      }

      await store.set(notesKey, JSON.stringify(notes.filter((note) => note.id !== id)));
      return Response.json({ id });
    }

    return Response.json({ error: "Method not allowed." }, { status: 405 });
  } catch (error) {
    console.error("VYASYA notes request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Notes are unavailable right now." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/vyasya/notes",
};
