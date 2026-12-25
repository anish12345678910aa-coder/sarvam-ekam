import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

const SESSION_COOKIE = "drift_score_session";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const scoreStore = getStore({ name: "word-fade-scores", consistency: "strong" });

type ScoreDocument = {
  dailyScores: Record<string, number>;
};

function getVisitorId(request: Request, context: Context) {
  const currentId = context.cookies.get(SESSION_COOKIE);
  if (currentId && UUID_PATTERN.test(currentId)) return currentId;

  const visitorId = crypto.randomUUID();
  context.cookies.set({
    name: SESSION_COOKIE,
    value: visitorId,
    path: "/",
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "Lax",
    maxAge: 60 * 60 * 24 * 365 * 2,
  });
  return visitorId;
}

function isValidDate(value: string) {
  if (!DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

async function getScoreDocument(visitorId: string): Promise<ScoreDocument> {
  const stored = await scoreStore.get(`visitors/${visitorId}`, { type: "json" });
  if (!stored || typeof stored !== "object" || !("dailyScores" in stored)) {
    return { dailyScores: {} };
  }

  const dailyScores = Object.fromEntries(
    Object.entries((stored as ScoreDocument).dailyScores ?? {}).filter(
      ([date, score]) => isValidDate(date) && Number.isInteger(score) && score >= 0,
    ),
  );
  return { dailyScores };
}

function scoreSummary(document: ScoreDocument, currentDate: string) {
  const history = Object.entries(document.dailyScores)
    .map(([date, score]) => ({ date, score }))
    .sort((left, right) => right.date.localeCompare(left.date))
    .slice(0, 90);

  return {
    cumulativeScore: Object.values(document.dailyScores).reduce((total, score) => total + score, 0),
    dayScore: document.dailyScores[currentDate] ?? 0,
    history,
  };
}

export default async (request: Request, context: Context) => {
  const visitorId = getVisitorId(request, context);

  try {
    if (request.method === "GET") {
      const currentDate = new URL(request.url).searchParams.get("date") ?? "";
      if (!isValidDate(currentDate)) {
        return Response.json({ error: "A valid local date is required." }, { status: 400 });
      }
      return Response.json(scoreSummary(await getScoreDocument(visitorId), currentDate));
    }

    if (request.method === "POST") {
      const body = await request.json();
      const points = body?.points;
      const scoreDate = typeof body?.date === "string" ? body.date : "";

      if (!Number.isInteger(points) || points < 1 || points > 12 || !isValidDate(scoreDate)) {
        return Response.json({ error: "Invalid score update." }, { status: 400 });
      }

      const document = await getScoreDocument(visitorId);
      document.dailyScores[scoreDate] = (document.dailyScores[scoreDate] ?? 0) + points;
      await scoreStore.setJSON(`visitors/${visitorId}`, document);

      return Response.json(scoreSummary(document, scoreDate));
    }

    return Response.json({ error: "Method not allowed." }, { status: 405 });
  } catch (error) {
    console.error("Score request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Scores are unavailable right now." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/scores",
};
