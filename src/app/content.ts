/**
 * Every word on the page lives here, so copy can be edited without touching
 * layout. Statistics keep the sources they were published with.
 */

export const WAITLIST_ENDPOINT = "https://formspree.io/f/xeepqkly";

export const nav = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export const hero = {
  headline: "Turn every rejected applicant into a brand asset.",
  body: "Loop sends every rejected applicant honest, personal feedback. Your team does nothing extra.",
  primaryCta: "Join the waitlist",
  secondaryCta: "See how it works",
  integrationsLabel: "Built to integrate with",
  integrations: ["Greenhouse", "Workday", "Ashby", "BambooHR", "Lever", "SmartRecruiters"],
};

/** A letter segment. `signal` links a sentence back to the scorecard line that informed it. */
export type Segment = { text: string; signal?: 1 | 2 };

export const letter = {
  to: "Sarah Chen",
  re: "Senior Product Designer, final round",
  paragraphs: [
    [{ text: "Hi Sarah," }],
    [
      {
        text: "Thank you for spending time with us. We won't be moving forward, and here's why.",
      },
    ],
    [
      { text: "Your wireframes " },
      { text: "stood out for hierarchy and clarity.", signal: 1 },
      { text: " For this role, we needed " },
      { text: "more discovery before design", signal: 2 },
      { text: "." },
    ],
    [
      {
        text: "We hope this helps, and we wish you well.",
      },
    ],
    [{ text: "Warm regards," }, { text: "\nJordan Marsh, Meridian" }],
  ] as Segment[][],
  sentStatus: "Sent 24 hours after the decision",
  loggedStatus: "Logged to Greenhouse",
  silentDays: 21,
  silentStatus: "No reply sent",
};

export const cost = {
  headline: ["Ghosting isn't just an applicant experience problem.", "It's a brand equity problem."],
  primary: {
    value: 61,
    suffix: "%",
    caption: "of applicants are ghosted after interviewing",
    source: "Greenhouse, State of Job Hunting 2024",
  },
  secondary: [
    {
      value: 72,
      prefix: "",
      suffix: "%",
      decimals: 0,
      caption: "tell others about a bad experience",
      source: "CareerArc, Candidate Experience Report",
    },
    {
      value: 5.4,
      prefix: "$",
      suffix: "M",
      decimals: 1,
      caption: "lost in a year by one company to bad applicant experience",
      source: "Virgin Media case study",
    },
  ],
};

export const voices = [
  {
    quote:
      "Every recruiter I know has candidates they meant to follow up with and never did. It's not indifference, it's physics.",
    role: "Head of Talent",
    company: "Series B tech company",
  },
  {
    quote:
      "One bad rejection experience posted publicly can undo months of employer brand work. You don't get a second chance at that first silence.",
    role: "Recruiting Leader",
    company: "Design consultancy",
  },
];

export const how = {
  headline: "Loop automatically handles post-rejection sentiment and communication.",
  steps: [
    {
      stage: "Setup",
      title: "Learns your voice",
      body: "Your policies, tone and culture. It sounds like you.",
    },
    {
      stage: "Analyze",
      title: "Reads the scorecard",
      body: "Messy notes become a clear, compliant reason.",
      tag: "Phase 2",
    },
    {
      stage: "Outreach",
      title: "Writes the reply",
      body: "Real feedback, sent and logged to your ATS.",
    },
    {
      stage: "Converse",
      title: "Closes the thread",
      body: "Answers replies. Calls you in only when needed.",
    },
  ],
};

export const setupSources = [
  { name: "Brand voice", detail: "Warm, direct, plain-spoken" },
  { name: "Hiring policies", detail: "3 documents" },
  { name: "Culture profiles", detail: "Design team, 14 people" },
  { name: "Greenhouse", detail: "Connected by API" },
];

/** Scorecard lines. `signal` is used in the letter; `withheld` never leaves the room. */
export type NotePart = { text: string; signal?: 1 | 2; withheld?: boolean };

