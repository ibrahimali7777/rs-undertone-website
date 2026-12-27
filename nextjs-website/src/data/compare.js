export const contenders = [
  { name: "RS", text: "Records on your device" },
  { name: "Meeting bots", text: "A recorder joins the call" },
  { name: "Notes by hand", text: "Someone types all call" },
];

/** For RS, meeting bots and notes by hand: true is a tick, false a dash, or a short text. */
export const comparison = [
  ["No extra guest in the call", true, false, true],
  ["Works for in-person meetings", true, false, true],
  ["Works for phone calls", true, false, true],
  ["Any participant can record", true, "Host only", true],
  ["Notes ready when the call ends", true, true, false],
  ["Search across every meeting", true, true, false],
  ["Ask questions across calls", true, "Some", false],
  ["People talk freely", true, "Less", true],
];
export const totals = ["8 of 8", "2 of 8", "5 of 8"];

/** One call, minute by minute. */
export const sameCall = [
  {
    minute: "00:00",
    bot: "A recorder joins as a guest. Someone stops to ask who invited it.",
    rs: "The call starts. Nothing new is in the room to explain.",
  },
  {
    minute: "00:05",
    bot: "People pick careful words, and the client holds the real problem back.",
    rs: "People talk the way they normally do, so the real problem comes up.",
  },
  {
    minute: "00:28",
    bot: "The host exports a long transcript and starts cleaning it up.",
    rs: "The summary and action items are already written.",
  },
  {
    minute: "00:31",
    bot: "The follow-up goes out the next morning, if nobody forgets.",
    rs: "The follow-up is sent before the next meeting starts.",
  },
];

export const reasons = [
  {
    icon: "person",
    title: "Nobody new in the room",
    text: "Clients stop asking who the bot is. Calls start on time and stay relaxed.",
  },
  {
    icon: "pin",
    title: "Works where you talk",
    text: "Online, in person or on the phone. One tool covers every kind of meeting.",
  },
  {
    icon: "lockKey",
    title: "Your words stay yours",
    text: "Recorded on your device, encrypted, and never used to train AI models.",
  },
];

export const switchingQuestions = [
  {
    question: "Can I bring notes from my old notetaker?",
    answer: "Yes. Upload past recordings and RS writes notes in your templates, so your history stays in one place.",
  },
  {
    question: "Is it as accurate as a bot?",
    answer:
      "It hears what you hear, so quality is the same or better, and it does not miss meetings a bot could not join.",
  },
  {
    question: "Can I run both for a while?",
    answer: "Sure. Many teams try RS on the Free plan for a week before they switch the whole team.",
  },
];
