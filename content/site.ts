// All personal content for the site lives here. Edit text in this file;
// the components read from it.

export const site = {
  name: "Sandip Sarode",
  fullName: "Sandip S. Sarode",
  role: "Analyst – UI/UX Developer",
  company: "Speed IT Innovations",
  location: "Pune, India",
  email: "sandipsarodee@gmail.com",
  // Shown in the footer's contact column (with a tel: link) once filled in.
  phone: "",
  linkedin: "https://www.linkedin.com/in/sandipss/",
  github: "https://github.com/sandipsarode",
  cv: "/Sandip_Sarode_CV.pdf",
  photo: "/sandip.webp",
  // Small round avatar in the home menu: a square crop of the photo, centred on the face.
  avatar: "/me/avatar.webp",
  // Hero illustration (transparent PNG) and its grayscale depth map, same size;
  // white = nearest. See the hero section in app/page.tsx.
  portrait: "/me/portrait.png",
  portraitDepth: "/me/portrait-depth.png",
  current: "Analyst – UI/UX Developer at Speed IT Innovations, Pune",
  // Shown under the résumé card in the home panel.
  availability: "Full-time · Pune or remote",
  cvPages: 2,
  description:
    "Business analyst with UI/UX design skills in Pune. I turn how clients describe a process into BRDs, business rules, user stories and tested screens, from on-site workshops to go-live.",
};

// Footer on every page. photo is shown blurred behind the footer (empty keeps
// the navy background). footer-bg.webp extends Sandip's design-tools banner
// to the footer's shape, with more cards and tool logos around it.
export const footer = {
  photo: "/me/footer-bg.webp",
  columns: [
    {
      title: "Site",
      links: [
        { label: "Work", href: "/work" },
        { label: "About", href: "/about" },
        { label: "Process", href: "/#process" },
        { label: "Download CV", href: site.cv, download: true },
      ],
    },
    {
      title: "Work",
      links: [
        { label: "MEDA Grievance Portal", href: "/work/meda-grievance-portal" },
        { label: "Intelligent FAT", href: "/work/siemens-intelligent-fat" },
        { label: "All case studies", href: "/work" },
      ],
    },
  ] as { title: string; links: { label: string; href: string; download?: boolean }[] }[],
  contact: { title: "Contact", note: "Mon–Sat · 10am – 7pm IST" },
  bottom: "© 2026 Sandip Sarode. Requirements, design and build.",
};

// Home, section 2: the statement under the hero. The headline's last line is
// shown in grey. Chips are tools with the projects they were used on (from the
// CV's tool lines); the count is the number of projects, and hovering a chip
// fans out screens from those projects.
export const intro = {
  lines: ["Every product starts as a conversation", "with the people who'll use it."],
  greyLine: "I make sure nothing gets lost.",
  // Screens dropped along the pointer trail over the headline.
  trail: [
    "/work/meda/home-desktop.png",
    "/work/siemens/factory-dashboard.png",
    "/work/meda/style-guide.png",
    "/work/siemens/panel-testing.png",
    "/work/meda/mobile-home.png",
    "/work/siemens/lifecycle-flow.png",
    "/work/meda/case-queue.png",
    "/work/siemens/scan-qr.png",
    "/work/meda/reports.png",
    "/work/siemens/dashboard-light.png",
  ],
  columns: [
    {
      title: "What I do",
      text: "Requirements to release, end to end: workshops and BRDs, user flows and Figma screens, then the frontend, tested to go-live.",
    },
    {
      title: "Who it's for",
      text: "Government and enterprise teams with complex processes: many roles, rules, approvals and deadlines.",
    },
    {
      title: "What you get",
      text: "Requirements everyone signs off, screens people understand on first use, and a product tested by role before launch.",
    },
  ],
};

export type ToolIcon = "figma" | "nextjs" | "mendix" | "jira" | "excel" | "postgresql" | "aws";

export const tools: { name: string; icon: ToolIcon; projects: string[]; screens: string[] }[] = [
  {
    name: "Figma",
    icon: "figma",
    projects: ["MEDA", "Siemens Energy", "Manufacturing ERP", "Growlink Media"],
    screens: ["/work/meda/style-guide.png", "/work/siemens/lifecycle-flow.png", "/work/meda/flow.png"],
  },
  {
    name: "Next.js",
    icon: "nextjs",
    projects: ["MEDA", "Manufacturing ERP"],
    screens: ["/work/meda/home-desktop.png", "/work/meda/track.png", "/work/meda/case-queue.png"],
  },
  {
    name: "Mendix",
    icon: "mendix",
    projects: ["Siemens Energy"],
    screens: ["/work/siemens/panel-testing.png", "/work/siemens/factory-dashboard.png", "/work/siemens/scan-qr.png"],
  },
  {
    name: "Jira",
    icon: "jira",
    projects: ["MEDA"],
    screens: ["/work/meda/case-detail.png", "/work/meda/case-queue.png", "/work/meda/lodge.png"],
  },
  {
    name: "Excel",
    icon: "excel",
    projects: ["Siemens Energy"],
    screens: ["/work/siemens/dashboard-light.png", "/work/siemens/defects.png", "/work/siemens/login.png"],
  },
  {
    name: "PostgreSQL",
    icon: "postgresql",
    projects: ["MEDA"],
    screens: ["/work/meda/reports.png", "/work/meda/track.png", "/work/meda/home-desktop.png"],
  },
  {
    name: "AWS",
    icon: "aws",
    projects: ["MEDA"],
    screens: ["/work/meda/mobile-home.png", "/work/meda/mobile-track.png", "/work/meda/cover.png"],
  },
];

