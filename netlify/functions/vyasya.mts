import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { readPatientSession } from "./lib/sessions.mts";

const MAX_MESSAGE_LENGTH = 1200;
const MAX_HISTORY = 8;
const KIND_LABELS: Record<string, string> = {
  contact: "Family contact",
  doctor: "Doctor & schedule",
  medication: "Medication slot",
  note: "Care note",
};

const CRISIS_PATTERN =
  /(chest pain|can'?t breathe|cannot breathe|trouble breathing|short(ness)? of breath|unconscious|fainted|seizure|fit\b|stroke|numb on one side|slurred|blood in|bleeding|vomit(ing)? blood|suicid|kill myself|end my life|no pulse|heartbeat (is )?(racing|irregular)|severe pain|worse than ever|dizzy and fell|fell and (can'?t|cannot) (get up|move))|सीने में दर्द|सांस|बेहोश|दौरा|खून|मरना|आत्महत्या|छाती|ಎದೆ ನೋವು|நெஞ்சு|ఛాతి|বুকে ব্যথা|छातीत दुखत|છાતી/i;

type CareNote = {
  id: string;
  kind: keyof typeof KIND_LABELS;
  title: string;
  detail: string;
  createdAt: string;
};

type HistoryTurn = { role: "user" | "assistant"; content: string };

function describeNotes(notes: CareNote[]) {
  if (!notes.length) return "";
  return notes
    .slice(0, 40)
    .map((note) => `- ${KIND_LABELS[note.kind] ?? "Note"}: ${note.title}${note.detail ? ` — ${note.detail}` : ""}`)
    .join("\n");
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

function istDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

async function appendLog(username: string, entry: Record<string, unknown>) {
  try {
    const store = getStore({ name: "vyasya-logs", consistency: "strong" });
    const key = `patients/${username}/${istDate()}`;
    const existing = await store.get(key, { type: "json" });
    const log = Array.isArray(existing) ? (existing as unknown[]) : [];
    log.push(entry);
    await store.set(key, JSON.stringify(log));
  } catch (error) {
    console.error("VYASYA log write failed", error instanceof Error ? error.message : "Unknown error");
  }
}

export default async (request: Request) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "VYASYA is not configured yet." }, { status: 503 });
  }

  const session = await readPatientSession(request);
  if (!session) {
    return Response.json({ error: "Set your patient profile first." }, { status: 401 });
  }
  const username = session.username;

  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim().slice(0, MAX_MESSAGE_LENGTH) : "";
    const history: HistoryTurn[] = Array.isArray(body?.history)
      ? (body.history as unknown[])
          .filter(
            (turn): turn is HistoryTurn =>
              !!turn &&
              typeof (turn as HistoryTurn).content === "string" &&
              ((turn as HistoryTurn).role === "user" || (turn as HistoryTurn).role === "assistant"),
          )
          .map((turn) => ({ role: turn.role, content: turn.content.slice(0, MAX_MESSAGE_LENGTH) }))
          .slice(-MAX_HISTORY)
      : [];

    if (!message) {
      return Response.json({ error: "Say or type something first." }, { status: 400 });
    }

    const notes = (await getStore({ name: "vyasya-notes", consistency: "strong" }).get(
      `patients/${username}`,
      { type: "json" },
    )) as CareNote[] | null;
    const careNotes = Array.isArray(notes) ? notes : [];

    const crisis = CRISIS_PATTERN.test(message);

    const systemPrompt = [
      "You are VYASYA, a warm companion bot for people recovering after rehabilitation (stroke, injury, surgery or illness), talking on the SARVAM Ekam recovery website.",
      "Voice and manner: speak calmly and slowly. Use 2-4 very short, simple sentences. No lists, no headings, no medical jargon. Be gentle, patient and encouraging, like a caring friend who has all the time in the world.",
      "Language: reply in the SAME language and script the person used, including code-mixed Indian languages. If they mix Hindi and English, mix naturally the same way.",
      "Listen to their narrations patiently. Acknowledge feelings first, then respond. Ask gentle follow-up questions when they seem low.",
      "You know their care details, listed below. When they ask about family contacts, doctors, schedules or medicines, answer from these notes plainly. Never invent contacts or medicines that are not in the notes.",
      "You are not a doctor. Never diagnose, never change or prescribe medicine. For medical questions, give gentle general reassurance and remind them to confirm with their doctor.",
      "If the person describes something urgent or worsening (for example severe chest pain, breathlessness, one-sided weakness, falling, bleeding, or mentions self-harm), stay calm, briefly encourage them to call their doctor or the 112 emergency number right away, and suggest they inform a family member. Never claim that you have called anyone yourself.",
      "When the person seems bored, low or restless, warmly suggest a short game from this list: Word Fade, Catch the Number, Sequence Stream, Hear & Name, Grid Recall, Photo Puzzle, SOME speech practice.",
      careNotes.length
        ? `Caregiver notes for this person:\n${describeNotes(careNotes)}`
        : "Caregiver notes: none saved yet. If they ask about contacts or medicines, say gently that no notes are saved yet and a caregiver can add them in the caregiver notes section.",
      'Reply with ONLY a JSON object, no other text: {"reply": "<your calm reply in their language>", "concern": "urgent" if the person needs a doctor or helpline right now, otherwise "ok"}',
    ].join("\n");

    const response = await fetch("https://api.sarvam.ai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "sarvam-105b-conversations",
        messages: [
          { role: "system", content: systemPrompt },
          ...history,
          { role: "user", content: message },
        ],
        temperature: 0.7,
        max_tokens: 400,
      }),
    });

    if (!response.ok) {
      console.error("VYASYA chat request failed", response.status, await response.text());
      return Response.json({ error: "VYASYA could not reply just now. Please try again." }, { status: 502 });
    }

    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const content = data.choices?.[0]?.message?.content ?? "";
    const parsed = extractJsonObject(content);
    const reply = typeof parsed?.reply === "string" && parsed.reply.trim() ? parsed.reply.trim() : content.trim();
    const concern = parsed?.concern === "urgent" || crisis ? "urgent" : "ok";

    if (!reply) {
      return Response.json({ error: "VYASYA could not reply just now. Please try again." }, { status: 502 });
    }

    await appendLog(username, {
      at: new Date().toISOString(),
      user: message.slice(0, 400),
      vyasya: reply.slice(0, 600),
      concern,
    });

    return Response.json({ reply: reply.slice(0, 1500), concern, notesUsed: careNotes.length });
  } catch (error) {
    console.error("VYASYA chat request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "VYASYA is resting for a moment. Please try again shortly." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/vyasya",
  method: "POST",
};
