import { termsSections } from "@/data/legal";
import { LegalPage } from "@/components/shared/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Terms and Conditions", "Read Perfect Engineering’s website terms covering information, enquiries, project descriptions and third-party materials.", "/terms");

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" path="/terms" sections={termsSections} />;
}