export const scorecard = {
  author: "Jordan Marsh",
  role: "Hiring manager",
  lines: [
    [{ text: "Portfolio: polished, maybe too polished. " }, { text: "Might be inflating ownership.", withheld: true }],
    [{ text: "+ Fast. Wireframes up in 25 min." }],
    [{ text: "+ " }, { text: "Good hierarchy, clear visual logic.", signal: 1 }],
    [{ text: "- " }, { text: "Skipped discovery. No questions about users, goals, constraints.", signal: 2 }],
    [{ text: "Debrief: " }, { text: "confident but not curious.", withheld: true }],
    [{ text: "Craft 8/10. Process 4/10." }],
  ] as NotePart[][],
  legend: { signal: "Informs the reply", withheld: "Withheld" },
};

export const thread = {
  messages: [
    { from: "Sarah", text: "Most useful rejection I've had. Was it mainly process?" },
    { from: "Loop", text: "Mainly, yes. Your craft was strong. Do apply again." },
    { from: "Sarah", text: "I will. Thanks for being straight with me." },
  ],
  status: "Thread closed",
  logged: "ATS updated",
};

export const principles = {
  statement: ["Fully compliant", "by design."],
  handoff: {
    human: { owner: "Your team", steps: ["Interview", "Scorecard", "Decision"] },
    loop: { owner: "Loop", steps: ["Reply", "Thread", "Closed"] },
  },
  items: [
    {
      title: "Encrypted at source",
      body: "Notes are anonymized and encrypted first.",
    },
    {
      title: "Rewritten, never forwarded",
      body: "Your raw notes are never sent.",
    },
    {
      title: "Auditable by default",
      body: "Every send is traceable. AEDT-compliant.",
    },
    {
      title: "No migration",
      body: "One API setup. Keep your ATS.",
    },
  ],
};

export const pricing = {
  headline: ["Simple pricing.", "No per-applicant fees."],
  footnote: "Billed monthly. No contracts. Cancel anytime.",
  cta: "Join the waitlist",
  tiers: [
    {
      name: "Starter",
      price: 99,
      capacity: "Up to 5 open roles",
      comms: "300 communications a month",
      features: ["Personalized rejection emails", "ATS logging", "Reply thread management", "Email encryption"],
      plan: "Starter — $99/mo (up to 5 open roles)",
    },
    {
      name: "Growth",
      price: 299,
      capacity: "Up to 20 open roles",
      comms: "800 communications a month",
      features: ["Everything in Starter", "Custom AI training on your tone", "Escalation logic", "Priority onboarding"],
      plan: "Growth — $299/mo (up to 20 open roles)",
      featured: true,
      badge: "Recommended",
    },
    {
      name: "Scale",
      price: 799,
      capacity: "Unlimited open roles",
      comms: "Unlimited communications",
      features: [
        "Everything in Growth",
        "Dedicated success manager",
        "Custom compliance workflows",
        "Multi-ATS support",
      ],
      plan: "Scale — $799/mo (unlimited roles)",
    },
  ],
};

export const waitlist = {
  headline: "Your next rejection can build your brand.",
  body: "Launching soon. Be first in line.",
  roles: ["Recruiter / TA", "Hiring Manager", "Head of Talent / People Ops", "Founder / CEO", "Other"],
  atsOptions: ["Bamboo", "Greenhouse", "Ashby", "Other"],
  plans: [...pricing.tiers.map((tier) => tier.plan), "Not sure yet"],
  submit: "Join the waitlist",
  note: "AEDT-compliant. Humans make every hiring decision.",
  successTitle: "You're on the list.",
  successBody: "We'll reach out personally when Loop opens up.",
  error: "That didn't send. Check your connection and try again.",
};

export const footer = {
  tagline: "Automate the administrative, not the evaluative.",
  copyright: "© 2026 Loop. All rights reserved.",
};
