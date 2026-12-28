import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";
import { readCaregiverSession } from "./lib/sessions.mts";

const MAX_EXCHANGES_IN_PROMPT = 20;
const USERNAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,23}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

type LogEntry = { at?: string; user?: string; vyasya?: string; concern?: string };

function istDate(offsetDays = 0) {
  const date = new Date(Date.now() - offsetDays * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(date);
}

function extractJsonObject(content: string) {
  const start = content.indexOf("{");
  const end = content.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(content.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function templateSummary(log: LogEntry[]) {
  const urgent = log.filter((entry) => entry.concern === "urgent").length;
  return [
    `${log.length} conversation${log.length === 1 ? "" : "s"} with VYASYA on this day.`,
    urgent
      ? `${urgent} moment${urgent === 1 ? "" : "s"} flagged as needing a doctor's attention. Please check in with the patient.`
      : "Nothing urgent came up in the conversations.",
  ].join(" ");
}

async function generateSummary(log: LogEntry[], apiKey: string) {
  const transcript = log
    .slice(-MAX_EXCHANGES_IN_PROMPT)
    .map((entry) => `Patient: ${entry.user ?? ""}\nVYASYA: ${entry.vyasya ?? ""}`)
    .join("\n\n");

  try {
    const response = await fetch("https://api.sarvam.ai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "sarvam-105b-conversations",
        messages: [
          {
            role: "system",
            content:
              'You write a short daily summary for a caregiver about a post-rehabilitation patient\'s day, based on their VYASYA companion conversations. Reply with ONLY a JSON object: {"summary": "<warm, clear text of 3-5 short sentences: how the patient seemed, what they talked about, any concern that deserves a caregiver\'s attention, and one gentle suggestion. No headings, no lists, no medical advice>"}',
          },
          {
            role: "user",
            content: `The day's conversations (may be in any Indian language; write the summary in simple English):\n\n${transcript}`,
          },
        ],
        temperature: 0.6,
        max_tokens: 300,
      }),
    });
    if (!response.ok) {
      console.error("VYASYA caregiver summary generation failed", response.status, await response.text());
      return null;
    }
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const content = (data.choices?.[0]?.message?.content ?? "").trim();
    const parsed = extractJsonObject(content);
    const summary = typeof parsed?.summary === "string" && parsed.summary.trim().length > 40
      ? parsed.summary.trim().slice(0, 1200)
      : content.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    return summary.length > 40 ? summary.slice(0, 1200) : null;
  } catch (error) {
    console.error("VYASYA caregiver summary generation failed", error instanceof Error ? error.message : "Unknown error");
    return null;
  }
}

export default async (request: Request) => {
  const session = await readCaregiverSession(request);
  if (!session) {
    return Response.json({ error: "Please sign in as a caregiver." }, { status: 401 });
  }

  try {
    const url = new URL(request.url);
    const username = url.searchParams.get("username") ?? "";
    const dateParam = url.searchParams.get("date") ?? "";
    const date = DATE_PATTERN.test(dateParam) ? dateParam : istDate();

    if (!USERNAME_PATTERN.test(username)) {
      return Response.json({ error: "That is not a valid patient name." }, { status: 400 });
    }

    const caregiver = (await getStore({ name: "caregivers", consistency: "strong" }).get(session.email, {
      type: "json",
    })) as { patients?: string[] } | null;
    if (!caregiver?.patients?.includes(username)) {
      return Response.json({ error: "This patient is not on your list." }, { status: 403 });
    }

    const log = (await getStore({ name: "vyasya-logs", consistency: "strong" }).get(
      `patients/${username}/${date}`,
      { type: "json" },
    )) as LogEntry[] | null;
    const interactions = Array.isArray(log) ? log : [];

    let summary: string | null = null;
    if (interactions.length) {
      summary = (await getStore({ name: "vyasya-summaries", consistency: "strong" }).get(
        `patients/${username}/${date}`,
        { type: "json" },
      )) as string | null;
      if (!summary && process.env.SARVAM_API_KEY) {
        summary = await generateSummary(interactions, process.env.SARVAM_API_KEY);
        if (summary) {
          await getStore({ name: "vyasya-summaries", consistency: "strong" }).set(
            `patients/${username}/${date}`,
            JSON.stringify(summary),
          );
        }
      }
    }

    return Response.json({
      username,
      date,
      summary: summary || (interactions.length ? templateSummary(interactions) : ""),
      interactions: interactions.map((entry) => ({
        at: entry.at ?? "",
        user: entry.user ?? "",
        vyasya: entry.vyasya ?? "",
        concern: entry.concern === "urgent" ? "urgent" : "ok",
      })),
    });
  } catch (error) {
    console.error("Caregiver logs request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "The logs are unavailable right now." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/caregiver/logs",
};
