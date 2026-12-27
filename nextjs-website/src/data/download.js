export const apps = [
  {
    icon: "browser",
    systems: "Chrome, Edge and Arc",
    title: "Browser extension",
    text: "For online meetings in any web meeting app.",
    points: ["Starts with one click", "Works in any meeting tab", "Nothing joins the call"],
    button: "Add to browser",
  },
  {
    icon: "desktop",
    systems: "Mac and Windows",
    title: "Desktop app",
    text: "For anything on your computer that makes a sound.",
    points: ["Records any meeting app", "Phone calls through your laptop", "Upload old recordings"],
    button: "Download for desktop",
  },
  {
    icon: "phone",
    systems: "iPhone and Android",
    title: "Phone app",
    text: "For coffee meetings, site visits and calls on speaker.",
    points: ["In-person meetings", "Calls on speaker", "Notes ready before you sit down"],
    button: "Get the phone app",
  },
];

export const requirements = [
  {
    title: "Browser extension",
    text: "A recent version of Chrome, Edge or Arc and 50 MB of free space.",
  },
  {
    title: "Desktop app",
    text: "macOS 13 or later, or Windows 10 or later, with 300 MB of free space.",
  },
  { title: "Phone app", text: "iOS 16 or Android 11 and later. Works on tablets too." },
];

export const downloadQuestions = [
  {
    question: "Is it one account on every device?",
    answer: "Yes. Sign in once on each device and every note lands in the same library.",
  },
  {
    question: "Do I need all three?",
    answer: "No. Most people start with the extension or the desktop app and add the phone app for in-person meetings.",
  },
  {
    question: "Can the extension see my other tabs?",
    answer: "No. It only listens to the meeting tab you choose, and only while you are recording.",
  },
];
