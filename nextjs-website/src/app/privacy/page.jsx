import LegalPage from "@/components/layout/LegalPage";
import { privacyParts } from "@/data/legal";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Privacy policy | RS bot-free AI meeting notetaker",
  "Sample privacy policy for the RS template. Replace this text with your own policy on what you collect, why you keep it and how to delete it.",
);

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" parts={privacyParts} />;
}
