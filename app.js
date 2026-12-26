// ================= SCHOLARSHIP DATABASE (WEST BENGAL + ALL INDIA) =================
const SCHOLARSHIP_DB = {
  // --- WEST BENGAL STATE SCHEMES ---
  svmcm: {
    id: "svmcm",
    region: "West Bengal",
    portal: "svmcm.wbhed.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Swami Vivekananda Merit-cum-Means (SVMCM / Bikash Bhavan)",
    summary:
      "For West Bengal domicile students with at least 60% marks in Class 12 or Graduation (53% for PG General, 55% for PG Engineering) and family income up to ₹2.50 lakh/year. Provides ₹12,000 to ₹60,000 annually via DBT.",
    documents: [
      { label: "Madhyamik (Class 10) Admit Card or Birth Certificate", hint: "Proof of age and date of birth" },
      { label: "Mark sheets of Madhyamik, HS (10+2), and last qualifying exam", hint: "Both sides scanned clearly in PDF" },
      { label: "Annual Family Income Certificate (≤ ₹2.50 Lakh)", hint: "Issued by BDO, SDO, Joint BDO, or Municipality Executive Officer" },
      { label: "Domicile Certificate (Aadhaar / Voter ID / Ration Card)", hint: "Proof of permanent residence in West Bengal" },
      { label: "Current Institution Admission Receipt", hint: "Showing current academic year enrollment" },
      { label: "Active Bank Passbook Front Page", hint: "Must be in student's name with IFSC and Aadhaar seeding" }
    ],
    steps: [
      "Visit svmcm.wbhed.gov.in and complete Fresh Registration under the appropriate Directorate (DHE, DTE, DME, or WBCHSE).",
      "Note your generated 15-character Applicant ID and log in to fill personal, academic, and bank details.",
      "Upload all scanned PDF documents within the prescribed file size limits (typically under 400 KB).",
      "Submit the application and download the confirmation slip.",
      "Submit the printed form and self-attested copies to your college/institute nodal officer for HOI verification."
    ]
  },

  oasis: {
    id: "oasis",
    region: "West Bengal",
    portal: "oasis.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "OASIS Post-Matric Scholarship (WB SC, ST & OBC)",
    summary:
      "For West Bengal domicile SC, ST, and OBC students studying in Class 9 to PhD (inside or outside WB) with annual family income up to ₹2.50 lakh. Covers tuition and maintenance allowances.",
    documents: [
      { label: "Digital Caste Certificate (SC / ST / OBC)", hint: "Issued by competent authority in West Bengal" },
      { label: "Annual Family Income Certificate (≤ ₹2.50 Lakh)", hint: "From BDO / SDO / Municipal authority" },
      { label: "Aadhaar Card & Aadhaar-Seeded Bank Passbook", hint: "NPCI mapper must be active for DBT" },
      { label: "Last Qualifying Exam Mark Sheet & Fee Receipt", hint: "Attested copy for institute verification" },
      { label: "Domicile / Residential Proof", hint: "West Bengal permanent address proof" }
    ],
    steps: [
      "Go to oasis.gov.in and click 'Student's Registration', selecting the district where your current institution is located.",
      "Verify your Caste Certificate number and Aadhaar details online to generate your User ID.",
      "Log in, complete bank and academic details, and lock the online application.",
      "Print the computer-generated application form and submit it with photocopies of all documents to your school/college within 15 days."
    ]
  },

  aikyashree: {
    id: "aikyashree",
    region: "West Bengal",
    portal: "nspwb.wbmdfc.org",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Aikyashree Scholarship (WBMDFC — WB Minority Students)",
    summary:
      "Managed by WBMDFC for West Bengal domicile Muslim, Christian, Sikh, Buddhist, Jain, and Parsi students (Pre-Matric, Post-Matric, MCM, and Minority SVMCM) with at least 50% marks (60% for Minority SVMCM) and income up to ₹2–₹2.5 lakh.",
    documents: [
      { label: "Community / Minority Declaration & WB Domicile Proof", hint: "Self-declaration on portal + Aadhaar/Ration Card" },
      { label: "Previous Year Exam Mark Sheet", hint: "Minimum 50% marks (60% for Minority SVMCM)" },
      { label: "Annual Family Income Certificate", hint: "≤ ₹2.00 Lakh (Post-Matric) or ≤ ₹2.50 Lakh (MCM / SVMCM)" },
      { label: "Student's Active Bank Passbook & Fee Receipt", hint: "Account must be active and IFSC verified" }
    ],
    steps: [
      "Visit nspwb.wbmdfc.org (do not apply on svmcm.wbhed.gov.in if applying under Minority SVMCM).",
      "Select 'New Registration', choose your institute's district, and pick your eligible scheme (Post-Matric, MCM, or SVMCM).",
      "Fill in academic, family income, and bank details, then lock the form.",
      "Print the filled form and submit it along with a copy of your bank passbook and mark sheet to your institution for verification."
    ]
  },

  kanyashree: {
    id: "kanyashree",
    region: "West Bengal",
    portal: "wbkanyashree.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Kanyashree Prakalpa (K1, K2 & K3 — WB Girl Students)",
    summary:
      "Conditional cash transfer for unmarried West Bengal girl students: ₹1,000/year (K1, ages 13–18), ₹25,000 one-time grant at age 18 (K2), and ₹2,000–₹2,500/month in Postgraduate courses (K3, 45%+ in Graduation).",
    documents: [
      { label: "Birth Certificate", hint: "Mandatory proof of age (13–18 for K1, 18–19 for K2)" },
      { label: "Unmarried Status Declaration", hint: "Signed by parent/guardian (or self for K2/K3)" },
      { label: "Bank Passbook in the Girl Student's Single Name", hint: "Joint accounts are not accepted for K1/K2" },
      { label: "Enrollment Certificate from Head of Institution", hint: "And Graduation mark sheet (45%+) if applying for K3" }
    ],
    steps: [
      "For K1 & K2: Collect the color-coded application form directly from your school or college nodal teacher.",
      "Attach copies of your birth certificate, bank passbook, and photo, and submit back to the institution for portal upload.",
      "For K3 (PG students): Apply online through the integrated Kanyashree K3 module on svmcm.wbhed.gov.in."
    ]
  },

  nabanna: {
    id: "nabanna",
    region: "West Bengal",
    portal: "cmrf.wb.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Nabanna Scholarship (WB Chief Minister's Relief Fund)",
    summary:
      "Financial assistance from the West Bengal Chief Minister's Relief Fund for permanent WB residents scoring 50%–59.9% in HS/UG (who miss the 60% SVMCM cutoff) with annual family income not exceeding ₹1.20 lakh.",
    documents: [
      { label: "Self-Attested Mark Sheets of Last Qualifying Exam", hint: "50% to 59.9% aggregate" },
      { label: "Annual Family Income Certificate (≤ ₹1.20 Lakh)", hint: "Issued by DM, SDO, or BDO (Group-A officer)" },
      { label: "Recommendation Letter from Local MLA or MP", hint: "Certifying financial need and family income" },
      { label: "Head of Institution Certificate & Self-Declaration", hint: "Confirming current course and non-receipt of other state scholarships" },
      { label: "Bank Passbook Copy & Aadhaar / Domicile Proof", hint: "Active savings account in student's name" }
    ],
    steps: [
      "Visit cmrf.wb.gov.in to apply online or download the Nabanna application format.",
      "Obtain the income certificate from your BDO/SDO and recommendation signature from your local MLA/MP.",
      "Get your current admission and non-scholarship declaration attested by your Principal/Head of Institution.",
      "Upload documents online at cmrf.wb.gov.in (or submit the physical docket at Nabanna, Howrah / Uttarkanya, Siliguri)."
    ]
  },

  jbnsts: {
    id: "jbnsts",
    region: "West Bengal",
    portal: "jbnsts.ac.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "JBNSTS Senior & Junior Talent Search (WB Science/Engg/Medical)",
    summary:
      "Jagadis Bose National Science Talent Search merit scholarship for WB students enrolled in 1st-year B.Sc (Hons), B.E./B.Tech, or MBBS after scoring 75%+ in Class 12. Offers ₹4,000/month plus ₹5,000/year book grant.",
    documents: [
      { label: "Class 10 & Class 12 Board Mark Sheets", hint: "Minimum 75% aggregate in Class 12" },
      { label: "Proof of 1st-Year Admission in WB Institution", hint: "Fee receipt / college ID in Basic Science, Engineering, or Medicine" },
      { label: "Passport Photo, Signature & Bank Passbook Copy", hint: "For DBT stipend disbursement" }
    ],
    steps: [
      "Register online at jbnsts.ac.in under Senior Talent Search (or Bigyani Kanya Medha Britti for girls).",
      "Upload scanned mark sheets and current college admission proof, and pay the application fee.",
      "Appear for the written aptitude test followed by the scientific interview round."
    ]
  },

  // --- ALL-INDIA (CENTRAL) SCHEMES ---
  nsp_csss: {
    id: "nsp_csss",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "PM-USP Central Sector Scheme (CSSS) — National Scholarship Portal",
    summary:
      "Central merit-cum-means scholarship for students above the 80th percentile in Class 12 enrolled in regular UG/PG/Engineering courses with family income up to ₹4.50 lakh/year. Pays ₹12,000/year (first 3 years) and ₹20,000/year (4th/5th year).",
    documents: [
      { label: "14-Digit NSP One-Time Registration (OTR) ID", hint: "Mandatory via Aadhaar / EID face authentication on NSP OTR app" },
      { label: "Class 12 Board Mark Sheet & Roll Number", hint: "Must be above 80th percentile of respective board" },
      { label: "Annual Family Income Certificate (≤ ₹4.50 Lakh)", hint: "Issued by Tehsildar / District Magistrate / competent state authority" },
      { label: "Aadhaar-Seeded Bank Account Details", hint: "DBT runs through PFMS via Aadhaar mapper" },
      { label: "Current Year Bonafide & Fee Receipt", hint: "Verified by Institute Nodal Officer" }
    ],
    steps: [
      "Download the NSP OTR app and generate your permanent 14-digit One-Time Registration (OTR) number using Aadhaar.",
      "Log in at scholarships.gov.in with your OTR ID and select 'PM-USP Central Sector Scheme of Scholarship for College and University Students'.",
      "Enter Class 12 board roll number, institution details, and income certificate number.",
      "Submit the form and notify your college's NSP Nodal Officer for Level-1 biometric/online verification."
    ]
  },

  pm_yasasvi: {
    id: "pm_yasasvi",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "PM YASASVI Top Class Education Scheme (OBC, EBC & DNT)",
    summary:
      "Central scheme on NSP for OBC, EBC, and DNT students admitted to notified Top Class institutions with family income up to ₹2.50 lakh/year. Covers full tuition up to ₹2.00 lakh/year, ₹3,000/month living expenses, and a one-time ₹45,000 laptop grant.",
    documents: [
      { label: "NSP OTR ID & Valid OBC / EBC / DNT Certificate", hint: "Issued by competent district authority" },
      { label: "Annual Family Income Certificate (≤ ₹2.50 Lakh)", hint: "Combined parental income from all sources" },
      { label: "Admission Proof in Notified Top-Class Institute", hint: "1st-year admission letter and fee structure" },
      { label: "Last Qualifying Exam Mark Sheet & NPCI-Seeded Bank Account", hint: "In student's sole name" }
    ],
    steps: [
      "Complete One-Time Registration (OTR) at scholarships.gov.in.",
      "Apply under the Ministry of Social Justice & Empowerment -> PM YASASVI Top Class College Education scheme.",
      "Upload caste, income, and fee receipts, then submit for institute verification."
    ]
  },

  aicte_pragati: {
    id: "aicte_pragati",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "AICTE Pragati & Saksham Scholarships (Technical Degree / Diploma)",
    summary:
      "AICTE scholarships on NSP for girl students (Pragati) and students with 40%+ benchmark disability (Saksham) in 1st-year or 2nd-year lateral entry AICTE-approved Degree/Diploma courses (income ≤ ₹8.00 lakh/year). Grants ₹50,000/year lump sum.",
    documents: [
      { label: "NSP OTR ID & Class 10 / 12 / Diploma Mark Sheets", hint: "Merit list is prepared on qualifying exam percentage" },
      { label: "AICTE-Approved Institute Admission Letter", hint: "1st year or 2nd year lateral entry" },
      { label: "Annual Family Income Certificate (≤ ₹8.00 Lakh)", hint: "Issued by State/UT competent authority" },
      { label: "UDID Card / Disability Certificate (For Saksham only)", hint: "Minimum 40% benchmark disability" },
      { label: "Aadhaar-Seeded Bank Passbook & Tuition Fee Receipt", hint: "Max two girls per family eligible for Pragati" }
    ],
    steps: [
      "Generate your OTR ID on scholarships.gov.in.",
      "Select 'AICTE - Pragati Scholarship Scheme for Girl Students' (or 'Saksham' for PwD candidates) under Central Schemes.",
      "Upload scanned copies of mark sheets, income certificate, and admission proof.",
      "Get your application verified by your college's AICTE/NSP Nodal Officer before the deadline."
    ]
  },

  nsp_sc_st: {
    id: "nsp_sc_st",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "Top Class Education Scholarship for SC & ST Students (Central)",
    summary:
      "Central NSP scheme for SC (income ≤ ₹8.00 lakh) and ST (income ≤ ₹6.00 lakh) students admitted to notified premier institutes (IITs, NITs, IIITs, Central Universities, etc.). Covers full tuition fees, ₹3,000/month stipend, books, and a ₹45,000 computer allowance.",
    documents: [
      { label: "NSP OTR ID & SC / ST Caste Certificate", hint: "Valid certificate issued by competent authority" },
      { label: "Family Income Certificate", hint: "≤ ₹8.00 Lakh (SC) or ≤ ₹6.00 Lakh (ST)" },
      { label: "Admission Proof in Notified Premier Institution", hint: "1st-year full-time course admission receipt" },
      { label: "Class 12 / Last Qualifying Mark Sheet & NPCI Bank Account", hint: "For PFMS Direct Benefit Transfer" }
    ],
    steps: [
      "Register on NSP OTR (scholarships.gov.in) using Aadhaar face authentication.",
      "Select 'Top Class Education Scheme for SC Students' or 'National Fellowship and Scholarship for Higher Education of ST Students'.",
      "Upload caste, income, and fee documents, submit online, and complete biometric authentication at your institute."
    ]
  }
};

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
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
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

