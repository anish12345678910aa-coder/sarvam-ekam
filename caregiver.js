(function () {
  "use strict";

  const byId = (id) => document.getElementById(id);

  const state = {
    caregiver: null,
    patients: [],
    activePatient: null,
  };

  function setStatus(id, text, isError) {
    const el = byId(id);
    el.textContent = text;
    el.classList.toggle("is-error", Boolean(isError));
  }

  function renderAuth() {
    const signedIn = Boolean(state.caregiver);
    byId("cg-auth").hidden = signedIn;
    byId("cg-dashboard").hidden = !signedIn;
    byId("cg-signout").hidden = !signedIn;
    if (signedIn) {
      byId("cg-dashboard-title").textContent = `Your patients · ${state.caregiver.email}`;
      renderPatients();
    } else {
      hideLogs();
    }
  }

  function renderPatients() {
    const list = byId("cg-patients");
    list.innerHTML = "";
    if (!state.patients.length) {
      const empty = document.createElement("li");
      empty.className = "cg-empty";
      empty.textContent = "No patients yet. Add the name your patient uses with VYASYA.";
      list.append(empty);
      return;
    }
    state.patients.forEach((username) => {
      const item = document.createElement("li");
      item.className = "cg-patient-item";
      const name = document.createElement("strong");
      name.textContent = username;
      const see = document.createElement("button");
      see.type = "button";
      see.className = "primary-button";
      see.textContent = state.activePatient === username ? "Hide logs" : "See logs";
      see.addEventListener("click", () => toggleLogs(username));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "cg-remove";
      remove.textContent = "Remove";
      remove.addEventListener("click", () => removePatient(username));
      item.append(name, see, remove);
      list.append(item);
    });
  }

  function hideLogs() {
    state.activePatient = null;
    byId("cg-logs").hidden = true;
    byId("cg-logs-body").innerHTML = "";
  }

  async function toggleLogs(username) {
    if (state.activePatient === username) {
      hideLogs();
      renderPatients();
      return;
    }
    state.activePatient = username;
    renderPatients();
    byId("cg-logs").hidden = false;
    byId("cg-logs-heading").textContent = `VYASYA logs · ${username}`;
    const dateInput = byId("cg-logs-date");
    if (!dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);
    await loadLogs(username, dateInput.value);
  }

  async function loadLogs(username, date) {
    setStatus("cg-logs-status", "Loading the day…");
    byId("cg-logs-body").innerHTML = "";
    try {
      const response = await fetch(`/api/caregiver/logs?username=${encodeURIComponent(username)}&date=${encodeURIComponent(date)}`);
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus("cg-logs-status", data.error || "The logs are unavailable right now.", true);
        return;
      }
      setStatus("cg-logs-status", "");
      const body = byId("cg-logs-body");
      body.innerHTML = "";

      if (!data.interactions.length) {
        const empty = document.createElement("p");
        empty.className = "cg-empty";
        empty.textContent = "No VYASYA conversations on this day.";
        body.append(empty);
        return;
      }

      if (data.summary) {
        const summary = document.createElement("p");
        summary.className = "cg-summary";
        summary.textContent = data.summary;
        body.append(summary);
      }

      const list = document.createElement("div");
      list.className = "cg-interactions";
      data.interactions.forEach((entry) => {
        const item = document.createElement("article");
        item.className = `cg-interaction${entry.concern === "urgent" ? " is-urgent" : ""}`;

        const time = document.createElement("span");
        time.className = "cg-interaction-time";
        time.textContent = entry.at ? new Date(entry.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "";
        item.append(time);

        const said = document.createElement("p");
        const saidWho = document.createElement("span");
        saidWho.className = "cg-speaker";
        saidWho.textContent = username + " said";
        said.append(saidWho, document.createTextNode(entry.user));
        item.append(said);

        const reply = document.createElement("p");
        const replyWho = document.createElement("span");
        replyWho.className = "cg-speaker";
        replyWho.textContent = "VYASYA replied";
        reply.append(replyWho, document.createTextNode(entry.vyasya));
        item.append(reply);

        if (entry.concern === "urgent") {
          const flag = document.createElement("span");
          flag.className = "cg-flag";
          flag.textContent = "Urgent — needs attention";
          item.querySelector(".cg-interaction-time").after(flag);
        }

        list.append(item);
      });
      body.append(list);
    } catch {
      setStatus("cg-logs-status", "The logs are unavailable right now.", true);
    }
  }

  async function removePatient(username) {
    try {
      const response = await fetch("/api/caregiver/patients", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && Array.isArray(data.patients)) {
        state.patients = data.patients;
        if (state.activePatient === username) hideLogs();
        renderPatients();
      } else {
        setStatus("cg-patient-status", data.error || "The patient could not be removed.", true);
      }
    } catch {
      setStatus("cg-patient-status", "The patient could not be removed.", true);
    }
  }

  async function checkSession() {
    try {
      const response = await fetch("/api/caregiver/auth");
      const data = await response.json().catch(() => ({}));
      state.caregiver = data?.caregiver ?? null;
      state.patients = state.caregiver?.patients ?? [];
    } catch {
      state.caregiver = null;
    }
    renderAuth();
  }

  document.addEventListener("DOMContentLoaded", () => {
    byId("cg-register-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      try {
        const response = await fetch("/api/caregiver/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "register",
            email: byId("cg-register-email").value.trim(),
            password: byId("cg-register-password").value,
          }),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.caregiver) {
          setStatus("cg-auth-status", data.error || "Registration did not go through. Please try again.", true);
          return;
        }
        state.caregiver = data.caregiver;
        state.patients = data.caregiver.patients ?? [];
        setStatus("cg-auth-status", "");
        renderAuth();
      } catch {
        setStatus("cg-auth-status", "Registration did not go through. Please try again.", true);
      }
    });

    byId("cg-login-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      try {
        const response = await fetch("/api/caregiver/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "login",
            email: byId("cg-login-email").value.trim(),
            password: byId("cg-login-password").value,
          }),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.caregiver) {
          setStatus("cg-auth-status", data.error || "Sign-in did not go through. Please try again.", true);
          return;
        }
        state.caregiver = data.caregiver;
        state.patients = data.caregiver.patients ?? [];
        setStatus("cg-auth-status", "");
        renderAuth();
      } catch {
        setStatus("cg-auth-status", "Sign-in did not go through. Please try again.", true);
      }
    });

    byId("cg-signout").addEventListener("click", async () => {
      try {
        await fetch("/api/caregiver/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "logout" }),
        });
      } catch {}
      state.caregiver = null;
      state.patients = [];
      hideLogs();
      renderAuth();
    });

    byId("cg-patient-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const username = byId("cg-patient-name").value.trim();
      if (!username) return;
      try {
        const response = await fetch("/api/caregiver/patients", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username }),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          setStatus("cg-patient-status", data.error || "The patient could not be added.", true);
          return;
        }
        state.patients = data.patients;
        byId("cg-patient-name").value = "";
        setStatus("cg-patient-status", "Added. Open their day with See logs.");
        renderPatients();
      } catch {
        setStatus("cg-patient-status", "The patient could not be added.", true);
      }
    });

    byId("cg-logs-date").addEventListener("change", () => {
      if (state.activePatient) loadLogs(state.activePatient, byId("cg-logs-date").value);
    });

    checkSession();
  });
})();
