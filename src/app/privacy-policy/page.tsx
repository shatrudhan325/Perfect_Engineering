import { privacySections } from "@/data/legal";
import { LegalPage } from "@/components/shared/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Privacy Policy", "Read how Perfect Engineering handles the contact information submitted with business and quotation enquiries.", "/privacy-policy");

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy" sections={privacySections} />;
}
