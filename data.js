// ================= SCHOLARSHIP DATABASE (WEST BENGAL + ALL INDIA) =================
// Note: Verify live cutoffs, income caps, and portal URLs against official notices
// before production launch (static reference data for frontend checklist UX).

const SCHOLARSHIP_DB = {
  svmcm: {
    id: "svmcm",
    summaryHi: "पश्चिम बंगाल के मूल निवासी विद्यार्थियों के लिए मेरिट-सह-आय छात्रवृत्ति, जो निर्धारित अंक और पारिवारिक आय की शर्तें पूरी करने पर सीधे बैंक खाते में मिलती है। वर्तमान कटऑफ़ और नवीनीकरण के नियम आधिकारिक पोर्टल पर जाँचें।",
    summaryBn: "পশ্চিমবঙ্গের স্থায়ী বাসিন্দা ছাত্রছাত্রীদের জন্য মেধা ও আয়-ভিত্তিক বৃত্তি। নির্ধারিত নম্বর ও পারিবারিক আয়ের শর্ত পূরণ করলে টাকা সরাসরি ব্যাঙ্ক অ্যাকাউন্টে আসে। বর্তমান কাটঅফ ও নবীকরণের নিয়ম সরকারি পোর্টালে যাচাই করুন।",
    schemeType: "state",
    region: "West Bengal",
    portal: "svmcm.wb.gov.in",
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
      "Open svmcm.wb.gov.in and complete Fresh Registration under the matching Directorate.",
      "Save your generated Applicant ID and fill in personal, academic, and bank details.",
      "Upload scanned PDF documents within the portal's size and format limits.",
      "Submit the application and download the confirmation slip.",
      "Submit the printed form and copies to your institute for HOI verification."
    ]
  },

  oasis: {
    id: "oasis",
    summaryHi: "पश्चिम बंगाल के एससी, एसटी और ओबीसी विद्यार्थियों के लिए पोस्ट-मैट्रिक सहायता, जो राज्य के आय और सत्यापन नियमों पर निर्भर है। आवेदन से पहले मौजूदा पोर्टल और शुल्क वापसी की शर्तें जाँचें।",
    summaryBn: "পশ্চিমবঙ্গের এসসি, এসটি ও ওবিসি ছাত্রছাত্রীদের জন্য পোস্ট-ম্যাট্রিক সহায়তা, যা রাজ্যের আয় ও যাচাইয়ের নিয়মের উপর নির্ভর করে। আবেদনের আগে বর্তমান পোর্টাল ও ফি ফেরতের শর্ত যাচাই করুন।",
    schemeType: "state",
    region: "West Bengal",
    portal: "oasis.wb.gov.in",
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
      "Open oasis.wb.gov.in and start Student Registration for your institution's district.",
      "Verify certificate and Aadhaar details to obtain login credentials.",
      "Complete academic and bank details, then lock the application.",
      "Submit the printout and supporting copies to your institution within the stated window."
    ]
  },

  aikyashree: {
    id: "aikyashree",
    summaryHi: "पश्चिम बंगाल के पात्र अल्पसंख्यक विद्यार्थियों के लिए WBMDFC द्वारा चलाई जाने वाली छात्रवृत्ति योजनाएँ। पात्रता और आय सीमा पोर्टल पर जाँचें।",
    summaryBn: "পশ্চিমবঙ্গের যোগ্য সংখ্যালঘু ছাত্রছাত্রীদের জন্য WBMDFC পরিচালিত বৃত্তি প্রকল্প। যোগ্যতা ও আয়সীমা পোর্টালে যাচাই করুন।",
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
    summaryHi: "पश्चिम बंगाल की पात्र छात्राओं के लिए स्कूल और उच्च शिक्षा स्तर (K1, K2, K3) की सशर्त सहायता योजना। आयु, वैवाहिक स्थिति और K3 के नियम आधिकारिक रूप से जाँचें।",
    summaryBn: "পশ্চিমবঙ্গের যোগ্য ছাত্রীদের জন্য স্কুল ও উচ্চশিক্ষা স্তরের (K1, K2, K3) শর্তসাপেক্ষ সহায়তা প্রকল্প। বয়স, বৈবাহিক অবস্থা ও K3-এর নিয়ম সরকারিভাবে যাচাই করুন।",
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
    summaryHi: "आर्थिक कठिनाई झेल रहे पश्चिम बंगाल के पात्र निवासियों के लिए विवेकाधीन राहत सहायता। आवेदन से पहले अंक सीमा, आय सीमा और जमा करने का तरीका जाँचें।",
    summaryBn: "আর্থিক সমস্যায় থাকা পশ্চিমবঙ্গের যোগ্য বাসিন্দাদের জন্য বিবেচনাধীন ত্রাণ সহায়তা। আবেদনের আগে নম্বরের সীমা, আয়ের ঊর্ধ্বসীমা ও জমা দেওয়ার পদ্ধতি যাচাই করুন।",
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
    summaryHi: "पश्चिम बंगाल में विज्ञान, इंजीनियरिंग या चिकित्सा पढ़ रहे पात्र विद्यार्थियों के लिए प्रतिभा खोज छात्रवृत्ति और मार्गदर्शन कार्यक्रम। स्ट्रीम, परीक्षा और साक्षात्कार के नियम jbnsts.ac.in पर जाँचें।",
    summaryBn: "পশ্চিমবঙ্গে বিজ্ঞান, ইঞ্জিনিয়ারিং বা চিকিৎসাবিদ্যা পড়া যোগ্য ছাত্রছাত্রীদের জন্য মেধা অন্বেষণ বৃত্তি ও মেন্টরশিপ। স্ট্রিম, পরীক্ষা ও ইন্টারভিউয়ের নিয়ম jbnsts.ac.in-এ যাচাই করুন।",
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
    summaryHi: "स्नातक और स्नातकोत्तर के पात्र विद्यार्थियों के लिए राष्ट्रीय छात्रवृत्ति पोर्टल पर केंद्रीय मेरिट-सह-आय योजना। कटऑफ़, आय सीमा और OTR के चरण scholarships.gov.in पर जाँचें।",
    summaryBn: "স্নাতক ও স্নাতকোত্তর স্তরের যোগ্য ছাত্রছাত্রীদের জন্য ন্যাশনাল স্কলারশিপ পোর্টালে কেন্দ্রীয় মেধা ও আয়-ভিত্তিক প্রকল্প। কাটঅফ, আয়সীমা ও OTR-এর ধাপ scholarships.gov.in-এ যাচাই করুন।",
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
    summaryHi: "अधिसूचित संस्थानों में प्रवेश पाने वाले पात्र ओबीसी, ईबीसी और डीएनटी विद्यार्थियों के लिए केंद्रीय योजना। योजना का दायरा, आय सीमा और संस्थान की पात्रता NSP पर जाँचें।",
    summaryBn: "বিজ্ঞাপিত প্রতিষ্ঠানে ভর্তি হওয়া যোগ্য ওবিসি, ইবিসি ও ডিএনটি ছাত্রছাত্রীদের জন্য কেন্দ্রীয় প্রকল্প। প্রকল্পের পরিধি, আয়সীমা ও প্রতিষ্ঠানের যোগ্যতা NSP-তে যাচাই করুন।",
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
    summaryHi: "स्वीकृत संस्थानों में पात्र छात्राओं (प्रगति) और बेंचमार्क दिव्यांग विद्यार्थियों (सक्षम) के लिए तकनीकी शिक्षा सहायता योजनाएँ। पात्रता और सीमाएँ NSP या AICTE की सूचनाओं में जाँचें।",
    summaryBn: "অনুমোদিত প্রতিষ্ঠানের যোগ্য ছাত্রী (প্রগতি) ও বেঞ্চমার্ক প্রতিবন্ধী ছাত্রছাত্রীদের (সক্ষম) জন্য কারিগরি শিক্ষা সহায়তা প্রকল্প। যোগ্যতা ও সীমা NSP বা AICTE-র বিজ্ঞপ্তিতে যাচাই করুন।",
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
    summaryHi: "अधिसूचित प्रमुख संस्थानों में प्रवेश पाने वाले पात्र एससी और एसटी विद्यार्थियों के लिए केंद्रीय सहायता। मौजूदा नियम, आय सीमा और सत्यापन के चरण NSP पर जाँचें।",
    summaryBn: "বিজ্ঞাপিত শীর্ষ প্রতিষ্ঠানে ভর্তি হওয়া যোগ্য এসসি ও এসটি ছাত্রছাত্রীদের জন্য কেন্দ্রীয় সহায়তা। বর্তমান নিয়ম, আয়সীমা ও যাচাইয়ের ধাপ NSP-তে যাচাই করুন।",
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

// Speech recognition returns Hindi and Bengali in their own scripts
function hasAny(text, words) {
  return words.some((word) => text.includes(word.normalize("NFC")));
}

// Returns a scheme, or null when the query does not look like a scholarship question
function generateChecklistFromQuery(query) {
  const q = String(query || "").normalize("NFC").toLowerCase();
  const db = SCHOLARSHIP_DB;

  // Specific scheme names first (prevents "wb" / "west bengal" from hijacking central queries)
  if (hasAny(q, ["oasis", "ओएसिस", "ओएसिस", "ওয়েসিস", "ওএসিস"])) return db.oasis;
  if (hasAny(q, ["aikyashree", "wbmdfc", "ऐक्यश्री", "ঐক্যশ্রী"])) return db.aikyashree;
  if (hasAny(q, ["kanyashree", "कन्याश्री", "কন্যাশ্রী"]) || ["k1", "k2", "k3"].some((w) => hasWord(q, w))) {
    return db.kanyashree;
  }
  if (hasAny(q, ["nabanna", "cmrf", "नबान्न", "নবান্ন"])) return db.nabanna;
  if (hasAny(q, ["jbnsts", "jagadis bose", "जगदीश बोस", "জগদীশ বসু"])) return db.jbnsts;
  if (hasAny(q, ["svmcm", "bikash bhavan", "vivekananda", "विवेकानंद", "विवेकानन्द", "बिकाश भवन", "विकास भवन", "বিবেকানন্দ", "বিকাশ ভবন"])) {
    return db.svmcm;
  }
  if (hasAny(q, ["yasasvi", "यशस्वी", "ईबीसी", "যশস্বী", "ইবিসি"]) || hasWord(q, "ebc") || hasWord(q, "dnt")) {
    return db.pm_yasasvi;
  }
  if (hasAny(q, ["pragati", "saksham", "aicte", "प्रगति", "सक्षम", "প্রগতি", "সক্ষম"])) return db.aicte_pragati;
  if (hasAny(q, ["csss", "central sector", "सेंट्रल सेक्टर", "সেন্ট্রাল সেক্টর"])) return db.nsp_csss;

  // Category + region fallbacks
  const isWB = hasWord(q, "wb") ||
    hasAny(q, ["west bengal", "पश्चिम बंगाल", "वेस्ट बंगाल", "পশ্চিমবঙ্গ", "পশ্চিম বঙ্গ", "পশ্চিম বাংলা", "ওয়েস্ট বেঙ্গল"]);
  const isScSt = hasWord(q, "sc") || hasWord(q, "st") ||
    hasAny(q, ["अनुसूचित", "एससी", "एसटी", "তফসিলি", "তপশিলি", "এসসি", "এসটি"]);
  const isObc = hasWord(q, "obc") || hasAny(q, ["ओबीसी", "ওবিসি"]);

  if (isWB && (isScSt || isObc)) return db.oasis;
  if (isWB && hasAny(q, ["minority", "अल्पसंख्यक", "সংখ্যালঘু"])) return db.aikyashree;
  if (isWB) return db.svmcm;
  if (isScSt || q.includes("top class")) return db.nsp_sc_st;

  // General scholarship question
  if (hasAny(q, ["scholarship", "छात्रवृत्ति", "स्कॉलरशिप", "বৃত্তি", "স্কলারশিপ"])) return db.nsp_csss;

  return null;
}
