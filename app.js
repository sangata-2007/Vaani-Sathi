// ================= DOM REFERENCES =================
const micBtn = document.getElementById("mic-btn");
const micStatus = document.getElementById("mic-status");
const equalizer = document.getElementById("equalizer");
const langSelect = document.getElementById("lang-select");
const queryInput = document.getElementById("query-input");
const submitBtn = document.getElementById("submit-btn");
const regionFilter = document.getElementById("region-filter");
const schemeCardsContainer = document.getElementById("scheme-cards");

const resultSection = document.getElementById("result-section");
const resultBanner = document.getElementById("result-banner");
const scholarshipTitle = document.getElementById("scholarship-title");
const scholarshipBadge = document.getElementById("scholarship-badge");
const portalLink = document.getElementById("portal-link");
const summaryText = document.getElementById("summary-text");
const speakBtn = document.getElementById("speak-btn");
const docsList = document.getElementById("docs-list");
const stepsList = document.getElementById("steps-list");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");

const openDrawerBtn = document.getElementById("open-drawer-btn");
const closeDrawerBtn = document.getElementById("close-drawer-btn");
const savedDrawer = document.getElementById("saved-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const savedList = document.getElementById("saved-list");
const savedCount = document.getElementById("saved-count");

const STORAGE_KEY = "vaani_saathi_saved_v1";
let currentScheme = null;

// ================= LOCALSTORAGE PERSISTENCE =================
function getSavedStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function setSavedStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Storage blocked or full: keep the page working without saving
  }
  updateSavedCount();
}

function updateSavedCount() {
  if (!savedCount) return;
  savedCount.textContent = Object.keys(getSavedStore()).length;
}

function saveChecklistState(scheme, checkedMap) {
  const store = getSavedStore();
  store[scheme.id] = {
    scheme,
    checkedMap,
    updatedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" })
  };
  setSavedStore(store);
}

// ================= RENDER CHECKLIST & PROGRESS =================
function renderChecklist(scheme, autoSpeak = false) {
  currentScheme = scheme;
  const store = getSavedStore();
  const checkedMap = store[scheme.id]?.checkedMap || {};

  scholarshipTitle.textContent = scheme.title;
  scholarshipBadge.textContent = scheme.region;
  if (portalLink) {
    portalLink.innerHTML = `Official Portal: <a href="https://${scheme.portal}" target="_blank" rel="noopener noreferrer">${scheme.portal}</a>`;
  }
  summaryText.textContent = scheme.summary;

  if (resultBanner) {
    const isWB = scheme.region === "West Bengal";
    resultBanner.src = scheme.image || (isWB ? "images/wb-campus.jpg" : "images/india-campus.jpg");
    resultBanner.alt = `${scheme.region} scholarship campus banner`;
    resultBanner.onerror = () => {
      resultBanner.onerror = null;
      resultBanner.src = scheme.fallbackImage || "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80";
    };
  }

  docsList.innerHTML = "";
  scheme.documents.forEach((doc, idx) => {
    const key = `doc_${idx}`;
    const isChecked = Boolean(checkedMap[key]);
    const li = document.createElement("li");
    if (isChecked) li.classList.add("completed");

    li.innerHTML = `
      <label>
        <input type="checkbox" data-key="${key}" ${isChecked ? "checked" : ""} />
        <div class="item-content">
          <span class="item-label">${doc.label}</span>
          ${doc.hint ? `<span class="item-hint">${doc.hint}</span>` : ""}
        </div>
      </label>
    `;
    docsList.appendChild(li);
  });

  stepsList.innerHTML = "";
  scheme.steps.forEach((step, idx) => {
    const key = `step_${idx}`;
    const isChecked = Boolean(checkedMap[key]);
    const li = document.createElement("li");
    if (isChecked) li.classList.add("completed");

    li.innerHTML = `
      <label>
        <input type="checkbox" data-key="${key}" ${isChecked ? "checked" : ""} />
        <div class="item-content">
          <span class="item-label">Step ${idx + 1}: ${step}</span>
        </div>
      </label>
    `;
    stepsList.appendChild(li);
  });

  saveChecklistState(scheme, checkedMap);
  updateProgressUI();
  resultSection.classList.remove("hidden");

  if (autoSpeak) {
    speakText(scheme.summary);
  }
}

function updateProgressUI() {
  if (!currentScheme) return;
  const checkboxes = resultSection.querySelectorAll('input[type="checkbox"]');
  const total = checkboxes.length;
  let done = 0;
  const checkedMap = {};

  checkboxes.forEach((cb) => {
    const li = cb.closest("li");
    if (cb.checked) {
      done++;
      checkedMap[cb.dataset.key] = true;
      li?.classList.add("completed");
    } else {
      li?.classList.remove("completed");
    }
  });

  const pct = total ? Math.round((done / total) * 100) : 0;
  progressLabel.textContent = `${pct}% (${done}/${total} completed)`;
  progressFill.style.width = `${pct}%`;

  saveChecklistState(currentScheme, checkedMap);
}

resultSection.addEventListener("change", (e) => {
  if (e.target.matches('input[type="checkbox"]')) {
    updateProgressUI();
  }
});

