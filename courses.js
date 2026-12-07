// =====================================================
// courses.js: course list for each section.
// Tapping a course opens its reference website in a new tab.
// To change a link, edit only the url text in quotes.
// =====================================================

// Website addresses used below (edit here to change them everywhere)
const SITE_LINKS = {
  gcf: "https://edu.gcfglobal.org/en/",
  freecodecamp: "https://www.freecodecamp.org/learn/",
  swayam: "https://swayam.gov.in/",
  cisco: "https://www.netacad.com/",
  microsoft: "https://learn.microsoft.com/",
  skillindia: "https://www.skillindiadigital.gov.in/",
  eskill: "https://eskillindia.org/",
  rbi: "https://www.rbi.org.in/",
  startupindia: "https://www.startupindia.gov.in/",
  msme: "https://msme.gov.in/",
  udyam: "https://udyamregistration.gov.in/",
  kvic: "https://kvic.gov.in/",
  ncs: "https://www.ncs.gov.in/",
  aicte: "https://internship.aicte-india.org/",
  apprenticeship: "https://www.apprenticeshipindia.gov.in/",
  nats: "https://nats.education.gov.in/",
  myscheme: "https://www.myscheme.gov.in/",
  aajeevika: "https://aajeevika.gov.in/",
  icar: "https://icar.org.in/",
  kvk: "https://kvk.icar.gov.in/",
  nddb: "https://www.nddb.coop/",
  mushroom: "https://nrcmushroom.org/",
  agriculture: "https://agricoop.gov.in/",
  nios: "https://www.nios.ac.in/",
  kstos: "https://www.kstos.in/",
  cybercrime: "https://cybercrime.gov.in/",
  redcross: "https://www.indianredcross.org/",
  mnre: "https://mnre.gov.in/"
};

