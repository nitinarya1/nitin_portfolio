// All portfolio content lives here, so updating the site means editing this file only.

export const profile = {
  name: "Nitin Arya",
  location: "Bengaluru, India",
  email: "aryar0779@gmail.com",
  phone: "+91-8917813996",
  roles: [
    "Full-Stack Developer",
    "Automation Engineer",
    "RPA & ML Builder",
    "Next.js + Python Dev",
  ],
  tagline:
    "I turn slow, manual operations into software that runs itself — insurer-portal robots, ML CAPTCHA solvers and full-stack products used every day.",
  links: {
    github: "https://github.com/nitinarya1",
    linkedin: "https://www.linkedin.com/in/nitinaryamnnit/",
    leetcode: "https://leetcode.com/u/nitinarya123/",
    resume: "/resume.pdf",
  },
};

export const stats = [
  { value: 12, suffix: "", label: "insurer portal robots built" },
  { value: 84, suffix: "%", label: "first-try CAPTCHA accuracy" },
  { value: 2100, suffix: "+", label: "automated test assertions" },
  { value: 200, suffix: "+", label: "production commits in 6 weeks" },
  { value: 1760, suffix: "", label: "LeetCode contest rating" },
];

// Lines the hero terminal "types out" — a stylised view of a robot run.
export const terminalLines = [
  { t: "$ robot run --portal insurer-07 --slot morning", c: "cmd" },
  { t: "→ sign-in … OTP read from mail ✓", c: "dim" },
  { t: "→ captcha  … CNN+BiLSTM+CTC  ✓ (2 models agree)", c: "dim" },
  { t: "→ download member list, CD statement, EB manual", c: "dim" },
  { t: "→ reconcile CD vs policy copy … Δ ₹0.00 ✓", c: "ok" },
  { t: "→ file 4 documents to onboarding card ✓", c: "ok" },
  { t: "done in 42s · next run in 15m", c: "accent" },
];

export type Highlight = {
  id: string;
  label: string;
  title: string;
  points: string[];
  stack: string[];
  metric: { value: string; label: string };
};

