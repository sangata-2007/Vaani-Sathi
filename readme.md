# Vaani Saathi 🎙️

**Vaani Saathi** is a voice-first scholarship guidance web app that turns a spoken or typed question into an interactive, step-by-step scholarship application checklist across **West Bengal State** and **All-India (Central)** schemes.

Built with vanilla **HTML, CSS, and JavaScript** for zero-build deployment on **Vercel**, with built-in multilingual Web Speech support (`en-IN`, `hi-IN`, `bn-IN`) and local checklist tracking.

---

## ✨ Key Features

- **Voice-First Input & Audio Playback:** Uses the browser-native **Web Speech API** (`SpeechRecognition` & `speechSynthesis`) to transcribe questions and read back scholarship summaries in **English (India)**, **Hindi**, and **Bengali**.
- **West Bengal & All-India Scheme Coverage:** Includes structured document checklists and application workflows for **10 verified schemes**:
  - **West Bengal State (6):** SVMCM (Bikash Bhavan), OASIS (SC/ST/OBC), Aikyashree (WBMDFC Minority), Kanyashree Prakalpa (K1/K2/K3), Nabanna (CMRF), and JBNSTS Talent Search.
  - **All-India / Central NSP (4):** PM-USP Central Sector Scheme (CSSS), PM YASASVI Top Class Education, AICTE Pragati & Saksham, and Central Top Class SC/ST Scholarships.
- **Region Browser & Quick Queries:** Filter schemes by region (`All`, `West Bengal`, `All India`) or test queries with one-click sample chips.
- **Interactive Readiness Tracker:** Check off required documents and sequential application steps with live readiness percentage calculation and `localStorage` persistence via a slide-over **Saved Checklists** drawer.

---

## 📁 Project Structure

```text
vaani-saathi/
├── index.html          # Main UI, voice controls, scheme browser, and checklist view
├── style.css           # Dark-mode responsive layout, equalizer animations, and drawer UI
├── data.js             # Scholarship database (WB + Central) and query matcher
├── app.js              # SpeechRecognition, SpeechSynthesis, DOM rendering, and localStorage sync
├── images/             # Local photographic banners and thumbnails (with Unsplash fallbacks)
│   ├── hero-student.jpg
│   ├── wb-campus.jpg
│   └── india-campus.jpg
└── README.md
