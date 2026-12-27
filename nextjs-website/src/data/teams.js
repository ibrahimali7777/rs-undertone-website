/** One entry per team: its card, its page and its note template. `picture` is a drawing in TeamPicture.jsx. */
export const teams = [
  {
    slug: "sales",
    picture: "sales",
    color: "#2459c9",
    name: "Sales",
    audience: "For sales teams",
    title: "Sell with both hands free, and keep every promise.",
    text: "RS takes the notes on every discovery call and demo, then drafts the follow-up while the call is still warm.",
    description:
      "RS takes notes on every discovery call and demo, then drafts the follow-up while the call is still warm. Bot-free AI meeting notes for sales teams.",
    changes: [
      {
        title: "Stay in the conversation",
        text: "No typing while the buyer talks. You listen, ask the next question and catch the pause that matters.",
      },
      {
        title: "Follow-ups in minutes",
        text: "A follow-up email with next steps is drafted in your voice before you hang up.",
      },
      {
        title: "Your CRM stays current",
        text: "Budget, timeline and decision makers land in the right fields without copy and paste.",
      },
    ],
    template: {
      name: "Discovery call",
      fields: [
        ["Pain", "Reps lose a day a week to notes"],
        ["Budget", "Approved for this quarter"],
        ["Next step", "Security review on Thursday"],
      ],
    },
    quote: "Our reps stopped apologising for typing. Calls feel like conversations again.",
    author: "Lena Brooks, Head of Sales at Northfield",
  },
  {
    slug: "recruiting",
    picture: "recruiting",
    color: "#7db8ff",
    name: "Recruiting",
    audience: "For recruiters",
    title: "Give every candidate your full attention.",
    text: "Interview without a notepad. RS writes a fair, structured scorecard from every conversation, in person or online.",
    description:
      "Interview without a notepad. RS writes a fair, structured scorecard from every conversation, in person or online, so every candidate gets your focus.",
    changes: [
      {
        title: "Look at the person, not the screen",
        text: "Candidates feel heard when you are not typing. RS keeps the record for you.",
      },
      {
        title: "Scorecards that match",
        text: "Every interview fills the same fields, so the debrief compares like with like.",
      },
      {
        title: "Fewer lost details",
        text: "Salary range, notice period and start date are pulled out and kept with the candidate.",
      },
    ],
    template: {
      name: "Interview",
      fields: [
        ["Strengths", "Clear thinking, strong portfolio"],
        ["Concerns", "Has not led a team yet"],
        ["Next step", "Panel round next week"],
      ],
    },
    quote: "Hiring managers read the notes before the debrief now. That never happened before.",
    author: "Priya Nair, Talent Lead at Brightlane",
  },
  {
    slug: "founders",
    picture: "founders",
    color: "#5ad1ff",
    name: "Founders",
    audience: "For founders and executives",
    title: "Every investor, customer and hire, remembered.",
    text: "You talk to more people in a week than most teams do in a month. RS keeps track so you do not have to.",
    description:
      "You talk to more people in a week than most teams do in a month. RS remembers every investor, customer and hire conversation so you do not have to.",
    changes: [
      {
        title: "One memory for every meeting",
        text: "Ask what a customer said in March and get the answer with the date and the speaker.",
      },
      {
        title: "Board prep in minutes",
        text: "Pull the key decisions and open questions from a month of calls into one summary.",
      },
      {
        title: "Works away from the desk",
        text: "Coffee meetings, phone calls and walks count too. Record from your phone.",
      },
    ],
    template: {
      name: "Investor update",
      fields: [
        ["Raised", "Questions on burn and hiring plan"],
        ["Asked for", "Monthly metrics by email"],
        ["Follow up", "Send the deck by Friday"],
      ],
    },
    quote: "I used to lose half of what happened in back-to-back meetings. Now I just ask.",
    author: "Tom Adeyemi, Founder of Kestrel Labs",
  },
  {
    slug: "customer-success",
    picture: "success",
    color: "#4f86f7",
    name: "Customer success",
    audience: "For customer success teams",
    title: "Know every account, even the ones you just inherited.",
    text: "Check-ins, renewals and escalations, all written down and searchable by anyone on the team.",
    description:
      "Check-ins, renewals and escalations, all written down and searchable by anyone on the team. Know every account, even the ones you just inherited this week.",
    changes: [
      {
        title: "Hand-overs without gaps",
        text: "A new account owner can read the whole history in ten minutes, not ten calls.",
      },
      { title: "Spot risk early", text: "Complaints and churn signals are flagged in the summary so nothing slips." },
      { title: "Share with product", text: "Send the exact words of a customer to the product team with one link." },
    ],
    template: {
      name: "Quarterly check-in",
      fields: [
        ["Health", "Happy, but onboarding was slow"],
        ["Risk", "Champion is leaving in May"],
        ["Next step", "Meet the new admin"],
      ],
    },
    quote: "Renewal calls are easier when you can quote what the customer said six months ago.",
    author: "Maya Ortiz, CS Director at Fieldnote",
  },
  {
    slug: "managers",
    picture: "managers",
    color: "#9cc8ff",
    name: "Managers",
    audience: "For managers and team leads",
    title: "Better one-to-ones, with the follow-through built in.",
    text: "RS keeps track of what you agreed with each person, so the next conversation starts where the last one ended.",
    description:
      "RS keeps track of what you agreed with each person, so the next one-to-one starts where the last one ended. Better meetings, follow-through built in.",
    changes: [
      {
        title: "Be present in one-to-ones",
        text: "Give your report your full attention. The notes and actions are written for you.",
      },
      { title: "Actions that do not vanish", text: "Every promise is listed with an owner and checked off next time." },
      { title: "Stand-ups in a paragraph", text: "Long team calls become a short summary anyone can read later." },
    ],
    template: {
      name: "One-to-one",
      fields: [
        ["Wins", "Shipped the billing page early"],
        ["Blockers", "Waiting on design review"],
        ["Agreed", "Pair on the API plan"],
      ],
    },
    quote: "My one-to-ones finally have a memory. People notice when you remember.",
    author: "Daniel Kim, Engineering Manager at Pinewood",
  },
  {
    slug: "product-teams",
    picture: "product",
    color: "#1b3f99",
    name: "Product teams",
    audience: "For product and engineering",
    title: "Hear the customer, not your own notes.",
    text: "User interviews, design reviews and planning calls turn into clear decisions and searchable quotes.",
    description:
      "User interviews, design reviews and planning calls turn into clear decisions and searchable quotes. Hear the customer, not your own notes, with RS.",
    changes: [
      {
        title: "Research you can search",
        text: "Find every time a customer mentioned exports, across months of interviews.",
      },
      {
        title: "Decisions written down",
        text: "Planning calls end with a list of decisions, owners and open questions.",
      },
      {
        title: "Hand it to your agents",
        text: "Your AI tools can read meeting memory over MCP and stop asking for context.",
      },
    ],
    template: {
      name: "User interview",
      fields: [
        ["Job to be done", "Share notes with a client fast"],
        ["Quote", "I copy it into three tools today"],
        ["Idea", "One-click share link"],
      ],
    },
    quote: "We tag every interview now. Roadmap debates start with real quotes.",
    author: "Sara Lind, Product Lead at Tidewater",
  },
];

export const otherMeetings = [
  "Board meetings",
  "Design reviews",
  "Client calls",
  "Standups",
  "Lectures",
  "Podcasts",
  "Workshops",
  "Town halls",
];
