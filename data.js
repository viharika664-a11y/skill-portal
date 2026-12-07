// ===== Site information =====
const SITE = {
  name: "Skill Portal",
  nameKn: "ಕೌಶಲ್ಯ ಪೋರ್ಟಲ್",
  motto: "Skills for Everyone. Opportunities for Everyone.",
  mottoKn: "ಎಲ್ಲರಿಗೂ ಕೌಶಲ್ಯ. ಎಲ್ಲರಿಗೂ ಅವಕಾಶ.",
  contactEmail: "support@yourportal.local",
  contactPhone: "+91 00000 00000",
  contactAddress: "Your town, Karnataka"
};

// ===== The 15 sections (menu order) =====
// id   = used in the web address, e.g. #skills
// en/kn = names shown in English and Kannada
const SECTIONS = [
  { id: "home",        no: 1,  en: "Home",                               kn: "ಮುಖಪುಟ",                         icon: "🏠" },
  { id: "register",    no: 2,  en: "Registration & Login",               kn: "ನೋಂದಣಿ ಮತ್ತು ಲಾಗಿನ್",          icon: "👤" },
  { id: "skills",      no: 3,  en: "Skill Development Programs",         kn: "ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ ಕಾರ್ಯಕ್ರಮಗಳು",    icon: "💻" },
  { id: "vocational",  no: 4,  en: "Vocational Training",                kn: "ವೃತ್ತಿಪರ ತರಬೇತಿ",                icon: "🔧" },
  { id: "jobs",        no: 5,  en: "Jobs & Employment",                  kn: "ಉದ್ಯೋಗಾವಕಾಶಗಳು",                icon: "💼" },
  { id: "internships", no: 6,  en: "Internships",                        kn: "ಇಂಟರ್ನ್‌ಶಿಪ್‌ಗಳು",               icon: "🎯" },
  { id: "rural",       no: 7,  en: "Rural Development & Agriculture",    kn: "ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಕೃಷಿ",    icon: "🌾" },
  { id: "women",       no: 8,  en: "Women Empowerment",                  kn: "ಮಹಿಳಾ ಸಬಲೀಕರಣ",                  icon: "👩" },
  { id: "schemes",     no: 9,  en: "Government Schemes & Free Training", kn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಉಚಿತ ತರಬೇತಿ", icon: "🏛️" },
  { id: "selfemp",     no: 10, en: "Self-Employment & Entrepreneurship", kn: "ಸ್ವಯಂ ಉದ್ಯೋಗ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ",    icon: "🚀" },
  { id: "career",      no: 11, en: "Career Guidance & Counselling",      kn: "ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ",             icon: "🧭" },
  { id: "feedback",    no: 12, en: "Announcements & Feedback",           kn: "ಪ್ರಕಟಣೆ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ",      icon: "📢" },
  { id: "digital",     no: 13, en: "Digital Literacy",                   kn: "ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆ",               icon: "📱" },
  { id: "dashboard",   no: 14, en: "User Dashboard",                     kn: "ಬಳಕೆದಾರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",          icon: "📊" },
  { id: "admin",       no: 15, en: "Admin Dashboard",                    kn: "ಆಡಳಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",            icon: "🛠️" }
];

// ===== Sample content for the home page and search =====
// 'section' tells the card which section its "View section" button opens.
const DATA = {
  jobs: [
    { title: "Data Entry Operator", org: "Local Government Office", location: "Mysuru", pay: "₹15,000 per month", type: "Full-time", section: "jobs" },
    { title: "Field Sales Executive", org: "Local Retail Chain", location: "Hubballi", pay: "₹12,000 + incentives", type: "Full-time", section: "jobs" },
    { title: "Garment Tailor", org: "Garment Unit", location: "Shivamogga", pay: "Paid per piece", type: "Part-time", section: "jobs" }
  ],

  courses: [
    { title: "Computer Basics", duration: "4 weeks", fee: "Free", location: "Online", eligibility: "Class 8 and above", provider: "Local Skill Centre", section: "skills" },
    { title: "Python Programming", duration: "8 weeks", fee: "Free for registered students", location: "Online", eligibility: "Class 10 and above", provider: "Local Skill Centre", section: "skills" },
    { title: "Tailoring", duration: "3 months", fee: "Free for women", location: "Village training centre", eligibility: "Age 18 and above", provider: "District Skill Centre", section: "vocational" }
  ],

  schemes: [
    { title: "Skill India Programme", benefit: "Free skill training and certificate", eligibility: "Indian citizens aged 15 and above", documents: "Aadhaar, education certificate", section: "schemes" },
    { title: "Women Entrepreneurship Support", benefit: "Training and small loan guidance", eligibility: "Women with a business idea", documents: "Aadhaar, bank passbook, business plan", section: "women" }
  ],

  featured: [
    { title: "Mobile Repairing", duration: "6 weeks", fee: "Free", location: "Nearby training centre", section: "vocational" },
    { title: "Organic Farming", duration: "1 month", fee: "Free", location: "Farm training centre", section: "rural" },
    { title: "Spoken English", duration: "6 weeks", fee: "Free", location: "Online and local centres", section: "skills" }
  ],

  announcements: [
    { date: "2025-03-10", text: "New Computer Basics batch starts next Monday." },
    { date: "2025-03-08", text: "Registration open for the free tailoring course." }
  ]
};

// Friendly labels for card details (English for now)
const LABELS = {
  org: "Organisation", location: "Location", pay: "Pay", type: "Type",
  duration: "Duration", fee: "Fee", eligibility: "Eligibility",
  provider: "Provider", benefit: "Benefit", documents: "Documents"
};