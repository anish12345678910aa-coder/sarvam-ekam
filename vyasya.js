(function () {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const LANGUAGES = {
    "en-IN": "English (India)",
    "hi-IN": "Hindi",
    "bn-IN": "Bangla",
    "ta-IN": "Tamil",
    "te-IN": "Telugu",
    "mr-IN": "Marathi",
    "gu-IN": "Gujarati",
    "kn-IN": "Kannada",
    "ml-IN": "Malayalam",
    "pa-IN": "Punjabi",
    "od-IN": "Odia",
  };
  const KIND_LABELS = {
    contact: "Family contact",
    doctor: "Doctor & schedule",
    medication: "Medication slot",
    note: "Care note",
  };

  const GREETING = {
    "en-IN":
      "Hello, I am VYASYA. I am here to keep you company while you recover. Tell me how you feel today, in any language you like, by voice or by typing.",
    "hi-IN":
      "नमस्ते, मैं व्यस्य हूँ। मैं आपकी रिकवरी में आपके साथ हूँ। आज आप कैसा महसूस कर रहे हैं, आवाज़ में या लिखकर बताइए।",
  };
  const GREETING_FALLBACK = GREETING["en-IN"];

  const state = {
    messages: [],
    recording: false,
    recorder: null,
    chunks: [],
    stream: null,
    speaking: false,
    currentAudio: null,
    discardRecording: false,
    notesLoaded: false,
    notes: [],
    patient: null,
  };

  async function checkPatient() {
    try {
      const response = await fetch("/api/patient");
      const data = await response.json().catch(() => ({}));
      state.patient = data?.patient ?? null;
    } catch {
      state.patient = null;
    }
    updateGate();
    if (state.patient && !state.messages.length) {
      const language = byId("vyasya-language").value;
      addMessage("assistant", GREETING[language] || GREETING_FALLBACK, false);
    }
  }

  function updateGate() {
    const gate = byId("vyasya-gate");
    const badge = byId("vyasya-patient-badge");
    const signedIn = Boolean(state.patient);
    gate.hidden = signedIn;
    badge.hidden = !signedIn;
    if (signedIn) badge.textContent = `Talking as ${state.patient.username}`;
  }

  async function startPatient(event) {
    event.preventDefault();
    const username = byId("vyasya-gate-name").value.trim();
    if (!username) return;
    try {
      const response = await fetch("/api/patient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.patient) {
        byId("vyasya-gate-status").textContent = data.error || "That name could not be set. Please try again.";
        return;
      }
      state.patient = data.patient;
      byId("vyasya-gate-name").value = "";
      byId("vyasya-gate-status").textContent = "";
      updateGate();
      if (!state.messages.length) {
        const language = byId("vyasya-language").value;
        addMessage("assistant", GREETING[language] || GREETING_FALLBACK, false);
      }
    } catch {
      byId("vyasya-gate-status").textContent = "That name could not be set. Please try again.";
    }
  }

  function enterView() {
    checkPatient();
    if (state.patient && !state.messages.length) {
      const language = byId("vyasya-language").value;
      addMessage("assistant", GREETING[language] || GREETING_FALLBACK, false);
    }
  }

  function leaveView() {
    stopRecording(true);
    stopSpeaking();
  }

  function addMessage(role, text, speak) {
    state.messages.push({ role, content: text });
    if (state.messages.length > 30) state.messages.splice(0, state.messages.length - 30);

    const transcript = byId("vyasya-transcript");
    const empty = transcript.querySelector(".vyasya-empty");
    if (empty) empty.remove();

    const bubble = document.createElement("div");
    bubble.className = `vyasya-bubble is-${role}`;
    const label = document.createElement("span");
    label.className = "vyasya-bubble-label";
    label.textContent = role === "user" ? "You" : "VYASYA";
    const body = document.createElement("p");
    body.textContent = text;
    bubble.append(label, body);
    transcript.append(bubble);
    transcript.scrollTop = transcript.scrollHeight;

    if (speak) speakText(text);
  }

  function stopSpeaking() {
    state.speaking = false;
    const audio = state.currentAudio;
    state.currentAudio = null;
    if (audio) {
      try {
        audio.pause();
      } catch {}
    }
  }

  async function speakText(text) {
    stopSpeaking();
    const trimmed = text.length > 500 ? `${text.slice(0, 500)}…` : text;
    try {
      const response = await fetch("/api/some/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed, language: byId("vyasya-language").value, slow: true }),
      });
      if (!response.ok) return;
      const data = await response.json();
      if (!data.audio) return;
      const audio = new Audio(`data:${data.mime || "audio/wav"};base64,${data.audio}`);
      audio.dataset.vyasya = "true";
      state.currentAudio = audio;
      state.speaking = true;
      audio.addEventListener("ended", () => {
        if (state.currentAudio === audio) state.currentAudio = null;
        state.speaking = false;
      });
      await audio.play().catch(() => {});
    } catch {}
  }

  async function send(text) {
    if (!state.patient) {
      setStatus("First tell VYASYA who is talking, using the box above.");
      return;
    }
    const message = text.trim();
    if (!message || byId("vyasya-send").disabled) return;

    addMessage("user", message, false);
    byId("vyasya-input").value = "";
    setStatus("VYASYA is listening…");
    byId("vyasya-send").disabled = true;
    byId("vyasya-crisis").hidden = true;

    try {
      const response = await fetch("/api/vyasya", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          language: byId("vyasya-language").value,
          history: state.messages.slice(-9, -1),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.reply) {
        setStatus(data.error || "VYASYA could not reply just now. Please try again.");
        return;
      }
      setStatus("");
      addMessage("assistant", data.reply, true);
      if (data.concern === "urgent") byId("vyasya-crisis").hidden = false;
    } catch {
      setStatus("VYASYA is resting for a moment. Please try again shortly.");
    } finally {
      byId("vyasya-send").disabled = false;
    }
  }

  function setStatus(text) {
    byId("vyasya-status").textContent = text;
  }

  function stopRecording(discard) {
    state.discardRecording = discard === true;
    state.recording = false;
    if (state.recorder && state.recorder.state !== "inactive") {
      try {
        state.recorder.stop();
      } catch {}
    }
    if (state.stream) {
      state.stream.getTracks().forEach((track) => track.stop());
      state.stream = null;
    }
    updateMicUI();
  }

  function updateMicUI() {
    const button = byId("vyasya-mic");
    const label = byId("vyasya-mic-label");
    button.classList.toggle("is-recording", state.recording);
    label.textContent = state.recording ? "Stop" : "Speak";
    button.setAttribute("aria-pressed", String(state.recording));
  }

  async function toggleRecording() {
    if (state.recording) {
      stopRecording();
      return;
    }
    if (!navigator.mediaDevices || typeof MediaRecorder === "undefined") {
      setStatus("Voice is not supported on this device. You can type instead.");
      return;
    }
    try {
      state.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.chunks = [];
      const stream = state.stream;
      const recorder = new MediaRecorder(stream);
      state.recorder = recorder;
      recorder.addEventListener("dataavailable", (event) => {
        if (event.data && event.data.size > 0) state.chunks.push(event.data);
      });
      recorder.addEventListener("stop", async () => {
        stream.getTracks().forEach((track) => track.stop());
        if (state.stream === stream) state.stream = null;
        const blob = new Blob(state.chunks, { type: recorder.mimeType || "audio/webm" });
        state.chunks = [];
        if (!blob.size || state.discardRecording) {
          state.discardRecording = false;
          updateMicUI();
          return;
        }
        setStatus("Hearing you…");
        const form = new FormData();
        form.set("audio", blob, "speech.webm");
        form.set("language", byId("vyasya-language").value);
        try {
          const response = await fetch("/api/some/stt", { method: "POST", body: form });
          const data = await response.json().catch(() => ({}));
          if (!response.ok || !data.transcript) {
            setStatus(data.error || "That recording could not be understood. Please try again.");
            return;
          }
          setStatus("");
          await send(data.transcript);
        } catch {
          setStatus("That recording could not be understood. Please try again.");
        }
        updateMicUI();
      });
      recorder.start();
      state.recording = true;
      setStatus("I am listening. Speak slowly, take your time.");
      updateMicUI();
    } catch {
      setStatus("The microphone could not be reached. You can type instead.");
    }
  }

  function renderNotes() {
    const list = byId("vyasya-notes-list");
    list.innerHTML = "";
    if (!state.notes.length) {
      const empty = document.createElement("li");
      empty.className = "vyasya-note-empty";
      empty.textContent = "No notes saved yet. Add the first one above.";
      list.append(empty);
      return;
    }
    state.notes.forEach((note) => {
      const item = document.createElement("li");
      item.className = "vyasya-note-item";
      const pill = document.createElement("span");
      pill.className = `vyasya-note-pill is-${note.kind}`;
      pill.textContent = KIND_LABELS[note.kind] || "Note";
      const text = document.createElement("div");
      text.className = "vyasya-note-text";
      const title = document.createElement("strong");
      title.textContent = note.title;
      text.append(title);
      if (note.detail) {
        const detail = document.createElement("span");
        detail.textContent = note.detail;
        text.append(detail);
      }
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "vyasya-note-delete";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove note ${note.title}`);
      remove.addEventListener("click", () => removeNote(note.id));
      item.append(pill, text, remove);
      list.append(item);
    });
  }

  async function loadNotes() {
    if (!state.patient) {
      byId("vyasya-notes-status").textContent = "Set your patient name in the Talk tab first.";
      return;
    }
    try {
      const response = await fetch("/api/vyasya/notes");
      const data = await response.json().catch(() => ({}));
      if (response.ok && Array.isArray(data.notes)) {
        state.notes = data.notes;
        state.notesLoaded = true;
        renderNotes();
      }
    } catch {}
  }

  async function removeNote(id) {
    try {
      const response = await fetch("/api/vyasya/notes", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (response.ok) {
        state.notes = state.notes.filter((note) => note.id !== id);
        renderNotes();
      }
    } catch {}
  }

  function selectTab(chat) {
    byId("vyasya-tab-chat").setAttribute("aria-selected", String(chat));
    byId("vyasya-tab-notes").setAttribute("aria-selected", String(!chat));
    byId("vyasya-tab-chat").tabIndex = chat ? 0 : -1;
    byId("vyasya-tab-notes").tabIndex = chat ? -1 : 0;
    byId("vyasya-pane-chat").hidden = !chat;
    byId("vyasya-pane-notes").hidden = chat;
    if (!chat && !state.notesLoaded) loadNotes();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!byId("vyasya-game")) return;

    checkPatient();

    byId("vyasya-form").addEventListener("submit", (event) => {
      event.preventDefault();
      send(byId("vyasya-input").value);
    });

    byId("vyasya-gate-form").addEventListener("submit", startPatient);

    byId("vyasya-mic").addEventListener("click", () => {
      if (window.location.hash !== "#/game/vyasya") return;
      toggleRecording();
    });

    byId("vyasya-language").addEventListener("change", () => stopSpeaking());

    byId("vyasya-tab-chat").addEventListener("click", () => selectTab(true));
    byId("vyasya-tab-notes").addEventListener("click", () => selectTab(false));



    byId("vyasya-notes-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const title = byId("vyasya-note-title").value.trim();
      if (!title) return;
      try {
        const response = await fetch("/api/vyasya/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind: byId("vyasya-note-kind").value,
            title,
            detail: byId("vyasya-note-detail").value.trim(),
          }),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          byId("vyasya-notes-status").textContent = data.error || "The note could not be saved. Please try again.";
          return;
        }
        byId("vyasya-note-title").value = "";
        byId("vyasya-note-detail").value = "";
        byId("vyasya-notes-status").textContent = "Saved. VYASYA will remember this.";
        state.notes.unshift(data.note);
        renderNotes();
      } catch {
        byId("vyasya-notes-status").textContent = "The note could not be saved. Please try again.";
      }
    });

    window.addEventListener("hashchange", () => {
      if (window.location.hash === "#/game/vyasya") {
        enterView();
      } else {
        leaveView();
      }
    });

    if (window.location.hash === "#/game/vyasya") enterView();
  });
})();
