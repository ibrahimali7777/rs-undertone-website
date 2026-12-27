export const customers = ["Fieldnote", "Parallel", "Oakline", "Brightside", "Meridian", "Quarry"];

export const captureTypes = [
  { icon: "video", title: "Online meetings", text: "Any call, with or without video." },
  { icon: "group", title: "In-person meetings", text: "Just leave a phone on the table." },
  { icon: "phoneCall", title: "Phone calls", text: "Dial out and keep your number." },
  { icon: "upload", title: "Uploaded recordings", text: "Drop in audio or video files." },
  { icon: "languages", title: "Over 100 languages", text: "Switch mid-call, we keep up." },
  { icon: "devices", title: "Every device", text: "Browser, desktop app and phone." },
];

export const numbers = [
  { value: "100+", text: "languages transcribed and summarised" },
  { value: "0", text: "bots sitting in on your calls", width: "max-w-37.5" },
  { value: "5 min", text: "from install to your first note" },
];

export const productPoints = [
  {
    demo: "call",
    title: "Record without bots",
    text: "Capture any call from your browser or desktop. Nobody else sees a recorder join.",
  },
  {
    demo: "notes",
    title: "Notes for your team",
    text: "Pick a template for sales calls, interviews or check-ins and get the notes you need.",
  },
  {
    demo: "ask",
    title: "Ask across meetings",
    text: "Ask a question in plain words and get an answer drawn from every call you have had.",
  },
];

export const steps = [
  { title: "Install once", text: "Add the browser extension or the desktop app. It takes two minutes." },
  { title: "Join as usual", text: "Open your meeting as normal. RS listens from your device." },
  { title: "Get the notes", text: "A transcript, summary and action items are ready as the call ends." },
  { title: "Send them on", text: "Notes flow to your CRM, your docs and the AI agents you already use." },
];

export const differences = [
  { title: "Flexible, bot-free capture", text: "Record with video or keep only the transcript and notes." },
  { title: "Transcripts you can trust", text: "Names, acronyms and industry terms come out right." },
  { title: "Made for the whole team", text: "Share what was said, and decide who gets to see it." },
  { title: "Ready for your AI agents", text: "Send notes and context out by MCP and webhooks." },
];

export const memoryPoints = [
  {
    icon: "search",
    title: "Search every transcript",
    text: "Find the exact moment a number, name or promise was said.",
  },
  {
    icon: "lock",
    title: "Control who sees what",
    text: "Share a note with one person, a team or the whole company.",
  },
  {
    icon: "plug",
    title: "Connect your agents",
    text: "Give any AI agent meeting context through MCP and webhooks.",
  },
];

export const roles = [
  {
    name: "Sales",
    title: "Call notes and next steps reach the CRM before you hang up.",
    points: [
      "Deal notes filed to the right account",
      "Budget and objections pulled out for you",
      "A follow-up email drafted in your voice",
    ],
    note: [
      ["Budget", "Approved for Q3, up to 40 seats"],
      ["Objection", "Wants onboarding included"],
      ["Next step", "Security review on Tuesday"],
    ],
  },
  {
    name: "Recruiters",
    title: "Fair, complete interview notes that go straight to your ATS.",
    points: [
      "Every candidate gets the same scorecard",
      "Quotes linked to the exact moment",
      "Feedback ready before the debrief",
    ],
    note: [
      ["Strengths", "Clear thinking, strong portfolio"],
      ["Concerns", "Has not led a team yet"],
      ["Next step", "Panel round next week"],
    ],
  },
  {
    name: "Founders",
    title: "Investor, hiring and customer calls in one searchable place.",
    points: [
      "Investor asks tracked across the round",
      "Customer quotes ready for your deck",
      "Nothing lost between back-to-back calls",
    ],
    note: [
      ["Ask", "Cohort retention by month"],
      ["Signal", "Wants to lead the round"],
      ["Next step", "Send the data room link"],
    ],
  },
  {
    name: "Managers",
    title: "One-to-ones and reviews written up, with actions tracked.",
    points: [
      "Actions carried into the next one-to-one",
      "Private notes stay private",
      "Review season starts with facts",
    ],
    note: [
      ["Wins", "Shipped the export rebuild"],
      ["Blockers", "Waiting on the API keys"],
      ["Follow-up", "Review goals on the 14th"],
    ],
  },
  {
    name: "Engineers",
    title: "Stand-ups and design reviews turned into clear decisions.",
    points: [
      "Decisions logged with the reason why",
      "Action items sent to your tracker",
      "Missed it? Read the two-minute summary",
    ],
    note: [
      ["Decision", "Move exports to a queue"],
      ["Owner", "Lena"],
      ["Due", "End of sprint 14"],
    ],
  },
  {
    name: "Customer success",
    title: "Every check-in summarised, so renewals never start cold.",
    points: [
      "Health signals flagged on every call",
      "Requests routed to the product team",
      "Renewal history kept in one thread",
    ],
    note: [
      ["Health", "Green, usage up this quarter"],
      ["Request", "Bulk export for finance"],
      ["Renewal", "Due in March"],
    ],
  },
];

