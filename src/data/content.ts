/**
 * All public-facing website content, taken from the
 * DITI Business Plan & 5-Year Forecast (Draft 1.0).
 * Edit copy here, not inside the components.
 *
 * Confidential plan data (revenue, costs, profit, break-even, risks)
 * is intentionally NOT included.
 */

import type { IconName } from "@/components/Icon";

export const site = {
  name: "DITI",
  fullName: "Dhaka Institute of Technology & Innovation",
  tagline: "Learn • Innovate • Transform",
  // TODO: replace placeholder contact details before launch
  contact: {
    campus: "Banani / Mohakhali / Gulshan-1, Dhaka (address to be confirmed)",
    phone: "+880 XXXX-XXXXXX",
    email: "admissions@your-domain",
  },
};

export const nav = [
  { href: "#pathway", label: "Pathway" },
  { href: "#programmes", label: "Programmes" },
  { href: "#fees", label: "Fees" },
  { href: "#campus", label: "Campus" },
  { href: "#admissions", label: "Admissions" },
  { href: "#faq", label: "FAQ" },
];

/* ---------- Mega menu ----------
 * Structure inspired by large UK university sites (top-level sections, each opening
 * several columns of headed link groups), with DITI's own visual treatment.
 * `sections` lists the page section ids that light up the top-level item while scrolling.
 * `quick` fills the strip along the bottom of each panel; `columns` are the link columns.
 * `filter` on a link preselects that category in the Programmes grid.
 */
export type MenuLink = {
  label: string;
  href: string;
  desc?: string;
  badge?: string;
  filter?: "all" | ProgrammeCategory;
};

export type MenuGroup = { title: string; links: MenuLink[] };

export type MenuItem = {
  id: string;
  label: string;
  sections: string[];
  intro: { eyebrow: string; title: string; text: string; href: string; cta: string };
  quick: MenuLink[];
  columns: MenuGroup[][];
  /** Mini infographic at the foot of the photo stage; size sets a relative width */
  track: { value: string; label: string; href: string; size?: number; filter?: MenuLink["filter"] }[];
};

