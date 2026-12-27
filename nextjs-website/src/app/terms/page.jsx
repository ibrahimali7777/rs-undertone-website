import LegalPage from "@/components/layout/LegalPage";
import { termsParts } from "@/data/legal";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Terms of service | RS bot-free AI meeting notetaker",
  "Sample terms of service for the RS template. Replace this text with your own terms covering accounts, billing, fair use and cancellation.",
);

export default function TermsPage() {
  return <LegalPage title="Terms of service" parts={termsParts} />;
}