export const experience = {
  company: "Pazcare",
  companyNote: "InsurTech · employee benefits",
  role: "Onboarding Intern",
  period: "Aug 2026 — Present",
  location: "Bengaluru, India",
  summary:
    "Automating client onboarding end to end — from logging in to insurer portals to validating member data and activating benefits for HR teams.",
  highlights: [
    {
      id: "robots",
      label: "Insurer robots",
      title: "12 document robots across insurer & TPA portals",
      points: [
        "Robots log in with OTP and CAPTCHA, download member lists, CD statements, raters, EB manuals and UHID dumps, and file them to onboarding cards via API.",
        "Shared robot framework with staged rollout: list-only → dry run → live filing → TPA emails.",
        "Automatic CD-statement reconciliation against the policy copy (within ₹10 / 0.01%) before anything is filed.",
        "10 robots run live on 15-minute cron schedules with one sign-in per slot.",
      ],
      stack: ["Python", "Playwright", "Gmail API", "pdfminer", "openpyxl", "AWS Lambda", "Linux cron"],
      metric: { value: "10 live", label: "robots on cron" },
    },
    {
      id: "captcha",
      label: "CAPTCHA ML",
      title: "A CAPTCHA reader trained from scratch",
      points: [
        "Trained a CNN + BiLSTM + CTC model in PyTorch on synthetic and hand-labelled real images.",
        "Exported to ONNX and served with onnxruntime inside the robots.",
        "84% first-try accuracy on held-out real CAPTCHAs; a two-model agreement check was 39/39 correct.",
        "Turned logins that needed a human into fully unattended runs.",
      ],
      stack: ["PyTorch", "ONNX Runtime", "OpenCV", "OCR"],
      metric: { value: "84%", label: "first-try accuracy" },
    },
    {
      id: "bundle",
      label: "Wellness Bundle",
      title: "Wellness Bundle platform, built end to end",
      points: [
        "42 backend API actions and 7 DynamoDB / GraphQL models.",
        "Hourly Zoho CRM deal sync, seat pools, allocations and top-ups.",
        "One-click health check-up, dental and vision activation for HR teams.",
        "Revenue analytics: net revenue, monthly snapshots, per-company P&L and Excel reports with charts.",
      ],
      stack: ["React", "TypeScript", "Ant Design", "Recharts", "AppSync GraphQL", "DynamoDB", "Zoho CRM"],
      metric: { value: "42", label: "API actions shipped" },
    },
    {
      id: "validator",
      label: "Member validator",
      title: "Member data validator that blocks bad uploads",
      points: [
        "Checks employee census files in the browser before upload: editable issue grid, bulk edit, column mapping and CSV export.",
        "Front-end rules mirror the Python backend gate and share the same test cases, so both sides always agree.",
        "Upload stays blocked until the file is clean — fewer endorsement reworks downstream.",
      ],
      stack: ["TypeScript", "React", "Python"],
      metric: { value: "1 rulebook", label: "front end = back end" },
    },
    {
      id: "quality",
      label: "Quality",
      title: "Shipped like production software",
      points: [
        "2,100+ automated assertions across 15 robot test suites.",
        "Every change goes through QA and production with Bitbucket Pipelines and SonarQube.",
        "200+ production commits in six weeks, built with AI-assisted development (Claude Code).",
      ],
      stack: ["Bitbucket Pipelines", "SonarQube", "pytest-style checks", "Claude Code"],
      metric: { value: "2,100+", label: "test assertions" },
    },
  ] as Highlight[],
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  points?: string[];
  tags: string[];
  category: "Full-Stack" | "Automation & ML" | "Frontend";
  period?: string;
  featured?: boolean;
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    name: "Binary Vidya",
    tagline: "EdTech & sales CRM platform",
    description:
      "A production learning platform with courses, payments, live classes and a built-in sales CRM.",
    points: [
      "50+ API routes · Razorpay checkout with coupons · QR-verifiable certificates",
      "Google OAuth, JWT, OTP reset and role-based access for admin, sales and CSM teams",
      "Real-time live classes with Socket.IO · CI/CD with GitHub Actions to Oracle Cloud behind Cloudflare",
    ],
    tags: ["Next.js", "TypeScript", "Express", "MongoDB", "Socket.IO", "Razorpay"],
    category: "Full-Stack",
    period: "Sep 2026 — Present",
    featured: true,
    live: "https://binaryvidya.com",
    code: "https://github.com/nitinarya1/binary-vidya",
  },
  {
    name: "Resource Generation Portal",
    tagline: "Official portal · Dean RGIA, MNNIT Allahabad",
    description:
      "The official website of the institute's Resource Generation office, with an admin CMS for its content.",
    points: [
      "Admin CMS for 10 modules: MoUs, publications, announcements, team, souvenirs and more",
      "Express + MongoDB API secured with JWT, Helmet, rate limiting and XSS sanitisation",
      "CSV export, audit logs and SEO (sitemap, robots, manifest)",
    ],
    tags: ["Next.js", "Node.js", "Express", "MongoDB", "Tailwind"],
    category: "Full-Stack",
    period: "Mar — Apr 2026",
    featured: true,
    live: "https://dean-rgia-mnnit.vercel.app",
    code: "https://github.com/nitinarya1/dean-rgia-mnnit",
  },
  {
    name: "BharatYatri Stay",
    tagline: "Hotel aggregator for tier-2/3 cities",
    description:
      "Mobile-first stays aggregator with multi-language support, Razorpay payments and low-commission vendor onboarding.",
    tags: ["Next.js", "Node.js", "MongoDB", "i18n"],
    category: "Full-Stack",
    live: "https://bharatyatri-stay.vercel.app",
    code: "https://github.com/nitinarya1/bharatyatri-stay",
  },
  {
    name: "SplitMint",
    tagline: "Group expense splitter",
    description:
      "Shared expense rooms that work out who owes whom; type expenses in plain text and it parses amount and people.",
    tags: ["Next.js", "Node.js", "JWT", "Prisma"],
    category: "Full-Stack",
    code: "https://github.com/nitinarya1/splitmint-backend",
  },
  {
    name: "Spam Message Classifier",
    tagline: "NLP text classification",
    description:
      "SMS spam detection with feature engineering, bag-of-words and TF-IDF vectorisation.",
    tags: ["Python", "scikit-learn", "NLP", "Jupyter"],
    category: "Automation & ML",
    code: "https://github.com/nitinarya1/Spam-Messages-Classification-nitin-arya",
  },
  {
    name: "Green Club MNNIT",
    tagline: "Campus sustainability platform",
    description:
      "Official club site where members report campus issues and admins track and resolve them.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    category: "Full-Stack",
    code: "https://github.com/nitinarya1/GreenClub_MNNIT",
  },
  {
    name: "RailOne",
    tagline: "Rail travel web app",
    description: "A TypeScript web app for rail travel, deployed on Vercel.",
    tags: ["TypeScript", "Next.js"],
    category: "Frontend",
    live: "https://railone.vercel.app",
    code: "https://github.com/nitinarya1/railone",
  },
  {
    name: "CSS Magic",
    tagline: "Animated UI experiments",
    description: "A collection of CSS and JavaScript animation experiments and UI effects.",
    tags: ["JavaScript", "CSS"],
    category: "Frontend",
    live: "https://css-magic-seven.vercel.app",
    code: "https://github.com/nitinarya1/CSS_magic",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "Java", "SQL"] },
  { group: "Web", items: ["React", "Next.js", "Node.js", "Express", "GraphQL", "REST", "Tailwind", "Socket.IO"] },
  { group: "Automation & ML", items: ["RPA", "Playwright", "Web scraping", "PyTorch", "OpenCV", "ONNX", "OCR"] },
  { group: "Cloud & Data", items: ["AWS Lambda", "AppSync", "DynamoDB", "S3", "MongoDB", "MySQL", "Pandas"] },
  { group: "DevOps & Tools", items: ["Git", "GitHub Actions", "Bitbucket Pipelines", "SonarQube", "Linux cron", "Zoho CRM", "Claude Code"] },
];

export const education = [
  {
    school: "NIT Allahabad (MNNIT)",
    degree: "B.Tech, Computer Science & Engineering",
    period: "Graduated May 2026",
  },
  {
    school: "Dr. Ram Manohar Lohia Inter College, Jhansi",
    degree: "Class XII — UP Board",
    period: "2021",
  },
];

export const achievements = [
  { title: "Top 3 Finalist — Hack36", detail: "National-level hackathon organised by MNNIT Allahabad." },
  { title: "LeetCode 1760", detail: "Max contest rating." },
  { title: "Head Coordinator, Green Club MNNIT", detail: "Dec 2022 — May 2026 · led 20+ members, built the club's issue-reporting site." },
  { title: "PR Lead, Culrav-Avishkar", detail: "Sep 2022 — Dec 2025 · sponsor outreach and publicity for a 10,000+ attendee fest." },
  { title: "DSA in C++", detail: "Udemy certification." },
];