export const botPoints = [
  "A stranger called Notetaker joins the call",
  "It needs access to your whole calendar",
  "Only the host can allow it to record",
  "It works on video calls and nowhere else",
  "People notice, and hold back.",
];
export const rsPoints = [
  "Nothing joins, so nobody gets distracted",
  "There is no calendar access to hand over",
  "Any participant can take their own notes",
  "It works online, in person and by phone",
  "People forget, and talk freely.",
];

export const reviews = [
  {
    name: "Elena Marsh",
    role: "COO at Fieldnote",
    quote:
      "We tried four notetakers. RS is the only one our clients never noticed, and the only one our own team kept using.",
    stat: "4 of 4",
    statText: "teams still use it after a year",
  },
  {
    name: "Lena Brooks",
    role: "Head of Sales at Northfield",
    quote:
      "Our reps stopped apologising for typing. Calls feel like conversations again, and the follow-up is written before we hang up.",
    stat: "5 hrs",
    statText: "back for each rep, every week",
  },
  {
    name: "Omar Haddad",
    role: "Talent Lead at Brightwell",
    quote:
      "Candidates relax when there is no bot on the call. The scorecard is filled in before the debrief even starts.",
    stat: "2x",
    statText: "faster hiring debriefs",
  },
  {
    name: "Sofia Lindqvist",
    role: "Product Manager at Tessera",
    quote:
      "I ask one question and get the answer from six months of customer calls. That used to take me most of a week.",
    stat: "600+",
    statText: "calls in one shared memory",
  },
];

export const homeQuestions = [
  {
    question: "How is RS different from other AI notetakers?",
    answer:
      "Most tools send a bot into your meeting and ask for your calendar. RS does neither. It listens through a browser extension or desktop app on your own device, so the call feels the same as always.",
  },
  {
    question: "Do I have to be the host to take notes?",
    answer:
      "No. If you are in the meeting, you can capture it. You don’t need host rights or recording permission inside the meeting app.",
  },
  {
    question: "Which meeting apps does it work with?",
    answer:
      "All of them. RS captures sound from your browser or desktop, so it works with any video tool, with huddles and with plain phone calls.",
  },
  {
    question: "Can I use it for in-person meetings?",
    answer:
      "Yes. Open the mobile app and put your phone on the table. You get the same transcript, summary and action items as an online call.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Your first five meetings are free, with every feature included. After that you can still read and share old notes, or upgrade for unlimited recording.",
  },
  {
    question: "Do I need consent to record?",
    answer:
      "Laws differ by country, and nothing announces itself here. We recommend telling people you are using an AI notetaker. It keeps trust high.",
  },
];
