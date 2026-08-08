// Original copy written for this project, inspired by (not copied from)
// the public positioning of enterprise upskilling platforms. Company
// names in testimonials are illustrative placeholders, not real clients.

export const NAV_LINKS = [
  { href: "#solutions", label: "Solutions" },
  { href: "#programs", label: "Programs" },
  { href: "#process", label: "How it works" },
  { href: "#testimonials", label: "Results" },
  { href: "#faq", label: "FAQ" },
];

export const STATS = [
  { value: 94, suffix: "%", label: "cohort completion rate", decimals: 0 },
  { value: 500, suffix: "+", label: "industry mentors on call", decimals: 0 },
  { value: 40, suffix: "%", label: "avg. team velocity gain", decimals: 0 },
  { value: 120, suffix: "+", label: "enterprise cohorts delivered", decimals: 0 },
];

export const PAIN_POINTS = [
  {
    title: "Generic curricula, specific problems",
    body: "Off-the-shelf courses teach frameworks in the abstract. Your team needs to apply them to your stack, your data, your constraints — on day one.",
  },
  {
    title: "No visibility until it's too late",
    body: "Without live progress data, L&D finds out a cohort has stalled at the quarterly review, not the week it happened.",
  },
  {
    title: "Certificates nobody verifies",
    body: "A PDF from an unaccredited vendor doesn't move a promotion conversation. Credentials need an institution's name behind them.",
  },
];

export const FEATURES = [
  {
    icon: "SearchCheck",
    title: "Skill-gap discovery",
    body: "A structured workshop with your engineering and business leads maps current capability against where you need to be in two quarters.",
  },
  {
    icon: "FlaskConical",
    title: "Live, stack-matched labs",
    body: "Capstones run against your actual tooling — AWS or Azure, your internal LLM framework, your security baseline — not a generic sandbox.",
  },
  {
    icon: "LayoutDashboard",
    title: "Real-time cohort dashboard",
    body: "Track attendance, assessment scores, and skill velocity per learner and per team, updated as sessions happen.",
  },
  {
    icon: "BadgeCheck",
    title: "Co-certified outcomes",
    body: "Every completion carries a credential backed by an academic partner — verifiable, shareable, and recognized in hiring conversations.",
  },
  {
    icon: "Users",
    title: "Dedicated program management",
    body: "One team owns onboarding, scheduling, mentor matching, and escalations, so your L&D lead isn't chasing logistics.",
  },
  {
    icon: "Radar",
    title: "Adaptive content engine",
    body: "Learners who are ahead get pulled into advanced tracks; learners who are behind get targeted refreshers — automatically.",
  },
];

export const PROGRAM_TRACKS = [
  {
    tag: "GEN-AI",
    title: "Generative AI & LLM Systems",
    body: "Prompt engineering, RAG pipelines, fine-tuning, and production guardrails for teams shipping AI features.",
  },
  {
    tag: "DATA",
    title: "Data Science & ML",
    body: "Applied statistics, ML Ops, and deep learning tracks built around your existing data infrastructure.",
  },
  {
    tag: "PRODUCT",
    title: "Product Management",
    body: "Discovery, roadmap strategy, and execution frameworks for PMs operating at enterprise scale.",
  },
  {
    tag: "LEAD",
    title: "Executive Leadership",
    body: "Strategic decision-making, org design, and change management for first-time and senior managers alike.",
  },
  {
    tag: "DIGITAL",
    title: "Digital Transformation",
    body: "Frameworks for modernizing legacy workflows and driving cross-functional digital adoption.",
  },
  {
    tag: "FINTECH",
    title: "Fintech & Risk Analytics",
    body: "Quantitative risk, regulatory technology, and financial modeling for teams in regulated industries.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    body: "A joint workshop with your leads to map skill gaps against business goals.",
  },
  {
    step: "02",
    title: "Design",
    body: "Curriculum, case studies, and capstones are adapted to your tech stack and industry.",
  },
  {
    step: "03",
    title: "Onboard",
    body: "Learners get platform access, a kickoff session, and a matched mentor.",
  },
  {
    step: "04",
    title: "Deliver",
    body: "Live cohorts run on your schedule, with attendance and scores tracked in real time.",
  },
  {
    step: "05",
    title: "Measure",
    body: "Monthly business reviews translate learning data into a measurable ROI report.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Within two quarters, our platform team's sprint velocity was up and code review cycles were noticeably shorter. The capstones used our own repos, which made the transfer immediate.",
    name: "Priya Raman",
    role: "VP Engineering, Meridian Health",
  },
  {
    quote:
      "The dashboard changed how we run reviews. Instead of guessing at engagement, we walk into every business review with actual completion and velocity numbers.",
    name: "Daniel Osei",
    role: "Head of L&D, Northwind Logistics",
  },
  {
    quote:
      "Co-certification mattered more than we expected. Candidates recognize the institute name, and it's become a genuine retention lever for our senior engineers.",
    name: "Aiko Tanaka",
    role: "CHRO, Fenwick & Vale",
  },
];

export const FAQS = [
  {
    q: "How are programs customized for our organization?",
    a: "We start with a skill-gap discovery workshop with your engineering and business leaders, then adapt project capstones, code environments, and case studies to your internal tech stack and security guidelines.",
  },
  {
    q: "Which institutions co-certify Accredian Enterprise credentials?",
    a: "Programs are co-designed and co-certified with premier IITs, IIMs, and select global university partners, depending on the track.",
  },
  {
    q: "Can training content integrate with our corporate LMS?",
    a: "Yes. Content and completion data can be delivered through SCORM or xAPI packages compatible with most corporate LMS platforms.",
  },
  {
    q: "What's the minimum team size for a dedicated cohort?",
    a: "Dedicated enterprise cohorts typically start at 15 learners. Smaller teams can join a shared cohort in the same track.",
  },
  {
    q: "How is ROI measured?",
    a: "We track completion, assessment scores, and skill velocity per learner, and translate that into monthly business reviews tied to the goals set during discovery.",
  },
];
