const $ = id => document.getElementById(id);
const TEXT = {
  "en-IN": { none: "No match found. Say your class or course, for example: class 10, or engineering.", many: "More than one may fit. Showing one; add your class or course to narrow it.", listening: "Listening…", error: "Could not hear you. Please type your question.", noVoice: "Voice input is not supported here. Please type." },
  "hi-IN": { none: "कोई मेल नहीं मिला। अपनी कक्षा या कोर्स बताएँ, जैसे: कक्षा 10 या इंजीनियरिंग।", many: "एक से ज़्यादा मेल हो सकते हैं। सही नतीजे के लिए कक्षा या कोर्स बताएँ।", listening: "सुन रहा हूँ…", error: "सुनाई नहीं दिया। कृपया सवाल टाइप करें।", noVoice: "यहाँ आवाज़ से लिखना उपलब्ध नहीं है। कृपया टाइप करें।" }
};
const lang = () => $("lang").value;
const norm = s => s.normalize("NFD").replace(/\u093C/g, "").toLowerCase(); // ignore Hindi nukta
const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// whole words only, so "class 1" never matches "class 10"
const has = (q, k) => new RegExp(`(^|[^\\p{L}\\p{M}\\p{N}])${escape(norm(k))}s?($|[^\\p{L}\\p{M}\\p{N}])`, "u").test(q);

function findSchemes(question) {
  const q = norm(question);
  const scored = SCHEMES.map(s => ({ s, n: s.keywords.filter(k => has(q, k)).length }));
  const best = Math.max(...scored.map(x => x.n));
  return best ? scored.filter(x => x.n === best).map(x => x.s) : [];
}

let current = null;

function stopSpeaking() { window.speechSynthesis?.cancel(); }

function render(scheme) {
  current = scheme;
  $("result").hidden = !scheme;
  if (!scheme) return;
  const d = scheme[lang().slice(0, 2)];
  $("name").textContent = d.name;
  $("who").textContent = d.who;
  $("list").replaceChildren(...d.steps.map((step, i) => {
    const li = document.createElement("li"), box = document.createElement("input"), label = document.createElement("label");
    box.type = "checkbox"; box.id = "s" + i;
    label.htmlFor = box.id; label.textContent = step;
    li.append(box, label);
    return li;
  }));
}

function ask() {
  stopSpeaking();
  const found = findSchemes($("q").value);
  $("status").textContent = !found.length ? TEXT[lang()].none : found.length > 1 ? TEXT[lang()].many : "";
  render(found[0] || null);
}

$("form").addEventListener("submit", e => { e.preventDefault(); ask(); });
$("lang").addEventListener("change", () => { stopSpeaking(); document.documentElement.lang = lang().slice(0, 2); $("status").textContent = ""; render(current); });

$("read").addEventListener("click", () => {
  if (!window.speechSynthesis) return;
  stopSpeaking();
  const u = new SpeechSynthesisUtterance([$("name").textContent, ...[...$("list").children].map(li => li.textContent)].join(". "));
  u.lang = lang();
  speechSynthesis.speak(u);
});
$("stop").addEventListener("click", stopSpeaking);

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!Recognition) {
  $("mic").disabled = true;
  $("status").textContent = TEXT[lang()].noVoice;
} else {
  $("mic").addEventListener("click", () => {
    stopSpeaking();
    const r = new Recognition();
    r.lang = lang();
    r.onresult = e => { $("q").value = e.results[0][0].transcript; ask(); };
    r.onerror = () => { $("status").textContent = TEXT[lang()].error; };
    r.onend = () => { $("mic").disabled = false; };
    $("mic").disabled = true;
    $("status").textContent = TEXT[lang()].listening;
    r.start();
  });
}