export const hero = {
  // Panel intro, shown before the headline. Words between * * are highlighted.
  greeting: "Hi, I'm *Sandip*.",
  eyebrow: "Analyst – UI/UX · Pune, India",
  // The words between * * are shown in the accent colour.
  headline: "I turn messy requirements into clear flows and *usable screens*.",
  intro:
    "I run the workshops, write the BRD and user stories, design the flows in Figma, and see them through UAT to go-live. Business analysis and UX design, in one role.",
};

export const stats = [
  { value: "3+ yrs", label: "Across software, UI/UX and analyst roles" },
  { value: "2", label: "Live enterprise platforms" },
  { value: "~39", label: "Screens shipped for a state portal" },
  { value: "100+", label: "Jira tickets written and tracked" },
  { value: "162", label: "UAT test cases, by role" },
];

export const clients = [
  "Govt. of Maharashtra · MEDA",
  "Siemens Energy",
];

// Home, section 4: what I do, as big rows. Hovering a row shows its screens in
// the sticky preview; each row opens the case study that shows it best.
const MEDA = "/work/meda-grievance-portal";
const SIEMENS = "/work/siemens-intelligent-fat";

export type Service = {
  name: string;
  text: string;
  href: string;
  project: string;
  tint: string; // preview panel background
  main: { src: string; alt: string }; // long page shown in the browser frame
  phone?: { src: string; alt: string };
};

export const services: { heading: string; note: string; items: Service[] } = {
  heading: "Requirements to release",
  note: "One person from the first workshop to go-live: requirements, flows, design, build and testing.",
  items: [
    {
      name: "Requirements",
      text: "Workshops, on-site observation and a BRD everyone signs off, with the business rules and edge cases written down.",
      href: MEDA,
      project: "MEDA",
      tint: "#cfe6e1",
      main: { src: "/work/meda/flow.png", alt: "How a grievance moves: the business rules MEDA confirmed" },
    },
    {
      name: "User flows",
      text: "Journeys, roles and information architecture, mapped before a single screen is drawn.",
      href: SIEMENS,
      project: "Siemens Energy",
      tint: "#f5dcc6",
      main: { src: "/work/siemens/lifecycle-flow.png", alt: "Panel lifecycle flow across ten milestones" },
    },
    {
      name: "UI/UX design",
      text: "Wireframes to high-fidelity Figma and clickable prototypes, on the client's own design system.",
      href: MEDA,
      project: "MEDA",
      tint: "#f2e3b6",
      main: { src: "/work/meda/style-guide.png", alt: "MEDA portal style guide in Figma" },
      phone: { src: "/work/meda/mobile-track.png", alt: "Track a grievance on a phone" },
    },
    {
      name: "Frontend",
      text: "The screens I design, built in Next.js or Mendix: responsive, accessible and fast.",
      href: MEDA,
      project: "MEDA",
      tint: "#c9d7dd",
      main: { src: "/work/meda/home-desktop.png", alt: "MEDA portal home page" },
      phone: { src: "/work/meda/mobile-home.png", alt: "MEDA portal home on a phone" },
    },
    {
      name: "UAT & go-live",
      text: "Test cases by role, sprint demos and change requests, until it works for real users.",
      href: SIEMENS,
      project: "Siemens Energy",
      tint: "#f1d0c5",
      main: { src: "/work/siemens/panel-testing.png", alt: "Panel testing checklist in Intelligent FAT" },
    },
  ],
};

// Home, section 5: how a project runs, as a 2×2 grid. The corner label is
// what the client gets from each step. "screen" cards show a project screen
// in a frame on the card's own background; "photo" cards fill the card with
// an image (for real photos later: set look to "photo" and swap image.src).
export type ProcessStep = {
  step: string;
  title: string;
  gets: string;
  text: string;
  look: "screen" | "photo" | "ink" | "white";
  image?: { src: string; alt: string };
  bg?: string; // CSS background for "screen" cards
};

