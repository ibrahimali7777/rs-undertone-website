export const plans = [
  {
    name: "Free",
    text: "For trying it on real calls.",
    monthly: { price: "$0", note: "forever" },
    yearly: { price: "$0", note: "forever" },
    button: { href: "/#start", text: "Start free" },
    points: [
      "5 meetings a month",
      "Transcript, summary and action items",
      "Online, in-person and phone",
      "Over 100 languages",
    ],
  },
  {
    name: "Pro",
    popular: true,
    text: "For people who live in meetings.",
    monthly: { price: "$18", note: "per seat, per month" },
    yearly: { price: "$14", note: "per seat a month, billed yearly" },
    button: { href: "/#start", text: "Start with Pro" },
    points: [
      "Unlimited meetings",
      "Custom note templates",
      "Ask across all your meetings",
      "Notes sent to your CRM and docs",
      "Uploaded recordings",
    ],
  },
  {
    name: "Team",
    text: "For teams that share what was said.",
    monthly: { price: "$29", note: "per seat, per month" },
    yearly: { price: "$23", note: "per seat a month, billed yearly" },
    button: { href: "/contact", text: "Talk to us" },
    points: [
      "Everything in Pro",
      "Shared memory for the whole team",
      "Roles and sharing controls",
      "AI agent access by MCP and webhooks",
      "Priority support",
    ],
  },
];

export const includedInAll = [
  { icon: "forbidden", text: "No bot in your calls" },
  { icon: "lockKey", text: "Encrypted recordings" },
  { icon: "languages", text: "Over 100 languages" },
  { icon: "calendarX", text: "Cancel any time" },
];

/** Table rows for Free, Pro and Team: a text, or true / false for a tick or a dash. */
export const planTable = [
  ["Meetings a month", "5", "Unlimited", "Unlimited"],
  ["Transcript and summary", true, true, true],
  ["Online, in-person and phone", true, true, true],
  ["Languages", "100+", "100+", "100+"],
  ["Custom note templates", false, true, true],
  ["Ask across meetings", false, true, true],
  ["CRM and docs sync", false, true, true],
  ["Shared team memory", false, false, true],
  ["Roles and permissions", false, false, true],
  ["AI agents by MCP and webhooks", false, false, true],
  ["Support", "Community", "Email", "Priority"],
];

export const pricingQuestions = [
  {
    question: "Can I try RS before paying?",
    answer:
      "Yes. The Free plan gives you five full meetings every month with the same bot-free recorder, transcript and summary. No card is needed.",
  },
  {
    question: "What counts as a meeting?",
    answer:
      "Any recording longer than two minutes, whether it is an online call, an in-person talk or a phone call. Short test recordings do not count.",
  },
  {
    question: "Can I change or cancel at any time?",
    answer:
      "You can move between plans or cancel from your settings whenever you like. Your notes stay available to read and export.",
  },
  {
    question: "Do you offer discounts?",
    answer:
      "Startups under two years old, nonprofits and schools get 30% off Pro and Team. Write to us from the contact page and we will set it up.",
  },
];
