/** Texts that the live demos type out. */

export const liveNotes = [
  {
    name: "Sales call",
    title: "Weekly pipeline review",
    lines: [
      ["Maya", "Let’s move the Northfield renewal call to Thursday."],
      ["Dev", "Works for me. I’ll send the revised quote today."],
      ["Priya", "Can we bring finance in before that call?"],
    ],
    summary: ["Renewal call moves to Thursday", "Dev sends the revised quote today", "Finance joins before the call"],
  },
  {
    name: "Interview",
    title: "Product designer interview",
    lines: [
      ["Jonas", "Tell me about a project that changed after user testing."],
      ["Aiko", "We cut our onboarding from six screens down to two."],
      ["Jonas", "Great. Can you share the case study by Friday?"],
    ],
    summary: [
      "Strong example of a testing-led redesign",
      "Onboarding cut from six screens to two",
      "Aiko shares the case study by Friday",
    ],
  },
  {
    name: "Stand-up",
    title: "Monday stand-up",
    lines: [
      ["Lena", "The export bug is fixed and ready for review."],
      ["Omar", "I’m still blocked on the new API keys."],
      ["Lena", "I’ll pair with you right after this."],
    ],
    summary: ["Export fix is ready for review", "Omar is blocked on the API keys", "Lena and Omar pair after stand-up"],
  },
];
export const noteTargets = ["Your CRM", "Team docs", "AI agent"];

/** The three small demos: people in a call, note templates and questions. */
export const callPeople = ["MA", "DV", "PR", "JO"];

export const noteTemplates = [
  {
    name: "Sales call",
    fields: [
      ["Budget", "Approved for Q3, up to 40 seats"],
      ["Next step", "Security review on Tuesday"],
      ["Owner", "Dev sends the pilot plan"],
    ],
  },
  {
    name: "Interview",
    fields: [
      ["Strengths", "Clear thinking, strong portfolio"],
      ["Concerns", "Has not led a team yet"],
      ["Next step", "Panel round next week"],
    ],
  },
  {
    name: "1:1",
    fields: [
      ["Wins", "Shipped the export rebuild"],
      ["Blockers", "Waiting on the API keys"],
      ["Follow-up", "Review goals on the 14th"],
    ],
  },
];

export const askedQuestions = [
  {
    question: "What did Northfield say about pricing?",
    answer: "They are fine with the annual plan if onboarding is included. Raised on 4 and 11 March.",
    source: "From 3 meetings",
  },
  {
    question: "Who owns the security review?",
    answer: "Dev owns it. He agreed to send the pilot plan before Tuesday’s review.",
    source: "From 2 meetings",
  },
  {
    question: "What blocked the release last week?",
    answer: "The new API keys. Lena and Omar paired on it right after Monday’s stand-up.",
    source: "From 4 meetings",
  },
];

/** The picture with many voices that become one note. */
export const voices = ["MA", "DV", "PR", "JO", "AL"];
export const voiceNotes = [
  "Launch moves to Friday",
  "Maya owns pricing",
  "Dev sends API notes",
  "Next sync on Tuesday",
];