export const process: { heading: string; note: string; steps: ProcessStep[] } = {
  heading: "Four steps, workshop to go-live",
  note: "How MEDA went from six on-site workshops to a statewide launch. Bigger platforms run the same loop, one module at a time.",
  steps: [
    {
      step: "01",
      title: "Discover",
      gets: "Visit reports",
      text: "On-site workshops and observation: how officers, engineers and citizens actually work, written up after every visit.",
      look: "screen",
      image: { src: "/work/siemens/factory-floor.png", alt: "Factory floor screen from Intelligent FAT" },
      bg: "radial-gradient(90% 80% at 85% 10%, rgba(0,204,204,0.22), transparent 60%), linear-gradient(160deg, #04133a, #000018)",
    },
    {
      step: "02",
      title: "Define",
      gets: "BRD · RACI · stories",
      text: "The BRD with tracked change requests, a RACI across roles, and user stories with acceptance criteria.",
      look: "ink",
    },
    {
      step: "03",
      title: "Design",
      gets: "Flows · Figma · prototype",
      text: "User flows, wireframes, then high-fidelity Figma and a clickable prototype on the client's design system.",
      look: "white",
    },
    {
      step: "04",
      title: "Deliver",
      gets: "Sprints · UAT · go-live",
      text: "Jira sprints with demo-and-feedback loops, UAT test cases by role, and go-live. I stay until it works.",
      look: "screen",
      image: { src: "/work/meda/case-queue.png", alt: "Division officer's case queue in the live MEDA portal" },
      bg: "radial-gradient(90% 80% at 85% 10%, rgba(56,182,255,0.3), transparent 60%), linear-gradient(160deg, #0b4a86, #0b2440)",
    },
  ],
};

export const skills = [
  {
    group: "Business analysis",
    items: [
      "Requirement elicitation (workshops, on-site observation)",
      "BRD and “system shall” requirements",
      "User stories + acceptance criteria",
      "Business rules and edge cases",
      "Gap and impact analysis",
      "RACI and role/access matrix",
      "Requirement traceability",
      "Change requests",
      "Non-functional requirements",
      "UAT and sign-off",
    ],
  },
  {
    group: "UI/UX design",
    items: [
      "User journeys and flows",
      "Information architecture",
      "Wireframes → hi-fi → clickable prototypes (Figma)",
      "Dashboards and data-heavy screens",
      "Design systems and tokens",
      "Accessibility (WCAG) checks",
      "Developer handoff",
    ],
  },
  {
    group: "Agile & tools",
    items: ["SDLC", "Agile sprints", "Jira", "Excel", "Figma", "Gantt / RAID", "Status reporting"],
  },
  {
    group: "Technical",
    items: ["React", "Next.js", "TypeScript", "Mendix", "PostgreSQL", "AWS", "Git"],
  },
];

export const experience = [
  {
    role: "Analyst – UI/UX Developer",
    company: "Speed IT Innovations, Pune",
    period: "Aug 2025 – Present",
    short: "Requirements, BRDs and Figma for government and enterprise clients, then the frontend, through UAT to go-live.",
    points: [
      "Own requirements end to end for government and enterprise clients: workshops, BRD, business rules, user stories with acceptance criteria, traceability, UAT and go-live support.",
      "Design what I specify: user flows, information architecture, wireframes and clickable Figma prototypes on each client's design system, then hand off to development or build the frontend.",
      "Run Jira sprints, manage change requests and risks (Gantt, RAID) and report status to management; onboard interns and sit on the interview panel for UI/UX analyst hiring.",
      "Projects: MEDA Grievance Redressal Portal (live), Siemens Energy Intelligent FAT (live), Manufacturing ERP (Purchase, Sales and Asset Management, in progress).",
    ],
  },
  {
    role: "UI/UX Developer",
    company: "Growlink Media, Pune",
    period: "Jan 2024 – Jul 2025",
    short: "Wireframes, flows and Figma screens for client websites, built as responsive pages and React components.",
    points: [
      "Designed wireframes, user flows and high-fidelity Figma screens for client websites and landing pages.",
      "Built responsive, cross-browser pages (HTML, CSS, JS) and reusable React components from approved designs.",
      "Improved layout, usability and visual consistency of client projects with the marketing team, and built landing pages for clients' ad campaigns.",
    ],
  },
  {
    role: "Software Developer",
    company: "Info Origin Technologies, Pune",
    period: "Aug 2023 – Nov 2023",
    short: "Software development in Pune, where it started.",
    points: [],
  },
];

export const education = {
  degree: "BCA (Information Technology)",
  school: "Nagpur University",
  period: "2020 – 2023",
  cgpa: "7.6",
  languages: ["English", "Hindi", "Marathi"],
  certifications: [
    "UI/UX Design with Figma (Udemy)",
    "Mendix Rapid Developer",
    "MERN Full Stack",
    "Frontend Web Developer",
  ],
};

// Home: the résumé section (rows come from experience, education and tools).
export const resume = {
  heading: "My résumé",
  note: "The short version: experience, education and tools, on two pages.",
  statement: "Analyst and UI/UX developer, turning requirements into screens people use, end to end.",
  labels: ["Now", "Before", "Earlier"],
};

// Home: the contact section before the footer. The accent words are shown in
// saffron. image is Sandip's front-facing portrait on the hero's navy-teal;
// imageBg is the colour at its edges, so the card around it has no seam.
export const contact = {
  headline: "Your next project starts with",
  accent: "one short email.",
  button: "Write to me",
  availability: "Open to full-time roles · Pune or remote",
  image: "/me/contact-teal.webp",
  imageAlt: "Illustrated portrait of Sandip Sarode, smiling",
  imageBg: "#1a3f4f",
};