// ================= QUERY MATCHER (SWAP WITH /api/checklist LATER) =================
function generateChecklistFromQuery(query) {
  const q = query.toLowerCase();

  // West Bengal matches
  if (q.includes("oasis") || (q.includes("west bengal") && (q.includes("sc") || q.includes("st") || q.includes("obc")))) {
    return SCHOLARSHIP_DB.oasis;
  }
  if (q.includes("aikyashree") || q.includes("wbmdfc") || (q.includes("west bengal") && q.includes("minority"))) {
    return SCHOLARSHIP_DB.aikyashree;
  }
  if (q.includes("kanyashree") || q.includes("k1") || q.includes("k2") || q.includes("k3")) {
    return SCHOLARSHIP_DB.kanyashree;
  }
  if (q.includes("nabanna") || q.includes("cmrf") || q.includes("chief minister relief")) {
    return SCHOLARSHIP_DB.nabanna;
  }
  if (q.includes("jbnsts") || q.includes("jagadis bose") || q.includes("bigyani kanya")) {
    return SCHOLARSHIP_DB.jbnsts;
  }
  if (q.includes("svmcm") || q.includes("vivekananda") || q.includes("bikash bhavan") || q.includes("west bengal") || q.includes("wb")) {
    return SCHOLARSHIP_DB.svmcm;
  }

  // All-India (Central) matches
  if (q.includes("yasasvi") || q.includes("ebc") || q.includes("dnt")) {
    return SCHOLARSHIP_DB.pm_yasasvi;
  }
  if (q.includes("pragati") || q.includes("saksham") || q.includes("aicte") || q.includes("disability") || q.includes("girl")) {
    return SCHOLARSHIP_DB.aicte_pragati;
  }
  if (q.includes("top class") || q.includes("sc") || q.includes("st")) {
    return SCHOLARSHIP_DB.nsp_sc_st;
  }

  return SCHOLARSHIP_DB.nsp_csss;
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
      <img class="scheme-thumb" src="${thumbSrc}" alt="${scheme.region} campus" onerror="this.src='${fallbackSrc}'" />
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
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    submitBtn.click();
  }
});

// ================= WEB SPEECH API (VOICE IN & VOICE OUT) =================
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isRecording = true;
    micBtn.classList.add("recording");
    micBtn.textContent = "🛑";
    equalizer.classList.add("active");
    micStatus.textContent = "Listening... Speak your scholarship question";
  };

  recognition.onresult = (event) => {
    queryInput.value = Array.from(event.results)
      .map((res) => res[0].transcript)
      .join("");
  };

  recognition.onend = () => {
    isRecording = false;
    micBtn.classList.remove("recording");
    micBtn.textContent = "🎙️";
    equalizer.classList.remove("active");
    micStatus.textContent = "Tap the microphone to speak your question";

    const spoken = queryInput.value.trim();
    if (spoken) {
      const matched = generateChecklistFromQuery(spoken);
      renderChecklist(matched, true);
      resultSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  recognition.onerror = (event) => {
    isRecording = false;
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

// ================= INITIALIZE =================
renderSchemeCards("all");
updateSavedCount();
