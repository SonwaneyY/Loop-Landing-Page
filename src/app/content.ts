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
  eyebrow: "For high-volume recruiting teams",
  headline: "Turn every rejected candidate into a brand asset.",
  body: "61% of interviewed candidates never hear back. Loop replies to every one of them, personally and on-brand, with no extra work for your team.",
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
        text: "Thank you for spending time with our team. We've decided not to move forward, and we want to be honest about why.",
      },
    ],
    [
      { text: "Your craft is strong. " },
      { text: "The hierarchy and clarity in your wireframes stood out.", signal: 1 },
      { text: " For this role, we needed to see " },
      { text: "more discovery before design", signal: 2 },
      { text: ": questions about users, goals and constraints." },
    ],
    [
      {
        text: "This isn't a reflection of your talent. We hope the feedback is useful, and we wish you well.",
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
  label: "The cost of silence",
  headline: ["Ghosting isn't just a candidate experience problem.", "It's a brand equity problem."],
  primary: {
    value: 61,
    suffix: "%",
    caption: "of candidates are ghosted after a face-to-face interview",
    source: "Greenhouse, State of Job Hunting 2024",
  },
  secondary: [
    {
      value: 72,
      prefix: "",
      suffix: "%",
      decimals: 0,
      caption: "share a poor experience publicly or with their network",
      source: "CareerArc, Candidate Experience Report",
    },
    {
      value: 5.4,
      prefix: "$",
      suffix: "M",
      decimals: 1,
      caption: "in annual revenue lost to poor candidate experience at one company",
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
  label: "How it works",
  headline: ["Rejected in your ATS.", "Handled by Loop."],
  steps: [
    {
      stage: "Setup",
      title: "Learns your voice",
      body: "Trained on your policies, brand voice and culture, so every message sounds like your team.",
    },
    {
      stage: "Analyze",
      title: "Reads the scorecard",
      body: "Turns scattered interview notes into a clear, compliant rationale.",
      tag: "Phase 2",
    },
    {
      stage: "Outreach",
      title: "Writes the reply",
      body: "Sends a personal rejection with real feedback, then logs it to your ATS.",
    },
    {
      stage: "Converse",
      title: "Closes the thread",
      body: "Answers candidate replies and brings in a recruiter only when a human is needed.",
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
    { from: "Sarah", text: "Thank you. This is the most useful rejection I've had. Was it mainly process?" },
    { from: "Loop", text: "Mainly process, yes. Your craft was strong, and we'd be glad to hear from you again." },
    { from: "Sarah", text: "I will apply again. Thanks for being straight with me." },
  ],
  status: "Thread closed",
  logged: "ATS updated",
};

export const principles = {
  label: "Compliance by design",
  statement: ["Humans decide.", "Loop handles what comes after."],
  handoff: {
    human: { owner: "Your team", steps: ["Interview", "Scorecard", "Decision"] },
    loop: { owner: "Loop", steps: ["Reply", "Thread", "Closed"] },
  },
  items: [
    {
      title: "Encrypted at source",
      body: "Interview notes are anonymized and end-to-end encrypted before they are processed.",
    },
    {
      title: "Rewritten, never forwarded",
      body: "Feedback informs the message. It never becomes the message.",
    },
    {
      title: "Auditable by default",
      body: "Every send is logged with a full decision trace. AEDT-compliant from day one.",
    },
    {
      title: "No migration",
      body: "Connects to your ATS by API. One setup, and your team never leaves its existing system.",
    },
  ],
};

export const pricing = {
  label: "Pricing",
  headline: ["Simple pricing.", "No per-candidate fees."],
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
      badge: "Most popular",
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
  headline: "Close the loop.",
  body: "We're launching soon. Join the waitlist and be first in line.",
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
