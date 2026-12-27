export const promises = [
  { value: "0", text: "bots, guests or strangers added to your calls." },
  { value: "256-bit", text: "encryption for every recording, in transit and at rest." },
  { value: "0", text: "recordings used to train AI models, ours or anyone’s." },
];

/** The way of one recording. `locked` steps show scrambled letters. */
export const encryptionSteps = [
  {
    short: "Device",
    title: "Recorded on your device",
    text: "Audio is captured by the app on your own computer. No bot joins the call and nothing is streamed to a third party.",
    where: "On your laptop",
    facts: ["Local capture", "No bot in the call"],
  },
  {
    short: "Transit",
    title: "Encrypted on the way",
    text: "Before anything leaves your device it is sealed with TLS 1.3. On the network it is only noise.",
    where: "On the network",
    facts: ["TLS 1.3", "Forward secrecy"],
    locked: true,
  },
  {
    short: "Storage",
    title: "Encrypted at rest",
    text: "Recordings and notes are stored with AES 256-bit encryption. Keys are kept apart from the data.",
    where: "In storage",
    facts: ["AES-256", "Keys stored separately"],
    locked: true,
  },
  {
    short: "You",
    title: "Opened only by you",
    text: "Notes are decrypted for you and the people you share with. Admins decide who that is.",
    where: "In your workspace",
    facts: ["Roles and sharing", "Delete within 30 days"],
  },
];
export const encryptedNote = [
  ["Meeting", "Quarterly renewal call"],
  ["Decision", "Move to the annual plan"],
  ["Next step", "Send the contract on Friday"],
];

export const retentionChoices = [
  { name: "30 days", result: "Kept for 30 days, then removed for you" },
  { name: "1 year", result: "Kept for one year, then removed for you" },
  { name: "Forever", result: "Kept until you choose to delete it" },
];

export const commitments = [
  {
    icon: "eyeOff",
    title: "Never used for training",
    text: "Your recordings and notes are not used to train any AI model.",
  },
  {
    icon: "lock",
    title: "Encrypted everywhere",
    text: "Data is encrypted between your device and our servers, and while stored.",
  },
  {
    icon: "clock",
    title: "You choose retention",
    text: "Keep recordings for 30 days, a year or forever. Change it any time.",
  },
  {
    icon: "chat",
    title: "Consent made easy",
    text: "A one-tap reminder helps you tell people the call is being recorded.",
  },
  { icon: "people", title: "Roles and sharing", text: "Admins decide who can see, share and export notes." },
  {
    icon: "trash",
    title: "Delete means delete",
    text: "Remove a meeting and it is gone from our systems within 30 days.",
  },
];

export const securityQuestions = [
  {
    question: "Where is the audio recorded?",
    answer:
      "On your own device, through the browser extension or desktop app. Nothing joins the call on our side, so there is no extra participant to secure.",
  },
  {
    question: "Who can see my notes?",
    answer: "Only you, until you share them. On the Team plan, admins set who can view, share and export.",
  },
  {
    question: "Do I need consent to record?",
    answer:
      "Rules differ by country and state, and in many places everyone on the call must agree. RS shows a reminder before you start so you can let people know.",
  },
  {
    question: "Can I delete everything?",
    answer:
      "Yes. Delete a single meeting or your whole workspace from settings. Deleted data leaves our systems within 30 days.",
  },
];
