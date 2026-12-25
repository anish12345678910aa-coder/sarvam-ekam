import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { validDate, validPreferences, validSession } from "../../step-validation.js";

const stepStore = () => getStore({ name: "sarvam-step-tracking", consistency: "strong" });

type StepPreferences = {
  target: number;
  support: string;
  stepLength: number;
  boutMinutes: number;
};

type StepSession = {
  id: string;
  revision: number;
  date: string;
  steps: number;
  seconds: number;
  source: string;
  support: string;
  stepLength: number;
  intervalCount: number;
  intervalSum: number;
  intervalSquares: number;
  oddSum: number;
  evenSum: number;
  scuffs: number;
  effort: number | null;
  updatedAt?: string;
};

type StepDocument = {
  preferences: StepPreferences | null;
  sessions: Record<string, StepSession>;
};

async function readDocument(visitorId: string): Promise<StepDocument> {
  const stored = await stepStore().get(`visitors/${visitorId}`, { type: "json" });
  if (!stored || typeof stored !== "object") return { preferences: null, sessions: {} };
  const document = stored as Partial<StepDocument>;
  return {
    preferences: document.preferences ?? null,
    sessions: document.sessions && typeof document.sessions === "object" ? document.sessions : {},
  };
}

export default async (request: Request, context: Context) => {
  const url = new URL(request.url);
  const respond = (body: unknown, status = 200) => Response.json(body, {
    status, headers: { "Cache-Control": "private, no-store" },
  });
  if (!["GET", "POST", "PUT"].includes(request.method)) return respond({ error: "Method not allowed." }, 405);
  if (request.method !== "GET" && (request.headers.get("origin") !== url.origin || !request.headers.get("content-type")?.startsWith("application/json"))) {
    return respond({ error: "A same-origin JSON request is required." }, 403);
  }
  let visitorId = context.cookies.get("sarvam_steps");
  if (!visitorId || !/^[a-f0-9]{64}$/.test(visitorId)) {
    if (request.method !== "GET") return respond({ error: "Reload the step counter to start a session." }, 401);
    visitorId = Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2, "0")).join("");
    context.cookies.set({ name: "sarvam_steps", value: visitorId, path: "/", httpOnly: true,
      secure: url.protocol === "https:", sameSite: "Strict", maxAge: 60 * 60 * 24 * 365 });
  }
  try {
    const document = await readDocument(visitorId);
    if (request.method === "GET") {
      const date = url.searchParams.get("date");
      if (!validDate(date)) return respond({ error: "A valid date is required." }, 400);
      const since = new Date(`${date}T00:00:00Z`);
      since.setUTCDate(since.getUTCDate() - 29);
      const cutoff = since.toISOString().slice(0, 10);
      const sessions = Object.values(document.sessions)
        .filter(session => session.date >= cutoff)
        .sort((a, b) => b.date.localeCompare(a.date) || (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""))
        .slice(0, 3000);
      return respond({ preferences: document.preferences, sessions });
    }
    if (Number(request.headers.get("content-length") || 0) > 4096) return respond({ error: "Request too large." }, 413);
    const raw = await request.text();
    if (raw.length > 4096) return respond({ error: "Request too large." }, 413);
    let body;
    try { body = JSON.parse(raw); } catch { return respond({ error: "Invalid JSON." }, 400); }
    if (request.method === "PUT") {
      if (!validPreferences(body)) return respond({ error: "Check your target and walking settings." }, 400);
      const { target, support, stepLength, boutMinutes } = body;
      document.preferences = { target, support, stepLength, boutMinutes };
      await stepStore().setJSON(`visitors/${visitorId}`, document);
      return respond({ saved: true });
    }
    if (!validSession(body)) return respond({ error: "Check the walking session values." }, 400);
    const { id, date, steps, seconds, source, support, stepLength, intervalCount, intervalSum, intervalSquares, oddSum, evenSum, scuffs, effort } = body;
    const revision = body.revision ?? 0;
    const existing = document.sessions[id];
    // Cumulative snapshots make retries idempotent. Older requests cannot overwrite newer progress.
    if (existing && (existing.revision > revision || existing.steps > steps || existing.seconds > seconds || existing.scuffs > scuffs)) {
      return respond({ saved: true });
    }
    document.sessions[id] = { id, date, steps, seconds, source, support, stepLength, intervalCount, intervalSum, intervalSquares, oddSum, evenSum, scuffs, effort, revision, updatedAt: new Date().toISOString() };
    await stepStore().setJSON(`visitors/${visitorId}`, document);
    return respond({ saved: true });
  } catch {
    return respond({ error: "Step saving is unavailable. Keep this page open and retry." }, 503);
  }
};

export const config: Config = { path: "/api/steps" };