// ================= REGION SCHEME BROWSER =================
function renderSchemeCards(selectedRegion = "all") {
  if (!schemeCardsContainer) return;
  schemeCardsContainer.innerHTML = "";

  Object.values(SCHOLARSHIP_DB).forEach((scheme) => {
    if (selectedRegion !== "all" && scheme.region !== selectedRegion) return;

    const isWB = scheme.region === "West Bengal";
    const thumbSrc = scheme.image || (isWB ? "images/wb-campus.jpg" : "images/india-campus.jpg");
    const fallbackSrc = scheme.fallbackImage || "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "scheme-card-btn";
    btn.innerHTML = `
      <img class="scheme-thumb" src="${thumbSrc}" alt="${scheme.region} campus" onerror="this.onerror=null;this.src='${fallbackSrc}'" />
      <div class="scheme-card-body">
        <span class="badge ${isWB ? "wb" : ""}">${scheme.region}</span>
        <span class="scheme-name">${scheme.title}</span>
        <span class="scheme-portal">${scheme.portal}</span>
      </div>
    `;

    btn.addEventListener("click", () => {
      queryInput.value = `Checklist for ${scheme.title}`;
      renderChecklist(scheme, false);
      resultSection.scrollIntoView({ behavior: "smooth" });
    });

    schemeCardsContainer.appendChild(btn);
  });
}

regionFilter?.addEventListener("change", (e) => {
  renderSchemeCards(e.target.value);
});

// ================= SAMPLE CHIPS & SUBMIT =================
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const q = chip.dataset.query;
    queryInput.value = q;
    const matched = generateChecklistFromQuery(q);
    renderChecklist(matched, false);
    resultSection.scrollIntoView({ behavior: "smooth" });
  });
});

submitBtn?.addEventListener("click", () => {
  const q = queryInput.value.trim();
  if (!q) {
    queryInput.focus();
    return;
  }
  const matched = generateChecklistFromQuery(q);
  renderChecklist(matched, true);
  resultSection.scrollIntoView({ behavior: "smooth" });
});

queryInput?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    submitBtn.click();
  }
});

// ================= WEB SPEECH API (VOICE IN & VOICE OUT) =================
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;
let heardText = "";
let voiceFailed = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isRecording = true;
    heardText = "";
    voiceFailed = false;
    micBtn.classList.add("recording");
    micBtn.textContent = "🛑";
    equalizer.classList.add("active");
    micStatus.textContent = "Listening... Speak your scholarship question";
  };

  recognition.onresult = (event) => {
    heardText = Array.from(event.results)
      .map((res) => res[0].transcript)
      .join("");
    queryInput.value = heardText;
  };

  recognition.onend = () => {
    isRecording = false;
    micBtn.classList.remove("recording");
    micBtn.textContent = "🎙️";
    equalizer.classList.remove("active");
    if (voiceFailed) return; // leave the error message on screen
    micStatus.textContent = "Tap the microphone to speak your question";

    const spoken = heardText.trim();
    if (spoken) {
      const matched = generateChecklistFromQuery(spoken);
      renderChecklist(matched, true);
      resultSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  recognition.onerror = (event) => {
    isRecording = false;
    voiceFailed = true;
    micBtn.classList.remove("recording");
    micBtn.textContent = "🎙️";
    equalizer.classList.remove("active");
    micStatus.textContent = `Voice input error (${event.error}). You can type below instead.`;
  };
} else if (micBtn && micStatus) {
  micBtn.disabled = true;
  micStatus.textContent = "Voice recognition unavailable in this browser — type your question below.";
}

micBtn?.addEventListener("click", () => {
  if (!recognition) return;
  if (isRecording) {
    recognition.stop();
    return;
  }
  window.speechSynthesis?.cancel();
  recognition.lang = langSelect.value;
  recognition.start();
});

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langSelect.value;
  utterance.rate = 0.98;
  window.speechSynthesis.speak(utterance);
}

speakBtn?.addEventListener("click", () => {
  if (currentScheme?.summary) {
    speakText(currentScheme.summary);
  }
});

// ================= SAVED CHECKLISTS DRAWER =================
function renderSavedDrawer() {
  const store = getSavedStore();
  const entries = Object.values(store);
  savedList.innerHTML = "";

  if (!entries.length) {
    savedList.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">No saved checklists yet. Generate or select any scholarship to start tracking.</p>`;
    return;
  }

  entries.forEach(({ scheme, checkedMap, updatedAt }) => {
    const total = scheme.documents.length + scheme.steps.length;
    const done = Object.values(checkedMap || {}).filter(Boolean).length;

    const card = document.createElement("div");
    card.className = "saved-item-card";
    card.innerHTML = `
      <div class="saved-item-info">
        <h4>${scheme.title}</h4>
        <span>${scheme.region} • ${done}/${total} done • ${updatedAt}</span>
      </div>
      <button type="button" class="delete-saved-btn" title="Remove">🗑️</button>
    `;

    card.querySelector(".saved-item-info").addEventListener("click", () => {
      renderChecklist(scheme, false);
      closeDrawer();
      resultSection.scrollIntoView({ behavior: "smooth" });
    });

    card.querySelector(".delete-saved-btn").addEventListener("click", () => {
      const updatedStore = getSavedStore();
      delete updatedStore[scheme.id];
      setSavedStore(updatedStore);
      renderSavedDrawer();
    });

    savedList.appendChild(card);
  });
}

function openDrawer() {
  renderSavedDrawer();
  savedDrawer.classList.remove("hidden");
  drawerBackdrop.classList.remove("hidden");
}

function closeDrawer() {
  savedDrawer.classList.add("hidden");
  drawerBackdrop.classList.add("hidden");
}

openDrawerBtn?.addEventListener("click", openDrawer);
closeDrawerBtn?.addEventListener("click", closeDrawer);
drawerBackdrop?.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !savedDrawer.classList.contains("hidden")) closeDrawer();
});

// ================= INITIALIZE =================
renderSchemeCards("all");
updateSavedCount();