// Each entry: section (must match an id in app.js), title, resource name, url, and what the user gets
const COURSE_LINKS = [
  // ----- Section 3: Skill Development Programs -----
  { section: "skills", title: "Basic Computer", resource: "GCFGlobal", url: SITE_LINKS.gcf, use: "Computer basics and tutorials" },
  { section: "skills", title: "MS Word and Excel", resource: "GCFGlobal", url: SITE_LINKS.gcf, use: "Office lessons" },
  { section: "skills", title: "Python Programming", resource: "freeCodeCamp", url: SITE_LINKS.freecodecamp, use: "Coding lessons and exercises" },
  { section: "skills", title: "Web Development", resource: "freeCodeCamp", url: SITE_LINKS.freecodecamp, use: "HTML, CSS and JavaScript" },
  { section: "skills", title: "AI and Data Science", resource: "SWAYAM", url: SITE_LINKS.swayam, use: "Online courses" },
  { section: "skills", title: "Data Analytics", resource: "SWAYAM", url: SITE_LINKS.swayam, use: "Online courses" },
  { section: "skills", title: "Networking", resource: "Cisco Networking Academy", url: SITE_LINKS.cisco, use: "Networking and cybersecurity courses" },
  { section: "skills", title: "Microsoft Technology", resource: "Microsoft Learn", url: SITE_LINKS.microsoft, use: "Tutorials and practical learning" },
  { section: "skills", title: "Digital Marketing", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Indian skill development resources" },
  { section: "skills", title: "Graphic Designing", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Indian skill development resources" },
  { section: "skills", title: "Entrepreneurship", resource: "Startup India", url: SITE_LINKS.startupindia, use: "Startup guidance and courses" },
  { section: "skills", title: "Financial Literacy", resource: "Reserve Bank of India", url: SITE_LINKS.rbi, use: "Financial education" },
  { section: "skills", title: "Digital Literacy", resource: "GCFGlobal", url: SITE_LINKS.gcf, use: "Internet, email and online safety" },
  { section: "skills", title: "Communication Skills", resource: "eSkill India", url: SITE_LINKS.eskill, use: "Workplace and communication skills" },
  { section: "skills", title: "Spoken English", resource: "eSkill India", url: SITE_LINKS.eskill, use: "Spoken English lessons" },
  { section: "skills", title: "Public Speaking", resource: "eSkill India", url: SITE_LINKS.eskill, use: "Public speaking tutorials" },
  { section: "skills", title: "Interview Preparation", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Interview preparation" },
  { section: "skills", title: "Resume Preparation", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Resume preparation" },
  { section: "skills", title: "Personality Development", resource: "SWAYAM", url: SITE_LINKS.swayam, use: "Personality development courses" },
  { section: "skills", title: "Workplace Skills", resource: "eSkill India", url: SITE_LINKS.eskill, use: "Workplace skills training" },

  // ----- Section 4: Vocational Training -----
  { section: "vocational", title: "Tailoring", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Tailoring courses" },
  { section: "vocational", title: "Sewing Machine Operation", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Machine operation training" },
  { section: "vocational", title: "Fashion Designing", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Fashion and design courses" },
  { section: "vocational", title: "Embroidery", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Embroidery training" },
  { section: "vocational", title: "Beauty and Wellness", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Beauty and wellness courses" },
  { section: "vocational", title: "Hairdressing", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Hairdressing training" },
  { section: "vocational", title: "Electrical Work", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Electrical training courses" },
  { section: "vocational", title: "Plumbing", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Plumbing training courses" },
  { section: "vocational", title: "Welding", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Welding training courses" },
  { section: "vocational", title: "Carpentry", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Carpentry training courses" },
  { section: "vocational", title: "Automobile Repair", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Automobile repair courses" },
  { section: "vocational", title: "Mobile Repairing", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Mobile repair courses" },
  { section: "vocational", title: "Healthcare Assistance", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Healthcare training" },
  { section: "vocational", title: "Hospitality", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Hospitality courses" },
  { section: "vocational", title: "Hotel Management", resource: "SWAYAM", url: SITE_LINKS.swayam, use: "Free hotel and hospitality courses" },
  { section: "vocational", title: "Cooking and Baking", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Cooking and food courses" },
  { section: "vocational", title: "First Aid", resource: "Indian Red Cross Society", url: SITE_LINKS.redcross, use: "First aid learning resources" },
  { section: "vocational", title: "Solar Energy Basics", resource: "Ministry of New and Renewable Energy", url: SITE_LINKS.mnre, use: "Solar energy information" },

  // ----- Section 5: Jobs and Employment -----
  { section: "jobs", title: "Government and Private Jobs", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Job search and career services" },
  { section: "jobs", title: "Rural Employment", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Job search and career services" },
  { section: "jobs", title: "Freshers' Jobs", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Job search for new graduates" },
  { section: "jobs", title: "Skill Training Opportunities", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Training opportunities" },

  // ----- Section 6: Internships -----
  { section: "internships", title: "Technical Internships", resource: "AICTE Internship Portal", url: SITE_LINKS.aicte, use: "Internship opportunities" },
  { section: "internships", title: "Government Internships", resource: "AICTE Internship Portal", url: SITE_LINKS.aicte, use: "Internship opportunities" },
  { section: "internships", title: "Private Company Internships", resource: "AICTE Internship Portal", url: SITE_LINKS.aicte, use: "Internship opportunities" },
  { section: "internships", title: "Apprenticeships", resource: "Apprenticeship India", url: SITE_LINKS.apprenticeship, use: "Apprenticeship opportunities" },
  { section: "internships", title: "Graduate Apprenticeships", resource: "NATS", url: SITE_LINKS.nats, use: "Apprenticeship training" },

  // ----- Section 7: Rural Development and Agriculture -----
  { section: "rural", title: "Modern Farming", resource: "ICAR", url: SITE_LINKS.icar, use: "Agricultural research and guidance" },
  { section: "rural", title: "Agricultural Training", resource: "Krishi Vigyan Kendra", url: SITE_LINKS.kvk, use: "Local agricultural training centres" },
  { section: "rural", title: "Organic Farming", resource: "ICAR", url: SITE_LINKS.icar, use: "Organic farming guidance" },
  { section: "rural", title: "Dairy Farming", resource: "National Dairy Development Board", url: SITE_LINKS.nddb, use: "Dairy management" },
  { section: "rural", title: "Poultry Farming", resource: "ICAR", url: SITE_LINKS.icar, use: "Animal husbandry guidance" },
  { section: "rural", title: "Mushroom Cultivation", resource: "ICAR Mushroom Research Centre", url: SITE_LINKS.mushroom, use: "Cultivation methods" },
  { section: "rural", title: "Food Processing", resource: "SWAYAM", url: SITE_LINKS.swayam, use: "Relevant learning courses" },
  { section: "rural", title: "Agricultural Machinery Training", resource: "Krishi Vigyan Kendra", url: SITE_LINKS.kvk, use: "Farm machinery training" },

  // ----- Section 8: Women Empowerment -----
  { section: "women", title: "Free Skill Training for Women", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Free skill training" },
  { section: "women", title: "Tailoring and Fashion Design", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Tailoring and fashion training" },
  { section: "women", title: "Computer Training", resource: "GCFGlobal", url: SITE_LINKS.gcf, use: "Computer tutorials" },
  { section: "women", title: "Home-Based Employment", resource: "Aajeevika (DAY-NRLM)", url: SITE_LINKS.aajeevika, use: "Women livelihood support" },
  { section: "women", title: "Women Entrepreneurship", resource: "Aajeevika (DAY-NRLM)", url: SITE_LINKS.aajeevika, use: "Women livelihood and business support" },
  { section: "women", title: "Self-Help Groups", resource: "Aajeevika (DAY-NRLM)", url: SITE_LINKS.aajeevika, use: "Self-help group information" },
  { section: "women", title: "Government Schemes for Women", resource: "MyScheme", url: SITE_LINKS.myscheme, use: "Find schemes by eligibility" },
  { section: "women", title: "Flexible and Remote Jobs", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Job search and career services" },

  // ----- Section 9: Government Schemes and Free Training -----
  { section: "schemes", title: "Skill India", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Skill courses and vocational training" },
  { section: "schemes", title: "PMKVY", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Free skill training and certificate" },
  { section: "schemes", title: "State Skill Development Programs", resource: "MyScheme", url: SITE_LINKS.myscheme, use: "Find schemes by eligibility" },
  { section: "schemes", title: "Free Vocational Training", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Free vocational training" },
  { section: "schemes", title: "Scholarships", resource: "MyScheme", url: SITE_LINKS.myscheme, use: "Find scholarships by eligibility" },
  { section: "schemes", title: "Self-Employment Schemes", resource: "MyScheme", url: SITE_LINKS.myscheme, use: "Find schemes by eligibility" },
  { section: "schemes", title: "Rural Development Schemes", resource: "MyScheme", url: SITE_LINKS.myscheme, use: "Find schemes by eligibility" },
  { section: "schemes", title: "Women Empowerment Schemes", resource: "MyScheme", url: SITE_LINKS.myscheme, use: "Find schemes by eligibility" },
  { section: "schemes", title: "Disability Support Schemes", resource: "MyScheme", url: SITE_LINKS.myscheme, use: "Find schemes by eligibility" },
  { section: "schemes", title: "Agricultural Schemes", resource: "Ministry of Agriculture", url: SITE_LINKS.agriculture, use: "Agricultural schemes" },
  { section: "schemes", title: "MSME Schemes", resource: "Ministry of MSME", url: SITE_LINKS.msme, use: "Small business schemes" },
  { section: "schemes", title: "Financial Education", resource: "Reserve Bank of India", url: SITE_LINKS.rbi, use: "Financial education" },

  // ----- Section 10: Self-Employment and Entrepreneurship -----
  { section: "selfemp", title: "Starting a Small Business", resource: "Startup India", url: SITE_LINKS.startupindia, use: "Startup guidance" },
  { section: "selfemp", title: "Business Ideas", resource: "Startup India", url: SITE_LINKS.startupindia, use: "Startup ideas and guidance" },
  { section: "selfemp", title: "Small Business Registration", resource: "Udyam Registration", url: SITE_LINKS.udyam, use: "Official MSME registration" },
  { section: "selfemp", title: "Small-Scale Industries", resource: "Ministry of MSME", url: SITE_LINKS.msme, use: "Small-scale industry information" },
  { section: "selfemp", title: "Handicrafts and Home Businesses", resource: "KVIC", url: SITE_LINKS.kvic, use: "Village and handicraft industry support" },
  { section: "selfemp", title: "Loan and Financial Assistance", resource: "Ministry of MSME", url: SITE_LINKS.msme, use: "Business loan information" },
  { section: "selfemp", title: "Entrepreneurship Training", resource: "Startup India", url: SITE_LINKS.startupindia, use: "Entrepreneurship courses" },
  { section: "selfemp", title: "Government Business Support Schemes", resource: "Ministry of MSME", url: SITE_LINKS.msme, use: "Enterprise development information" },

  // ----- Section 11: Career Guidance and Counselling -----
  { section: "career", title: "Career Options After SSLC", resource: "NIOS", url: SITE_LINKS.nios, use: "Open schooling after 10th" },
  { section: "career", title: "Career Options After PUC", resource: "Karnataka State Open School", url: SITE_LINKS.kstos, use: "Open schooling after 12th" },
  { section: "career", title: "Career Options After Graduation", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Career services" },
  { section: "career", title: "Career Guidance Based on Interests", resource: "National Career Service", url: SITE_LINKS.ncs, use: "Career guidance" },

  // ----- Section 13: Digital Literacy -----
  { section: "digital", title: "Basic Computer Knowledge", resource: "GCFGlobal", url: SITE_LINKS.gcf, use: "Basic computer tutorials" },
  { section: "digital", title: "Internet Usage", resource: "GCFGlobal", url: SITE_LINKS.gcf, use: "Internet tutorials" },
  { section: "digital", title: "Email Creation", resource: "GCFGlobal", url: SITE_LINKS.gcf, use: "Email tutorials" },
  { section: "digital", title: "Online Application Guidance", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Digital skill courses" },
  { section: "digital", title: "Digital Payment Awareness", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Digital skill courses" },
  { section: "digital", title: "Cybersecurity Awareness", resource: "Cyber Crime Portal", url: SITE_LINKS.cybercrime, use: "Online safety and reporting" },
  { section: "digital", title: "Smartphone Usage", resource: "Skill India Digital Hub", url: SITE_LINKS.skillindia, use: "Digital skill courses" }
];

// ----- Draws one section as a list of course cards -----
function txt(en, kn) {
  return currentLang === "kn" ? kn : en;
}

function drawCourseLinks(view, sectionId) {
  const section = SECTIONS.find(s => s.id === sectionId);
  const items = COURSE_LINKS.filter(c => c.section === sectionId);

  const cards = items.map(c => `
    <a class="card tilt reveal course-link" href="${c.url}" target="_blank" rel="noopener noreferrer">
      <h3>${c.title} ↗</h3>
      <p><b>${txt("Resource", "ಮೂಲ")}:</b> ${c.resource}</p>
      <p>${c.use}</p>
    </a>`).join("");

  view.innerHTML = `
    <div class="page-head reveal">
      <h1>${section.icon} ${sectionName(section)}</h1>
      <p class="muted">${txt(
        "Tap a course to open its lessons on the reference website. It opens in a new tab.",
        "ಪಾಠಗಳನ್ನು ತೆರೆಯಲು ಕೋರ್ಸ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ. ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ."
      )}</p>
    </div>
    <div class="grid">${cards}</div>`;

  observeReveal();
}

// Connect every course section to the menu
["skills", "vocational", "jobs", "internships", "rural", "women", "schemes", "selfemp", "career", "digital"]
  .forEach(id => {
    SECTION_RENDERERS[id] = view => drawCourseLinks(view, id);
  });