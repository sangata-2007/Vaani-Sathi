// ================= SCHOLARSHIP DATABASE (WEST BENGAL + ALL INDIA) =================
// Note: Verify live cutoffs, income caps, and portal URLs against official notices
// before production launch (static reference data for frontend checklist UX).

const SCHOLARSHIP_DB = {
  svmcm: {
    id: "svmcm",
    schemeType: "state",
    region: "West Bengal",
    portal: "svmcm.wbhed.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Swami Vivekananda Merit-cum-Means (SVMCM / Bikash Bhavan)",
    summary:
      "Merit-cum-means scholarship for West Bengal domicile students meeting the notified marks and family income thresholds, disbursed via DBT. Confirm exact current cutoffs and renewal rules on the official portal.",
    documents: [
      { label: "Madhyamik (Class 10) Admit Card or Birth Certificate", hint: "Proof of age and date of birth" },
      { label: "Mark sheets of Madhyamik, HS (10+2), and last qualifying exam", hint: "Clear scan of all pages in PDF" },
      { label: "Annual Family Income Certificate", hint: "Issued by competent authority (BDO / SDO / Executive Officer as notified)" },
      { label: "Domicile Certificate (Aadhaar / Voter ID / Ration Card)", hint: "Proof of permanent residence in West Bengal" },
      { label: "Current Institution Admission Receipt", hint: "Showing current academic year enrollment" },
      { label: "Active Bank Passbook Front Page", hint: "Student account with IFSC and Aadhaar seeding" }
    ],
    steps: [
      "Open svmcm.wbhed.gov.in and complete Fresh Registration under the matching Directorate.",
      "Save your generated Applicant ID and fill in personal, academic, and bank details.",
      "Upload scanned PDF documents within the portal's size and format limits.",
      "Submit the application and download the confirmation slip.",
      "Submit the printed form and copies to your institute for HOI verification."
    ]
  },

  oasis: {
    id: "oasis",
    schemeType: "state",
    region: "West Bengal",
    portal: "oasis.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "OASIS Post-Matric Scholarship (WB SC, ST & OBC)",
    summary:
      "Post-matric support for West Bengal domicile SC, ST, and OBC students subject to state income and verification rules. Confirm current portal routing and fee-reimbursement terms before applying.",
    documents: [
      { label: "Digital Caste Certificate (SC / ST / OBC)", hint: "Issued by competent authority in West Bengal" },
      { label: "Annual Family Income Certificate", hint: "Issued by BDO / SDO / Municipal authority as notified" },
      { label: "Aadhaar Card & Aadhaar-Seeded Bank Passbook", hint: "Active DBT / NPCI mapping" },
      { label: "Last Qualifying Exam Mark Sheet & Fee Receipt", hint: "Copy for institute verification" },
      { label: "Domicile / Residential Proof", hint: "West Bengal address proof" }
    ],
    steps: [
      "Open oasis.gov.in and start Student Registration for your institution's district.",
      "Verify certificate and Aadhaar details to obtain login credentials.",
      "Complete academic and bank details, then lock the application.",
      "Submit the printout and supporting copies to your institution within the stated window."
    ]
  },

  aikyashree: {
    id: "aikyashree",
    schemeType: "state",
    region: "West Bengal",
    portal: "nspwb.wbmdfc.org",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Aikyashree Scholarship (WBMDFC — WB Minority Students)",
    summary:
      "State minority scholarship schemes managed by WBMDFC for eligible West Bengal domicile students. Verify exact sub-scheme eligibility and income caps on the portal.",
    documents: [
      { label: "Minority Declaration & WB Domicile Proof", hint: "Portal declaration plus address/ID proof" },
      { label: "Previous Year Exam Mark Sheet", hint: "Meets the sub-scheme percentage requirement" },
      { label: "Annual Family Income Certificate", hint: "Matches the selected Pre-Matric, Post-Matric, or MCM tier" },
      { label: "Active Bank Passbook & Fee Receipt", hint: "Verified IFSC and account details" }
    ],
    steps: [
      "Visit nspwb.wbmdfc.org and verify which sub-scheme matches your course.",
      "Complete New Registration for your institute's district and lock the form.",
      "Submit the printed application and required copies to your institution for verification."
    ]
  },

  kanyashree: {
    id: "kanyashree",
    schemeType: "state",
    region: "West Bengal",
    portal: "wbkanyashree.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Kanyashree Prakalpa (K1, K2 & K3 — WB Girl Students)",
    summary:
      "Conditional support scheme for eligible West Bengal girl students across school and higher-education stages (K1, K2, and K3). Confirm age, marital status, and K3 routing rules officially.",
    documents: [
      { label: "Birth Certificate", hint: "Age proof for the applicable Kanyashree tier" },
      { label: "Eligibility / Unmarried Declaration", hint: "As required by the specific tier" },
      { label: "Bank Passbook in Student's Name", hint: "Follow single-account rules for K1/K2" },
      { label: "Head of Institution Enrollment Proof", hint: "Plus qualifying mark sheet where K3 applies" }
    ],
    steps: [
      "Check with your institution's nodal teacher for K1/K2 form and upload workflows.",
      "Attach birth, identity, and bank documents for institutional verification.",
      "For K3, follow the current higher-education portal instructions."
    ]
  },

  nabanna: {
    id: "nabanna",
    schemeType: "state",
    region: "West Bengal",
    portal: "cmrf.wb.gov.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "Nabanna Scholarship (WB Chief Minister's Relief Fund)",
    summary:
      "Discretionary relief assistance for eligible West Bengal residents facing financial hardship. Confirm current marks band, income ceiling, and submission channel before applying.",
    documents: [
      { label: "Self-Attested Mark Sheets of Last Qualifying Exam", hint: "Latest academic record" },
      { label: "Annual Family Income Certificate", hint: "Issued by competent authority as notified" },
      { label: "Recommendation / Endorsement Letter", hint: "Per current CMRF guidelines" },
      { label: "Head of Institution Certificate & Non-Duplication Declaration", hint: "Confirms current enrollment" },
      { label: "Bank Passbook Copy & Domicile Proof", hint: "Active student account" }
    ],
    steps: [
      "Check cmrf.wb.gov.in for the active application format and instructions.",
      "Gather income proof, institutional endorsement, and required declarations.",
      "Submit online or through the designated office channel before the cutoff."
    ]
  },

  jbnsts: {
    id: "jbnsts",
    schemeType: "state",
    region: "West Bengal",
    portal: "jbnsts.ac.in",
    image: "images/wb-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    title: "JBNSTS Talent Search (WB Science, Engineering & Medicine)",
    summary:
      "Talent search scholarship and mentorship program for eligible students pursuing science, engineering, or medicine in West Bengal. Confirm current stream, test, and interview rules on jbnsts.ac.in.",
    documents: [
      { label: "Class 10 & Class 12 Board Mark Sheets", hint: "Academic eligibility proof" },
      { label: "Proof of Admission in Eligible Stream", hint: "Fee receipt or institutional ID" },
      { label: "Photograph, Signature & Bank Passbook Copy", hint: "For registration and disbursement" }
    ],
    steps: [
      "Register on jbnsts.ac.in under the matching programme.",
      "Upload required academic and admission documents and complete registration.",
      "Complete the selection stages (written test / interview as announced)."
    ]
  },

  nsp_csss: {
    id: "nsp_csss",
    schemeType: "central",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "PM-USP Central Sector Scheme (CSSS) — NSP",
    summary:
      "Central merit-cum-means scheme on the National Scholarship Portal for eligible undergraduate and postgraduate students. Verify percentile cutoffs, income limits, and OTR steps on scholarships.gov.in.",
    documents: [
      { label: "NSP One-Time Registration (OTR) ID", hint: "Generated via NSP OTR workflow" },
      { label: "Class 12 Board Mark Sheet & Roll Number", hint: "Board percentile verification" },
      { label: "Annual Family Income Certificate", hint: "Issued by competent authority" },
      { label: "Aadhaar-Seeded Bank Account Details", hint: "For DBT disbursement" },
      { label: "Current Year Bonafide & Fee Receipt", hint: "For institute verification" }
    ],
    steps: [
      "Complete One-Time Registration (OTR) on the National Scholarship Portal.",
      "Sign in at scholarships.gov.in and select the CSSS application form.",
      "Enter academic, income, and institution details, then submit.",
      "Coordinate with your institute nodal officer for verification."
    ]
  },

  pm_yasasvi: {
    id: "pm_yasasvi",
    schemeType: "central",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "PM YASASVI Top Class Education Scheme (OBC, EBC & DNT)",
    summary:
      "Central scheme for eligible OBC, EBC, and DNT students admitted to notified institutions. Confirm current scheme scope, income threshold, and institute eligibility on NSP.",
    documents: [
      { label: "NSP OTR ID & Category Certificate", hint: "Valid OBC / EBC / DNT certificate" },
      { label: "Annual Family Income Certificate", hint: "Issued by competent authority" },
      { label: "Admission Proof in Notified Institute", hint: "Enrollment and fee details" },
      { label: "Last Qualifying Mark Sheet & Bank Account", hint: "DBT-ready student account" }
    ],
    steps: [
      "Complete OTR on scholarships.gov.in.",
      "Apply under the notified PM YASASVI scheme.",
      "Upload required proofs and complete institute verification."
    ]
  },

  aicte_pragati: {
    id: "aicte_pragati",
    schemeType: "central",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "AICTE Pragati & Saksham Scholarships (Technical Courses)",
    summary:
      "Technical education support schemes for eligible women (Pragati) and persons with benchmark disabilities (Saksham) in approved institutions. Verify current eligibility and caps on NSP/AICTE notices.",
    documents: [
      { label: "NSP OTR ID & Qualifying Mark Sheets", hint: "Class 10 / 12 / Diploma records" },
      { label: "Approved Institute Admission Letter", hint: "Degree or Diploma enrollment proof" },
      { label: "Annual Family Income Certificate", hint: "Issued by competent authority" },
      { label: "Disability Certificate (Saksham only)", hint: "Benchmark disability proof where applicable" },
      { label: "Bank Passbook & Fee Receipt", hint: "Verified account details" }
    ],
    steps: [
      "Generate your OTR ID on scholarships.gov.in.",
      "Choose Pragati or Saksham as applicable under central schemes.",
      "Upload documents and complete nodal officer verification before the deadline."
    ]
  },

  nsp_sc_st: {
    id: "nsp_sc_st",
    schemeType: "central",
    region: "All India (Central)",
    portal: "scholarships.gov.in",
    image: "images/india-campus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    title: "Top Class Education Scholarship for SC & ST Students (Central)",
    summary:
      "Central support for eligible SC and ST students admitted to notified premier institutions. Confirm active scheme rules, income limits, and verification steps on NSP.",
    documents: [
      { label: "NSP OTR ID & SC / ST Certificate", hint: "Valid category certificate" },
      { label: "Family Income Certificate", hint: "Issued by competent authority" },
      { label: "Admission Proof in Notified Institute", hint: "Enrollment and fee receipt" },
      { label: "Qualifying Mark Sheet & Bank Account", hint: "For DBT disbursement" }
    ],
    steps: [
      "Register via OTR on scholarships.gov.in.",
      "Select the applicable SC or ST scheme.",
      "Submit documents and complete institute/biometric verification."
    ]
  }
};

function hasWord(text, word) {
  return new RegExp(`\\b${word}\\b`, "i").test(text);
}

function generateChecklistFromQuery(query) {
  const q = String(query || "").toLowerCase();

  // Specific scheme names first (prevents "wb" / "west bengal" from hijacking central queries)
  if (q.includes("oasis")) return SCHOLARSHIP_DB.oasis;
  if (q.includes("aikyashree") || q.includes("wbmdfc")) return SCHOLARSHIP_DB.aikyashree;
  if (q.includes("kanyashree") || hasWord(q, "k1") || hasWord(q, "k2") || hasWord(q, "k3")) {
    return SCHOLARSHIP_DB.kanyashree;
  }
  if (q.includes("nabanna") || q.includes("cmrf")) return SCHOLARSHIP_DB.nabanna;
  if (q.includes("jbnsts") || q.includes("jagadis bose")) return SCHOLARSHIP_DB.jbnsts;
  if (q.includes("svmcm") || q.includes("bikash bhavan") || q.includes("vivekananda")) {
    return SCHOLARSHIP_DB.svmcm;
  }
  if (q.includes("yasasvi") || hasWord(q, "ebc") || hasWord(q, "dnt")) {
    return SCHOLARSHIP_DB.pm_yasasvi;
  }
  if (q.includes("pragati") || q.includes("saksham") || q.includes("aicte")) {
    return SCHOLARSHIP_DB.aicte_pragati;
  }
  if (q.includes("csss") || q.includes("central sector")) return SCHOLARSHIP_DB.nsp_csss;

  // Category + region fallbacks using word boundaries
  const isWB = q.includes("west bengal") || hasWord(q, "wb");
  if (isWB && (hasWord(q, "sc") || hasWord(q, "st") || hasWord(q, "obc"))) {
    return SCHOLARSHIP_DB.oasis;
  }
  if (isWB && q.includes("minority")) return SCHOLARSHIP_DB.aikyashree;
  if (isWB) return SCHOLARSHIP_DB.svmcm;

  if (hasWord(q, "sc") || hasWord(q, "st") || q.includes("top class")) {
    return SCHOLARSHIP_DB.nsp_sc_st;
  }

  return SCHOLARSHIP_DB.nsp_csss;
}