export const menu: MenuItem[] = [
  {
    id: "study",
    label: "Study",
    sections: ["about", "pathway", "routes"],
    intro: {
      eyebrow: "Study at DITI",
      title: "A UK Bachelor's, starting in Dhaka.",
      text: "Two years of technology study at DITI, then a UK top-up year in the UK or in Bangladesh.",
      href: "#pathway",
      cta: "How the pathway works",
    },
    quick: [
      { label: "Getting started at DITI", href: "#about" },
      { label: "The 2+1 pathway", href: "#pathway" },
      { label: "Open days & events", href: "#admissions" },
      { label: "Fees & payment plans", href: "#fees" },
    ],
    columns: [
      [
        {
          title: "Your pathway",
          links: [
            { label: "Year 1 at DITI (Level 4)", desc: "Build your foundations in Dhaka", href: "#pathway" },
            { label: "Year 2 at DITI (Level 5)", desc: "Specialise in your subject", href: "#pathway" },
            { label: "UK top-up year", desc: "Subject to partner university approval", href: "#pathway" },
            { label: "Choose your route", desc: "Three ways to finish your degree", href: "#routes", badge: "3 routes" },
          ],
        },
      ],
      [
        {
          title: "Why DITI",
          links: [
            { label: "Affordable UK pathway", desc: "£3,000 a year at DITI", href: "#about" },
            { label: "Technology-first teaching", desc: "Computing, cyber, AI and data", href: "#about" },
            { label: "Quality & standards", desc: "How we keep UK-level quality", href: "#quality" },
          ],
        },
        {
          title: "Who it's for",
          links: [
            { label: "School leavers", desc: "HSC, A-Level and diploma students", href: "#who" },
            { label: "Parents & families", desc: "Transparent fees, strong support", href: "#who" },
          ],
        },
      ],
      [
        {
          title: "Learning experience",
          links: [
            { label: "Hands-on projects", desc: "Live projects and real tools", href: "#experience" },
            { label: "Industry-ready skills", desc: "Learn what employers use", href: "#experience" },
            { label: "Student support", desc: "Advisors from enquiry to graduation", href: "#experience" },
          ],
        },
        {
          title: "Experience DITI",
          links: [
            { label: "Campus & facilities", desc: "Planned for central Dhaka", href: "#campus" },
            { label: "Events & webinars", desc: "Meet us before you apply", href: "#admissions" },
          ],
        },
      ],
    ],
    track: [
      { value: "Year 1", label: "Dhaka", href: "#pathway" },
      { value: "Year 2", label: "Dhaka", href: "#pathway" },
      { value: "Final year", label: "UK top-up", href: "#pathway" },
    ],
  },
  {
    id: "programmes",
    label: "Programmes",
    sections: ["programmes"],
    intro: {
      eyebrow: "8 programmes",
      title: "Build a career in technology.",
      text: "From computing and cyber security to AI, data and digital business.",
      href: "#programmes",
      cta: "See all programmes",
    },
    quick: [
      { label: "All programmes", href: "#programmes", filter: "all" },
      { label: "Programme Finder", href: "#programmes", filter: "all" },
      { label: "Entry requirements", href: "#admissions" },
      { label: "Talk to an advisor", href: "#apply" },
    ],
    columns: [
      [
        {
          title: "Core technology",
          links: [
            { label: "Computing & Information Technology", href: "#programmes", filter: "tech" },
            { label: "Cyber Security", href: "#programmes", filter: "tech", badge: "Popular" },
            { label: "Software Engineering", href: "#programmes", filter: "tech" },
            { label: "Games & Interactive Technology", href: "#programmes", filter: "tech" },
          ],
        },
      ],
      [
        {
          title: "AI & data",
          links: [{ label: "Artificial Intelligence & Data Science", href: "#programmes", filter: "data", badge: "New" }],
        },
        {
          title: "Business & digital",
          links: [
            { label: "Digital Marketing & Business Technology", href: "#programmes", filter: "business" },
            { label: "Business Information Systems", href: "#programmes", filter: "business" },
          ],
        },
      ],
      [
        {
          title: "Start here",
          links: [
            { label: "Foundation in Technology & Innovation", desc: "Your first step into Level 4", href: "#programmes", filter: "foundation" },
          ],
        },
        {
          title: "Where it leads",
          links: [
            { label: "UK top-up degrees", desc: "Subject to partner university approval", href: "#routes" },
            { label: "Careers in tech", desc: "Skills employers look for", href: "#experience" },
          ],
        },
      ],
    ],
    track: [
      { value: "4", label: "Core tech", href: "#programmes", filter: "tech" },
      { value: "1", label: "AI & data", href: "#programmes", filter: "data" },
      { value: "2", label: "Business", href: "#programmes", filter: "business" },
      { value: "1", label: "Foundation", href: "#programmes", filter: "foundation" },
    ],
  },
  {
    id: "fees",
    label: "Fees",
    sections: ["fees"],
    intro: {
      eyebrow: "Fees & payment",
      title: "Clear fees. Flexible payments.",
      text: "One transparent price for Years 1 and 2, paid in four instalments.",
      href: "#fees",
      cta: "View fee breakdown",
    },
    quick: [
      { label: "Fee breakdown", href: "#fees" },
      { label: "Instalment plan", href: "#fees" },
      { label: "Fee FAQs", href: "#faq" },
      { label: "Ask about fees", href: "#apply" },
    ],
    columns: [
      [
        {
          title: "Tuition fees",
          links: [
            { label: "Year 1 at DITI", desc: "£3,000", href: "#fees" },
            { label: "Year 2 at DITI", desc: "£3,000", href: "#fees" },
            { label: "UK top-up year", desc: "£4,950, subject to partner approval", href: "#fees" },
          ],
        },
      ],
      [
        {
          title: "Paying your fees",
          links: [
            { label: "4-instalment plan", desc: "Spread the cost across the year", href: "#fees" },
            { label: "First payment", desc: "From £1,500 before enrolment", href: "#fees" },
          ],
        },
        {
          title: "Planning",
          links: [{ label: "Compare study routes", desc: "Costs for each way to finish", href: "#routes" }],
        },
      ],
      [
        {
          title: "Help & support",
          links: [
            { label: "Frequently asked questions", desc: "Fees, entry, pathway and more", href: "#faq" },
            { label: "Speak to an advisor", desc: "Free one-to-one consultation", href: "#apply" },
          ],
        },
      ],
    ],
    track: [
      { value: "£3,000", label: "Year 1", href: "#fees", size: 3000 },
      { value: "£3,000", label: "Year 2", href: "#fees", size: 3000 },
      { value: "£4,950", label: "UK top-up", href: "#fees", size: 4950 },
    ],
  },
  {
    id: "campus",
    label: "Campus",
    sections: ["campus"],
    intro: {
      eyebrow: "Campus life",
      title: "Study in the heart of Dhaka.",
      text: "Our flagship campus is planned for central Dhaka, easy to reach and trusted by parents.",
      href: "#campus",
      cta: "Explore the campus",
    },
    quick: [
      { label: "Campus location", href: "#campus" },
      { label: "Open days & events", href: "#admissions" },
      { label: "Learning experience", href: "#experience" },
      { label: "Contact us", href: "#apply" },
    ],
    columns: [
      [
        {
          title: "Our campus",
          links: [
            { label: "Location", desc: "Planned: Banani, Mohakhali or Gulshan-1", href: "#campus" },
            { label: "Computer labs", desc: "Planned modern teaching labs", href: "#campus" },
            { label: "Classrooms & library", desc: "Planned digital library access", href: "#campus" },
          ],
        },
      ],
      [
        {
          title: "Student life",
          links: [
            { label: "How you'll learn", desc: "Practical, project-based learning", href: "#experience" },
            { label: "Projects & workshops", desc: "Build a portfolio as you study", href: "#experience" },
            { label: "Support for students", desc: "Advisors throughout your studies", href: "#experience" },
          ],
        },
      ],
      [
        {
          title: "Visit us",
          links: [
            { label: "Parent evenings", href: "#admissions" },
            { label: "Free tech workshops", href: "#admissions", badge: "Free" },
            { label: "UK progression webinars", href: "#admissions" },
          ],
        },
      ],
    ],
    track: [
      { value: "5–7", label: "Classrooms", href: "#campus" },
      { value: "1–2", label: "Computer labs", href: "#campus" },
      { value: "8,000", label: "Sq ft, planned", href: "#campus" },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    sections: ["admissions", "faq", "apply"],
    intro: {
      eyebrow: "Admissions",
      title: "Apply in five simple steps.",
      text: "From your first enquiry to Year 1, our advisors guide you all the way.",
      href: "#admissions",
      cta: "See the steps",
    },
    quick: [
      { label: "How to apply", href: "#admissions" },
      { label: "Enquire now", href: "#apply" },
      { label: "FAQs", href: "#faq" },
      { label: "Contact admissions", href: "#apply" },
    ],
    columns: [
      [
        {
          title: "Applying",
          links: [
            { label: "Application steps", desc: "Enquire → apply → enrol", href: "#admissions" },
            { label: "Entry requirements", desc: "HSC, A-Level and equivalents", href: "#admissions" },
            { label: "Launch intake", desc: "Now recruiting", href: "#apply", badge: "Open" },
          ],
        },
      ],
      [
        {
          title: "Support",
          links: [
            { label: "Free consultation", desc: "One-to-one with an advisor", href: "#apply" },
            { label: "Parents & guardians", desc: "What families need to know", href: "#who" },
            { label: "Frequently asked questions", desc: "Pathway, fees, entry and more", href: "#faq" },
          ],
        },
      ],
      [
        {
          title: "Contact",
          links: [
            { label: "Enquiry form", desc: "Send us your questions", href: "#apply" },
            { label: "Phone & email", desc: "Talk to admissions", href: "#apply" },
          ],
        },
      ],
    ],
    track: [
      { value: "1", label: "Enquire", href: "#apply" },
      { value: "2", label: "Apply", href: "#admissions" },
      { value: "3", label: "Placement", href: "#admissions" },
      { value: "4", label: "Enrol", href: "#admissions" },
      { value: "5", label: "Start", href: "#admissions" },
    ],
  },
];

export const fees = {
  year1: 3000,
  year2: 3000,
  topUp: 4950,
  get total() {
    return this.year1 + this.year2 + this.topUp;
  },
  enrolmentMinimum: 1500,
};

export const rotatingSubjects = [
  "Cyber Security",
  "Artificial Intelligence",
  "Software Engineering",
  "Data Analytics",
  "Computing & IT",
  "Digital Marketing Tech",
];

export const subjects = [
  "Computing",
  "Cyber Security",
  "Artificial Intelligence",
  "Data Analytics",
  "Software Engineering",
  "Digital Marketing Technology",
  "Business Information Systems",
  "Games & Interactive Tech",
];

export const journey = [
  { num: "01", title: "Year 1 · DITI Dhaka", text: "Academic, digital & subject foundations", fee: "£3,000" },
  { num: "02", title: "Year 2 · DITI Dhaka", text: "Advanced study & progression readiness", fee: "£3,000" },
  { num: "03", title: "Top-up · UK or Bangladesh", text: "Final-year UK university degree award", fee: "£4,950", gold: true },
];

export const pathwaySteps = [
  {
    year: "Year 1",
    image: "/images/dhaka-skyline.jpg",
    location: "DITI Dhaka",
    title: "Foundations",
    text: "Academic, digital and subject-specific learning, with academic English and study skills support built in.",
    fee: "£3,000",
    points: ["Academic & digital foundations", "Subject-specific learning", "Academic English support"],
  },
  {
    year: "Year 2",
    image: "/images/dhaka-river.jpg",
    location: "DITI Dhaka",
    title: "Advanced study",
    text: "Advanced diploma and degree-level preparation, real projects, and progression readiness checks.",
    fee: "£3,000",
    points: ["Degree-level preparation", "Real technology projects", "Progression readiness checks"],
  },
  {
    year: "Year 3",
    image: "/images/uk-london.jpg",
    location: "UK or Bangladesh",
    title: "UK top-up degree",
    text: "Your final-year UK university degree award, subject to partner university approval.",
    fee: "£4,950",
    gold: true,
    points: ["Final-year UK university award", "Study in the UK or Bangladesh", "Subject to partner approval"],
  },
];

export const routes = [
  {
    id: "a",
    label: "Route A",
    short: "BD + UK",
    title: "Bangladesh + UK progression",
    text: "Complete Year 1 and Year 2 at DITI, then progress to the UK for your final-year top-up.",
    best: "students who want international study and the UK experience.",
    nodes: [
      { code: "BD", label: "Year 1" },
      { code: "BD", label: "Year 2" },
      { code: "UK", label: "Top-up", gold: true },
    ],
  },
  {
    id: "b",
    label: "Route B",
    short: "Full Bangladesh",
    title: "Full Bangladesh delivery",
    text: "Complete Year 1, Year 2 and the top-up in Bangladesh, where a UK university approves local delivery.",
    best: "the lowest total cost while staying close to home.",
    nodes: [
      { code: "BD", label: "Year 1" },
      { code: "BD", label: "Year 2" },
      { code: "BD", label: "UK top-up", gold: true },
    ],
  },
  {
    id: "c",
    label: "Route C",
    short: "Flexible",
    title: "Flexible pathway",
    text: "Foundation, Level 3, Level 4 and Level 5 routes with multiple international progression options.",
    best: "students who need a starting point that fits their qualifications.",
    nodes: [
      { code: "F", label: "Foundation" },
      { code: "L3", label: "Level 3" },
      { code: "L4", label: "Level 4" },
      { code: "L5", label: "Level 5" },
      { code: "→", label: "Progress", gold: true },
    ],
  },
];

export type ProgrammeCategory = "tech" | "data" | "business" | "foundation";

export const programmeFilters: { id: "all" | ProgrammeCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tech", label: "Core technology" },
  { id: "data", label: "AI & data" },
  { id: "business", label: "Business & digital" },
  { id: "foundation", label: "Foundation" },
];

export const programmes: {
  title: string;
  award: string;
  text: string;
  cat: ProgrammeCategory;
  icon: IconName;
  /** Card photo in public/images (stock photography until real DITI photos exist) */
  image: string;
  tag?: { label: string; tone: "navy" | "blue" | "gold" };
}[] = [
  {
    title: "Computing & Information Technology",
    image: "/images/prog-computing.jpg",
    award: "Foundation · L4 · L5 · BSc top-up",
    text: "The broadest technology route: programming, networks, systems and the core skills behind every digital career.",
    cat: "tech",
    icon: "monitor",
    tag: { label: "Most popular", tone: "navy" },
  },
  {
    title: "Cyber Security",
    image: "/images/prog-cyber-servers.jpg",
    award: "L4–5 pathway · BSc top-up",
    text: "Protect systems and data for finance, government, telecoms, business and education, all sectors hiring now.",
    cat: "tech",
    icon: "shield",
    tag: { label: "High demand", tone: "blue" },
  },
  {
    title: "Artificial Intelligence & Data Science",
    image: "/images/prog-ai-lab.jpg",
    award: "Foundation · L4–5 · BSc top-up",
    text: "Machine learning, data analytics and intelligent systems, taught through practical, real-world projects.",
    cat: "data",
    icon: "cpu",
    tag: { label: "Future-facing", tone: "blue" },
  },
  {
    title: "Software Engineering",
    image: "/images/prog-software.jpg",
    award: "L4–5 · BSc top-up",
    text: "Project-based learning in building, testing and shipping software, with direct routes into employment.",
    cat: "tech",
    icon: "code",
  },
  {
    title: "Digital Marketing & Business Technology",
    image: "/images/prog-marketing.jpg",
    award: "BA/BSc pathway · Diploma",
    text: "Where marketing meets technology: analytics, platforms, content and growth for the digital economy.",
    cat: "business",
    icon: "chart",
  },
  {
    title: "Business Information Systems",
    image: "/images/prog-bis.jpg",
    award: "L4–5 · Top-up",
    text: "The bridge between business and technology: systems, data and digital transformation.",
    cat: "business",
    icon: "database",
  },
  {
    title: "Games & Interactive Technology",
    image: "/images/prog-games.jpg",
    award: "Diploma · Top-up route",
    text: "Game design, interactive media and creative technology for the next generation of digital creators.",
    cat: "tech",
    icon: "gamepad",
  },
  {
    title: "Foundation in Technology & Innovation",
    image: "/images/prog-foundation.jpg",
    award: "Pre-degree · Foundation year",
    text: "Academic preparation for students who need extra support before starting Level 4 study.",
    cat: "foundation",
    icon: "book",
    tag: { label: "Start here", tone: "gold" },
  },
];

export const topUpDegrees = [
  "BSc Computing",
  "BSc Cyber Security",
  "BSc Software Engineering",
  "BSc Artificial Intelligence",
  "BSc Data Analytics",
  "BSc Business Computing",
  "BSc Digital Marketing",
  "BA/BSc Business Management with Digital Innovation",
];

export const instalments = [
  { amount: 500, label: "Application & registration", msg: "Application submitted and your registration is underway." },
  { amount: 1000, label: "Before induction", msg: "£1,500 paid: you've reached the minimum for full enrolment. Welcome to induction!" },
  { amount: 750, label: "Month 3–4", msg: "Payments up to date, so your formal assessments stay unlocked." },
  { amount: 750, label: "Month 6–7", msg: "Annual DITI fee complete. You're all set for the year!" },
];

/** Ordered from first step to last: each column on the page is taller than the one before */
export const experience = [
  {
    title: "Get support",
    points: ["Personal tutoring, attendance support and early intervention", "Academic English support and progression readiness checks"],
    image: "/images/life-support.jpg",
    alt: "Students working together at a library table",
    focus: "40% 70%",
  },
  {
    title: "Build skills",
    points: ["Free workshops in AI, cyber security, coding and digital marketing", "Live technology projects"],
    image: "/images/event-workshop.jpg",
    alt: "Two people solving a coding problem at a computer",
    focus: "78% 40%",
  },
  {
    title: "Meet employers",
    points: ["Employer links and internships", "The annual DITI technology conference"],
    image: "/images/life-industry.jpg",
    alt: "A speaker giving a talk to a group in a modern workspace",
    focus: "28% 50%",
  },
  {
    title: "Launch your career",
    points: ["Career planning and a dedicated student career centre", "UK progression webinars with university representatives"],
    image: "/images/career.jpg",
    alt: "Two colleagues celebrating at work with a high five",
    focus: "76% 50%",
  },
];

export const audiences = [
  { title: "School leavers", image: "/images/who-school.jpg", text: "HSC, A-Level, English-medium, English-version and diploma students seeking a UK degree route." },
  { title: "Families", image: "/images/who-families.jpg", text: "Parents looking for an affordable 2+1 UK degree pathway with transparent fees and strong support." },
  { title: "Future technologists", image: "/images/who-tech.jpg", text: "Students passionate about computing, AI, cyber security, software, data and digital careers." },
  { title: "Professionals", image: "/images/who-pro.jpg", text: "Working professionals seeking degree progression or technology upskilling." },
  { title: "International students", image: "/images/who-intl.jpg", text: "Students from Nepal, Sri Lanka, Nigeria, Pakistan, Palestine and beyond, studying in Dhaka before UK progression." },
];

export const facilities = [
  { value: 7, label: "classrooms (5–7 planned), 25–35 seats" },
  { value: 2, label: "computer labs (1–2), 25–35 PCs each" },
  { value: 5, label: "counselling & admissions rooms (3–5)" },
  { value: 8000, label: "sq ft study centre (6,000–8,000)" },
];

export const amenities = [
  "Seminar & event room",
  "Digital library zone",
  "Student common space",
  "Generator & reliable internet",
  "Lift & full fire safety",
];

export const quality: { title: string; icon: IconName; items: string[] }[] = [
  {
    title: "Academic governance",
    icon: "building",
    items: ["Board of Directors", "Academic Board", "Teaching, Learning & Assessment Committee", "Assessment Board", "Quality & Standards Committee"],
  },
  {
    title: "Student protection",
    icon: "shield",
    items: ["Student Experience Committee", "Safeguarding & Welfare Committee", "Student Protection Plan", "Complaints & academic appeals", "Safeguarding & under-18 policy"],
  },
  {
    title: "Transparent policies",
    icon: "file",
    items: ["Admissions Policy", "Fees, Refund & Compensation", "Academic Integrity", "Attendance & Engagement", "Data Protection & Privacy"],
  },
];

export const admissionSteps = [
  { title: "Enquire", text: "Talk to an admissions advisor about your goals, qualifications and the right programme.", icon: "phone" as const },
  { title: "Apply", text: "Submit your application and supporting documents, with help from our admissions team.", icon: "file" as const },
  { title: "Placement check", text: "Complete a short English and academic diagnostic so we can support you from the start.", icon: "cap" as const },
  { title: "Confirm & enrol", text: "Receive your offer, pay your registration and pre-induction instalments, and confirm your place.", icon: "card" as const },
  { title: "Start Year 1", text: "Join induction week, meet your personal tutor and begin your Bangladesh–UK journey.", icon: "star" as const },
];

export const events = [
  { type: "Seminar", title: "Parent information evenings", image: "/images/event-parents.jpg", text: "Everything families need to know about affordable UK degree pathways." },
  { type: "Workshop", title: "Free technology workshops", image: "/images/event-workshop.jpg", text: "Hands-on sessions in AI, cyber security, coding and digital marketing." },
  { type: "Webinar", title: "UK progression webinars", image: "/images/event-webinar.jpg", text: "Hear about top-up progression from university and academic representatives." },
  { type: "Visit", title: "School & college visits", image: "/images/event-visits.jpg", text: "We visit colleges across Dhaka, Chattogram, Sylhet and Khulna." },
];

export const faqs = [
  {
    q: "What is a 2+1 pathway?",
    a: 'You complete the first two years of study at DITI in Dhaka, then a final "top-up" year with a UK university. When you complete the top-up, you receive a UK university degree award, subject to partner university approval.',
  },
  {
    q: "Do I have to go to the UK for my final year?",
    a: "No. Route A takes you to the UK for your final year. Route B lets you complete the top-up in Bangladesh, where a UK university approves local delivery, which keeps your total cost lower.",
  },
  {
    q: "How much does the full route cost?",
    a: "Tuition is £3,000 per year for Year 1 and Year 2 at DITI, plus £4,950 for the final-year UK top-up: £10,950 in total tuition. UK living costs, if you choose Route A, are separate.",
  },
  {
    q: "Can I pay in instalments?",
    a: "Yes. The annual £3,000 fee is paid in four stages: £500 at application, £1,000 before induction, £750 in month 3–4 and £750 in month 6–7.",
  },
  {
    q: "Which UK universities do you work with?",
    a: "We are building progression and top-up partnerships with UK universities and awarding bodies. Confirmed partners will be published here as soon as agreements are in place. Our Route C flexible pathway offers recognised Level 3–5 progression in the meantime.",
  },
  {
    q: "What if my English needs improvement?",
    a: "Every student takes a diagnostic test. If you need it, we provide academic English support and progression readiness checks so you're fully prepared for degree-level study.",
  },
  {
    q: "Can international students study at DITI?",
    a: "Yes. We welcome students from Nepal, Sri Lanka, Nigeria, Pakistan, Palestine and other countries who want to study in Dhaka before UK progression.",
  },
];

export const qualifications = ["HSC", "A-Level", "Diploma", "English-medium / English-version", "Working professional", "Other"];

/**
 * Programme Finder: each interest scores programmes (by title).
 * Higher total score = better match. Edit weights freely.
 */
export const interests: { id: string; label: string; image: string; scores: Record<string, number> }[] = [
  {
    id: "build",
    label: "Building apps & software",
    image: "/images/like-build.jpg",
    scores: { "Software Engineering": 3, "Computing & Information Technology": 2, "Games & Interactive Technology": 1 },
  },
  {
    id: "protect",
    label: "Protecting systems & data",
    image: "/images/like-protect.jpg",
    scores: { "Cyber Security": 3, "Computing & Information Technology": 1, "Business Information Systems": 1 },
  },
  {
    id: "data",
    label: "Data, AI & machine learning",
    image: "/images/like-data.jpg",
    scores: { "Artificial Intelligence & Data Science": 3, "Business Information Systems": 1, "Computing & Information Technology": 1 },
  },
  {
    id: "create",
    label: "Games & creative tech",
    image: "/images/like-create.jpg",
    scores: { "Games & Interactive Technology": 3, "Software Engineering": 1, "Digital Marketing & Business Technology": 1 },
  },
  {
    id: "business",
    label: "Business, marketing & growth",
    image: "/images/like-growth.jpg",
    scores: { "Digital Marketing & Business Technology": 3, "Business Information Systems": 2 },
  },
  {
    id: "foundation",
    label: "I need a foundation year first",
    image: "/images/like-foundation.jpg",
    scores: { "Foundation in Technology & Innovation": 3 },
  },
];
