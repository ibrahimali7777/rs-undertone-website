export const integrations = [
  { icon: "contacts", title: "CRM", text: "Push call notes, next steps and deal fields into the right record." },
  { icon: "chatDots", title: "Team chat", text: "Post the summary to a channel the moment the meeting ends." },
  { icon: "notebook", title: "Docs and wiki", text: "Save every note as a page in your team docs, in your template." },
  { icon: "calendar", title: "Calendar", text: "Meetings arrive with titles and attendees already filled in." },
  { icon: "mail", title: "Email", text: "Get a follow-up draft in your inbox, ready to edit and send." },
  { icon: "board", title: "Task tracker", text: "Turn action items into tasks with an owner and a due date." },
  { icon: "idCard", title: "Applicant tracking", text: "Attach interview scorecards to the candidate profile." },
  { icon: "headset", title: "Helpdesk", text: "Add call notes to the customer ticket history." },
  { icon: "lightning", title: "Automations", text: "Start any workflow from a finished note with a no-code tool." },
  { icon: "webhook", title: "Webhooks", text: "Receive an event for every note and build your own flow." },
  { icon: "code", title: "REST API", text: "Read meetings, notes and transcripts from your own app." },
  {
    icon: "robot",
    title: "MCP server",
    text: "Let AI agents search meeting memory, with your permission.",
    beta: true,
  },
];

export const integrationQuestions = [
  {
    question: "Do integrations cost extra?",
    answer: "No. Every integration is included in Pro and Team. The Free plan includes calendar and email.",
  },
  {
    question: "Who can connect a tool?",
    answer:
      "Admins choose which tools are allowed. People then connect their own accounts, so nothing is shared by surprise.",
  },
  {
    question: "Is the API on every plan?",
    answer: "The REST API, webhooks and MCP server are part of the Team plan. Ask us for a trial key.",
  },
];
