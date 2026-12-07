// Case studies. Each one is a list of sections; each section is a list of blocks.
// Images live in /public/work/<project>/. A missing image shows a placeholder
// that names the Figma frame to export, so the site never breaks.

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string; frame: string; tall?: boolean }
  | { type: "imageRow"; images: { src: string; alt: string; caption?: string; frame: string; mobile?: boolean }[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "cards"; items: { title: string; text: string }[] }
  | { type: "flow"; lanes: { title: string; steps: { title: string; text: string }[] }[] }
  | { type: "timers"; items: { when: string; what: string }[] }
  | { type: "decisions"; items: { title: string; problem: string; decision: string; why: string }[] }
  | { type: "story"; title: string; story: string; criteria: string[]; links: string }
  | { type: "tree"; items: { area: string; who: string; screens: string[] }[] }
  | { type: "note"; text: string }
  | { type: "figma"; url: string; title: string }
  | { type: "pharmaMock" };

export type Section = { id: string; eyebrow: string; title: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  number: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  tags: string[];
  scope: string;
  cover: { src: string; alt: string; frame: string };
  facts: { label: string; value: string; href?: string }[];
  highlights: { value: string; label: string }[];
  sections: Section[];
};

const MEDA_FIGMA =
  "https://www.figma.com/design/rYNiDH8mIoptDuwbJtaThj/MEDA-IGMP-%E2%80%93-Key-Screens?node-id=0-1";
const SIEMENS_FIGMA =
  "https://www.figma.com/design/1noEC2PKYXoLELXEH37xCl/Siemens-Intelligent-FAT-%E2%80%93-Key-Screens?node-id=0-1";

export const caseStudies: CaseStudy[] = [
  {
    slug: "meda-grievance-portal",
    number: "01",
    title: "MEDA Grievance Redressal Portal",
    client: "Maharashtra Energy Development Agency · Govt. of Maharashtra",
    category: "Business analysis + UX case study",
    summary:
      "A statewide portal where citizens lodge complaints about MEDA schemes in Marathi or English, and every case is routed, tracked against a time limit and escalated if late. I took it from on-site workshops and the BRD to Figma, build, UAT and go-live.",
    tags: ["Requirements", "Information architecture", "Workflow design", "Accessibility"],
    scope: "9 roles · ~39 screens",
    cover: { src: "/work/meda/cover.png", alt: "MEDA Integrated Grievance Management Portal cover", frame: "00 Cover" },
    facts: [
      { label: "Client", value: "Maharashtra Energy Development Agency (MEDA)" },
      { label: "Delivered by", value: "Speed IT Innovations" },
      { label: "My role", value: "Analyst – UI/UX Developer: requirements, UX design, frontend, UAT" },
      { label: "Stack", value: "Next.js · PostgreSQL · AWS Lightsail (Mumbai)" },
      { label: "Languages", value: "मराठी · English" },
      { label: "Live at", value: "grievance.mahaurja.com", href: "https://grievance.mahaurja.com" },
    ],
    highlights: [
      { value: "6", label: "On-site workshops" },
      { value: "37", label: "Tracked change requests" },
      { value: "9", label: "User roles" },
      { value: "~39", label: "Screens" },
      { value: "100+", label: "Jira tickets" },
      { value: "162", label: "UAT test cases" },
    ],
    sections: [
      {
        id: "problem",
        eyebrow: "The problem",
        title: "One window for every complaint, with an owner and a deadline",
        blocks: [
          {
            type: "p",
            text: "MEDA runs energy schemes such as PM-KUSUM solar pumps across Maharashtra. Citizens needed one place to lodge a complaint in Marathi or English, get a registration number, and follow it to closure. MEDA needed every complaint to reach the right office, carry a time limit from the day it arrives, and escalate automatically if nobody acts.",
          },
          {
            type: "p",
            text: "The hard part was not the screens. It was the rules: who owns a case, who can close it, what happens when it is late, and what a citizen can do if they are not satisfied. Those rules had to be agreed with MEDA before anything was designed.",
          },
        ],
      },
      {
        id: "users",
        eyebrow: "Users and roles",
        title: "Nine roles, each with its own queue",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "Citizen", text: "Lodges a grievance with mobile OTP, tracks it, rates the resolution, reopens or appeals." },
              { title: "Helpdesk", text: "Registers grievances for people who call or walk in to an office." },
              { title: "DGM (Division)", text: "Owns cases for the division: takes them up, verifies replies and resolves." },
              { title: "District Officer", text: "Works a case the DGM sends, then reports the resolution back." },
              { title: "Nodal Officer", text: "Owns cases for schemes handled at Head Office." },
              { title: "HOD", text: "Decides appeals and receives escalations at day 6." },
              { title: "DG", text: "Receives weekly reports on how grievances are being handled." },
              { title: "Senior Management", text: "Reads dashboards and taluka/village reports." },
              { title: "Admin", text: "Routes “Other” cases to the right department and manages users and master data." },
            ],
          },
        ],
      },
      {
        id: "research",
        eyebrow: "Research",
        title: "Six visits to MEDA, a report after each",
        blocks: [
          {
            type: "p",
            text: "I worked from MEDA's FRD, then ran six on-site sessions with officers between October and December 2026. In each one I walked through the flows with the people who would use them, noted where the FRD and the real process disagreed, and sent a visit report with decisions and open questions.",
          },
          {
            type: "list",
            items: [
              "Mapped the full complaint lifecycle with a RACI across all nine roles.",
              "Found gaps the FRD did not cover: complaints about no listed scheme, and who has the authority to close a case.",
              "Got the final rules confirmed by MEDA in writing on 1 December 2026, so design and build worked from one agreed version.",
            ],
          },
        ],
      },
      {
        id: "requirements",
        eyebrow: "Requirements",
        title: "From FRD to BRD v3.0, with every change tracked",
        blocks: [
          {
            type: "p",
            text: "I wrote the BRD (now v3.0) and logged every change MEDA asked for as a numbered change request, CR-01 to CR-37, so scope changes were visible and agreed rather than quietly absorbed. Each requirement has an ID, and every Jira story links back to it and to its Figma screen.",
          },
          {
            type: "story",
            title: "Sample user story, in the format used on the backlog",
            story:
              "As a DGM, I want a case that nobody has acted on to alert and then escalate automatically, so that no grievance stays stuck with one officer.",
            criteria: [
              "Days are working days, counted on MEDA's holiday calendar.",
              "Day 2 without action: an e-mail alert goes to the officer holding the case.",
              "Day 4: the case escalates to that officer's manager.",
              "Day 6: the case escalates to the Head of Department.",
              "Each alert and escalation appears on the case timeline with its date.",
            ],
            links: "Linked to: BRD requirement ID · Figma: Case detail, Case queue",
          },
        ],
      },
      {
        id: "ia",
        eyebrow: "Information architecture",
        title: "Public, citizen, staff and admin areas",
        blocks: [
          {
            type: "p",
            text: "I split the portal by who is using it, not by feature. The public area works without login, so anyone can track a case with its registration number. Staff land straight on their own queue, because a queue is what an officer opens the portal for.",
          },
          {
            type: "tree",
            items: [
              { area: "Public", who: "Anyone", screens: ["Home", "Lodge a grievance", "Track without login", "Helpdesk and contacts", "Citizen's charter"] },
              { area: "Citizen", who: "Signed in with mobile OTP", screens: ["My grievances", "Grievance timeline", "Rate, reopen, appeal"] },
              { area: "Staff", who: "Helpdesk to DG", screens: ["Case queue (one per role)", "Case detail and actions", "Reports and dashboards"] },
              { area: "Admin", who: "System Administrator", screens: ["Cases to route", "Users and roles", "Schemes, departments and masters"] },
            ],
          },
        ],
      },
      {
        id: "flow",
        eyebrow: "Workflow",
        title: "How a grievance moves",
        blocks: [
          {
            type: "flow",
            lanes: [
              {
                title: "1 · Lodging",
                steps: [
                  { title: "Citizen lodges", text: "Online with mobile OTP, or through the helpdesk." },
                  { title: "Registered", text: "Registration number issued; SMS to the citizen." },
                  { title: "Routed by scheme", text: "To the Division Office (DGM) or the Head Office Nodal Officer." },
                  { title: "“Other” scheme", text: "Goes to the System Administrator, who sends it to the right department." },
                ],
              },
              {
                title: "2 · Handling",
                steps: [
                  { title: "DGM / Nodal Officer", text: "Takes the case up, or asks the citizen for information." },
                  { title: "District Officer", text: "Optional: the DGM sends the case to a District Office." },
                  { title: "Reports back", text: "The District Officer reports the resolution to the DGM." },
                  { title: "DGM verifies", text: "Approves the reply, or sends it back." },
                ],
              },
              {
                title: "3 · Closing",
                steps: [
                  { title: "Resolved = closed", text: "The DGM resolves and the case closes in one step; SMS to the citizen." },
                  { title: "Citizen rates", text: "A star rating as feedback, once." },
                  { title: "Reopen", text: "Once only, within 7 days; it goes back to the Division Office." },
                  { title: "Appeal to HOD", text: "Decided within 7 days. A late appeal shows as overdue." },
                ],
              },
            ],
          },
          {
            type: "timers",
            items: [
              { when: "Day 2", what: "E-mail alert to the officer holding the case" },
              { when: "Day 4", what: "Escalates to the officer's manager" },
              { when: "Day 6", what: "Escalates to the Head of Department" },
            ],
          },
          { type: "image", src: "/work/meda/flow.png", alt: "Grievance flow diagram from the Figma file", frame: "00 Grievance flow", caption: "The same flow in the Figma file, as confirmed with MEDA." },
        ],
      },
      {
        id: "decisions",
        eyebrow: "Key decisions",
        title: "Decisions I made, and how I defended them",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Give “Other” complaints an owner",
                problem: "A complaint about a scheme that is not on the list had nowhere to go, so it would sit unassigned.",
                decision: "Route it to a “Cases to route” queue for the System Administrator, who sends it to the right department.",
                why: "Every case has an owner from the day it arrives, and nothing is lost because a citizen picked the wrong option.",
              },
              {
                title: "Move closure from the citizen to the DGM",
                problem: "If only the citizen could close a case, resolved cases could stay open indefinitely.",
                decision: "When the DGM resolves a case it closes in one step. The citizen can still rate it, reopen it once within 7 days, or appeal to the HOD.",
                why: "Officers control their own queue, and citizens keep a clear route if they are not satisfied.",
              },
              {
                title: "SMS for only three events",
                problem: "Every SMS template needs DLT registration and every message costs money.",
                decision: "SMS only for the OTP, registration and resolution. Every other notice goes by e-mail.",
                why: "Citizens get the three messages that matter on their phone, at a cost MEDA can sustain statewide.",
              },
              {
                title: "Refuse an OTP bypass",
                problem: "A request came to let users skip OTP to make testing and login faster.",
                decision: "I pushed back and kept OTP login for citizens.",
                why: "A government portal with personal complaints cannot trade identity checks for convenience.",
              },
              {
                title: "Flag the expired SSL certificate",
                problem: "The existing hosting had an expired certificate, a trust and security risk for citizens.",
                decision: "Raised it as a risk, then moved the portal to AWS with automatic HTTPS.",
                why: "Security issues get named early, with an owner and a fix, not discovered in an audit.",
              },
            ],
          },
        ],
      },
      {
        id: "design",
        eyebrow: "Design",
        title: "Wireframes to high-fidelity screens",
        blocks: [
          {
            type: "p",
            text: "I moved from wireframes to high-fidelity Figma screens, then built them. The design system comes from the portal's own stylesheet: Noto Sans for English and Noto Sans Devanagari for Marathi, a shared colour and spacing scale, and components such as status badges, queue rows and form fields used on every screen.",
          },
          { type: "image", src: "/work/meda/home-desktop.png", alt: "MEDA portal home page, desktop", frame: "01 Home — Desktop", caption: "Public home: lodge, track or get helpdesk assistance, in Marathi or English.", tall: true },
          {
            type: "imageRow",
            images: [
              { src: "/work/meda/case-queue.png", alt: "Division Officer case queue", frame: "02 Case queue — Desktop (Division Officer)", caption: "Case queue: each officer lands on their own list." },
              { src: "/work/meda/case-detail.png", alt: "Case detail for a Division Officer", frame: "03 Case detail — Desktop (Division Officer)", caption: "Case detail: timeline, actions and time limits in one place." },
            ],
          },
          {
            type: "imageRow",
            images: [
              { src: "/work/meda/lodge.png", alt: "Lodge a grievance form", frame: "06 Lodge a grievance — Desktop (Citizen)", caption: "Lodge a grievance." },
              { src: "/work/meda/track.png", alt: "Track a grievance", frame: "07 Track a grievance — Desktop (Citizen)", caption: "Track a grievance on a dated timeline." },
            ],
          },
          { type: "image", src: "/work/meda/reports.png", alt: "Reports for a Division Officer", frame: "08 Reports — Desktop (Division Officer)", caption: "Reports: SLA dashboards and taluka/village breakdowns.", tall: true },
          {
            type: "imageRow",
            images: [
              { src: "/work/meda/mobile-home.png", alt: "Home page on mobile", frame: "05 Home — Mobile (390)", mobile: true, caption: "Mobile-first home." },
              { src: "/work/meda/mobile-track.png", alt: "Track a grievance on mobile", frame: "10 Track a grievance — Mobile (390)", mobile: true, caption: "Track, rate, reopen or appeal on mobile." },
            ],
          },
          { type: "image", src: "/work/meda/style-guide.png", alt: "MEDA style guide", frame: "00 Style guide", caption: "Style guide: colour, type, spacing and components as Figma variables.", tall: true },
          { type: "figma", url: MEDA_FIGMA, title: "MEDA key screens in Figma" },
          { type: "note", text: "Screens were recreated in Figma from the built portal, with demonstration data only. No real citizen or officer data appears." },
        ],
      },
      {
        id: "accessibility",
        eyebrow: "Accessibility",
        title: "Designed for every citizen in the state",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "Bilingual", text: "Marathi and English throughout, with a switch on every page." },
              { title: "Mobile-first", text: "Most citizens arrive on a phone, so every flow works at 390px first." },
              { title: "OTP login", text: "No passwords to remember: a one-time password to the citizen's mobile." },
              { title: "High contrast", text: "A high-contrast mode, plus automated accessibility checks on the build." },
            ],
          },
        ],
      },
      {
        id: "delivery",
        eyebrow: "Delivery",
        title: "Backlog, UAT and go-live",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "28", label: "User stories" },
              { value: "55", label: "Tasks" },
              { value: "10", label: "Bugs logged and closed" },
              { value: "162", label: "UAT test cases by role" },
              { value: "50,000", label: "Cases in the load test" },
            ],
          },
          {
            type: "list",
            items: [
              "Every story carries its scope, acceptance criteria and BRD ID. I set up sprints, assigned and tracked tickets, and logged UAT defects as bugs through to release.",
              "Wrote 162 UAT test cases organised by role, and onboarded the tester.",
              "Kept a project plan with a Gantt chart and a RAID log, and sent regular status mails to management.",
              "Gathered hosting requirements, prepared the cost estimate (₹3,000–3,500 a month) and moved the portal from Vercel/Neon to AWS Lightsail in Mumbai with Docker, HTTPS and backups.",
              "Statewide go-live on 14 December 2026, after a CERT-In security audit.",
            ],
          },
        ],
      },
      {
        id: "next",
        eyebrow: "What I'd do next",
        title: "Measure it with real users",
        blocks: [
          {
            type: "list",
            items: [
              "Run a moderated usability test with five citizens and five officers after go-live, on the lodge, track and queue tasks.",
              "Track time-to-close by division and the share of cases closed within the time limit, and review them with MEDA every month.",
              "Use the reopen and appeal rates as a signal of where resolutions are not landing with citizens.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "siemens-intelligent-fat",
    number: "02",
    title: "Intelligent FAT · AI-assisted panel testing",
    client: "Siemens Energy",
    category: "UX design + design system case study",
    summary:
      "A factory acceptance testing platform that moves electrical panels through nine stages across four teams. I mapped the lifecycle and roles, took 20 key screens from wireframes to a clickable prototype on the Siemens design guidelines, and built the entire frontend.",
    tags: ["User flows", "Design system", "Dashboards", "Prototype"],
    scope: "9 stages · 20 screens",
    cover: { src: "/work/siemens/factory-dashboard.png", alt: "Siemens factory dashboard, dark theme", frame: "S03 Factory dashboard" },
    facts: [
      { label: "Client", value: "Siemens Energy" },
      { label: "Delivered by", value: "Speed IT Innovations" },
      { label: "My role", value: "UX design and the entire frontend, solo" },
      { label: "Platform", value: "Mendix · SCSS design tokens · REST APIs · AWS Text-to-Speech" },
      { label: "Themes", value: "Light and dark" },
      { label: "Status", value: "Live" },
    ],
    highlights: [
      { value: "9", label: "Lifecycle stages" },
      { value: "5", label: "Roles" },
      { value: "20", label: "Key screens and dialogs" },
      { value: "2", label: "Themes from one token set" },
    ],
    sections: [
      {
        id: "problem",
        eyebrow: "The problem",
        title: "Nine stages, four teams, one panel at a time",
        blocks: [
          {
            type: "p",
            text: "Before an electrical panel leaves the factory it goes through acceptance testing: received, lined up, compliance checks, three levels of testing, defect correction, verification and sign-off. Each team needs to see what is waiting for it, record results quickly on the shop floor, and send defects back for correction without losing track of the panel.",
          },
        ],
      },
      {
        id: "users",
        eyebrow: "Users and roles",
        title: "Designed around who touches the panel",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "Store Team Head", text: "Receives panels, lines them up on the floor and dispatches them." },
              { title: "Test Engineers P1 / P2 / P3", text: "Run the tests for their level and raise defects." },
              { title: "Testing Supervisor", text: "Prepares tests and signs panels off." },
              { title: "Mfg Head", text: "Takes corrective action on defects." },
              { title: "Admin", text: "Manages users and master data." },
            ],
          },
        ],
      },
      {
        id: "lifecycle",
        eyebrow: "Workflow",
        title: "Panel lifecycle, by role",
        blocks: [
          {
            type: "p",
            text: "I joined the requirement and review calls with Siemens and mapped the lifecycle as swim lanes, one per role, naming the screen where each stage happens. That map became the information architecture.",
          },
          {
            type: "flow",
            lanes: [
              {
                title: "Store Team Head",
                steps: [
                  { title: "1 · Panel Received", text: "Milestone marking" },
                  { title: "2 · Panel Lined Up", text: "Factory floor" },
                  { title: "3 · Ready For Testing", text: "Milestone marking" },
                  { title: "End · Dispatch", text: "Project overview" },
                ],
              },
              {
                title: "Test Engineer",
                steps: [
                  { title: "4 · Compliance U/P", text: "P1 test cases" },
                  { title: "5 · Compliance Completed", text: "P1 test cases" },
                  { title: "7 · Internal Testing", text: "Panel testing" },
                  { title: "8 · Correction Verification", text: "My queue" },
                ],
              },
              {
                title: "Supervisor and Mfg Head",
                steps: [
                  { title: "6 · H/O For Testing", text: "P2 test cases" },
                  { title: "Defect loop", text: "Corrective action, Defects screen" },
                  { title: "9 · Testing Completed", text: "Reports" },
                  { title: "Signed off", text: "Ready for dispatch" },
                ],
              },
            ],
          },
          { type: "note", text: "If every test in stage 7 passes, the panel goes straight to stage 9. A failed test raises a defect and sends the panel round the correction loop." },
          { type: "image", src: "/work/siemens/lifecycle-flow.png", alt: "Panel lifecycle swim-lane diagram", frame: "Panel lifecycle flow", caption: "The lifecycle map in Figma: four lanes, nine stages, one defect loop." },
        ],
      },
      {
        id: "ia",
        eyebrow: "Information architecture",
        title: "Twenty screens in five groups",
        blocks: [
          {
            type: "tree",
            items: [
              { area: "Overview", who: "Admin, supervisors", screens: ["Admin dashboard", "Factory dashboard", "Factory floor", "Project overview", "Panel dashboard"] },
              { area: "Engineer work", who: "Store team, test engineers", screens: ["Engineer home", "Milestone marking", "My queue", "Panel testing", "P1 and P2 test cases"] },
              { area: "Quality", who: "Supervisor, Mfg Head", screens: ["Defects", "QMS dashboard", "Reports", "QR gallery"] },
              { area: "Admin", who: "Admin", screens: ["User management", "Master data"] },
              { area: "Dialogs", who: "Everyone on the floor", screens: ["Raise defect", "Scan QR"] },
            ],
          },
        ],
      },
      {
        id: "decisions",
        eyebrow: "Key decisions",
        title: "Designing for the shop floor",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Identify panels by QR, not typing",
                problem: "Typing long panel IDs on the floor is slow and error-prone.",
                decision: "A Scan QR dialog opens the right panel, and a QR gallery prints codes for every panel.",
                why: "Engineers get to the right panel in one action, with no typos.",
              },
              {
                title: "Voice-guided or manual test entry",
                problem: "Engineers testing a panel often have their hands busy.",
                decision: "Test steps can be read out with AWS Text-to-Speech, and results entered by voice or by hand.",
                why: "The tool fits the work instead of forcing engineers back to a desk.",
              },
              {
                title: "A bay map of the factory floor",
                problem: "Supervisors needed to see where every panel physically is and what state it is in.",
                decision: "A bay-wise floor view with a colour legend and a count beside every colour; select a panel for its milestone detail.",
                why: "Status is readable at a glance, and the counts mean it never relies on colour alone.",
              },
              {
                title: "Defects as their own loop",
                problem: "Defects found in testing must reach the right team and come back verified.",
                decision: "Defects carry a code, a department and the stage where they were raised, with charts for each on the dashboard.",
                why: "Managers can see which defect types and teams are holding panels up.",
              },
              {
                title: "One token set, two themes",
                problem: "Screens had to follow Siemens guidelines and work in light and dark.",
                decision: "I built a shared SCSS module from the Siemens design tokens and used it across every screen.",
                why: "Every screen stays consistent, and a theme change happens in one place.",
              },
            ],
          },
        ],
      },
      {
        id: "design",
        eyebrow: "Design",
        title: "From low-fidelity to clickable prototype",
        blocks: [
          {
            type: "p",
            text: "I took the screens from low-fidelity wireframes to high-fidelity Figma screens and a clickable prototype aligned with Siemens design guidelines, reviewed them with Siemens, then built the entire frontend myself in Mendix.",
          },
          { type: "image", src: "/work/siemens/factory-dashboard.png", alt: "Factory dashboard, dark theme", frame: "S03 Factory dashboard", caption: "Factory dashboard: panels in each stage, dispatch trend, open defects and the floor map.", tall: true },
          {
            type: "imageRow",
            images: [
              { src: "/work/siemens/factory-floor.png", alt: "Factory floor bay map", frame: "S04 Factory floor", caption: "Factory floor: bay-wise panel placement." },
              { src: "/work/siemens/panel-testing.png", alt: "Panel testing screen", frame: "S10 Panel testing", caption: "Panel testing with voice or manual entry." },
            ],
          },
          {
            type: "imageRow",
            images: [
              { src: "/work/siemens/defects.png", alt: "Defects screen", frame: "S13 Defects", caption: "Defects by code, department and stage." },
              { src: "/work/siemens/scan-qr.png", alt: "Scan QR dialog", frame: "M2 Scan QR", caption: "Scan QR to open a panel." },
            ],
          },
          {
            type: "imageRow",
            images: [
              { src: "/work/siemens/login.png", alt: "Sign-in screen", frame: "S01 Login", caption: "Sign-in with an assigned user name." },
              { src: "/work/siemens/dashboard-light.png", alt: "Factory dashboard, light theme", frame: "S03 Factory dashboard · Light", caption: "The same dashboard in the light theme." },
            ],
          },
          { type: "figma", url: SIEMENS_FIGMA, title: "Siemens key screens in Figma" },
          { type: "note", text: "Shown with permission. Figures on the screens are demonstration data." },
        ],
      },
      {
        id: "delivery",
        eyebrow: "Delivery",
        title: "Built and live",
        blocks: [
          {
            type: "list",
            items: [
              "Built the entire frontend solo in Mendix, connected to REST APIs.",
              "Dashboards, defect tracking, test reports, QR panel identification and voice-guided test entry are live.",
              "Light and dark themes from one shared token module.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "pharma-price-access-tracker",
    number: "03",
    title: "Price & Access Tracker",
    client: "Self-initiated concept · Pharma pricing and market access",
    category: "Concept · data-heavy UX",
    summary:
      "A concept dashboard for a pricing analyst who tracks list and net prices, reference-pricing exposure and reimbursement decisions across countries. I made it to learn the domain and practise designing data-heavy screens.",
    tags: ["Concept", "Dashboards", "Pharma pricing", "Market access"],
    scope: "Concept · in progress",
    cover: { src: "/work/pharma/cover.png", alt: "Price and access tracker concept", frame: "Pharma concept cover (to design)" },
    facts: [
      { label: "Type", value: "Self-initiated concept, not client work" },
      { label: "My role", value: "Research, information architecture, UX" },
      { label: "Data", value: "Dummy data only" },
      { label: "Status", value: "In progress" },
    ],
    highlights: [
      { value: "3", label: "User types" },
      { value: "5", label: "Questions it answers" },
      { value: "1", label: "Coded concept screen" },
    ],
    sections: [
      {
        id: "why",
        eyebrow: "Why this concept",
        title: "Learning a domain by designing for it",
        blocks: [
          {
            type: "p",
            text: "Pricing and market access teams make decisions from dense, fast-changing data: prices in dozens of countries, confidential discounts, reference-pricing rules that link one country's price to another's, and health technology assessment (HTA) and reimbursement decisions. I wanted to understand those jobs well enough to design for them.",
          },
          { type: "note", text: "This is a learning concept with dummy data. It is not based on any company's product, data or screens." },
        ],
      },
      {
        id: "users",
        eyebrow: "Users",
        title: "Who would use it",
        blocks: [
          {
            type: "cards",
            items: [
              { title: "Global pricing analyst", text: "Keeps prices consistent across countries and spots where a change in one market affects others." },
              { title: "Market access manager", text: "Tracks HTA submissions and reimbursement decisions, and what evidence each market needs." },
              { title: "Country affiliate lead", text: "Needs their own country's price, status and next deadline without digging through global reports." },
            ],
          },
        ],
      },
      {
        id: "questions",
        eyebrow: "Jobs to be done",
        title: "Five questions the screen must answer",
        blocks: [
          {
            type: "list",
            items: [
              "What is the current list price of this product in each country, and when did it last change?",
              "How far is the net price from the list price, where that is known?",
              "If we change the price in one country, which other countries reference it?",
              "Where is each country in the HTA and reimbursement process, and what is due next?",
              "What changed this week that needs action?",
            ],
          },
        ],
      },
      {
        id: "concept",
        eyebrow: "Concept screen",
        title: "A first pass, built in code",
        blocks: [
          { type: "pharmaMock" },
          {
            type: "list",
            items: [
              "Comparison first: one row per country, so the eye reads across, not around.",
              "Every number shows its source date, because pricing data is only useful if you know how fresh it is.",
              "Status uses words and icons as well as colour.",
              "Alerts are tied to an action and an owner, not just a red dot.",
            ],
          },
        ],
      },
      {
        id: "next",
        eyebrow: "Next steps",
        title: "What I'll do next",
        blocks: [
          {
            type: "list",
            items: [
              "Talk to someone who works in pricing or market access and test the five questions against their real week.",
              "Design the country detail and price-change impact screens in Figma, then a clickable prototype.",
              "Run a short usability test on the prototype and write up what changed.",
            ],
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
