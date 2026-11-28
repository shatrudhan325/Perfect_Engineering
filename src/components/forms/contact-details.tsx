import Link from "next/link";
import { Mail, MapPin, Phone, UserRound } from "lucide-react";
import { company } from "@/data/company";
import { Button } from "@/components/ui/button";

function verifiedMap() {
  const input = process.env.VERIFIED_MAP_EMBED_URL;
  if (!input) return undefined;
  try {
    const url = new URL(input);
    if (url.protocol === "https:" && ["www.google.com", "maps.google.com"].includes(url.hostname) &&
        !url.port && !url.username && !url.password && url.pathname === "/maps/embed") return url.href;
  } catch {}
  return undefined;
}

export function ContactDetails({ quote = false }: { quote?: boolean }) {
  const map = verifiedMap();
  return (
    <aside className="contact-details" id="location">
      <h2>{quote ? "Discuss your project" : "Contact details"}</h2>
      <dl>
        <div><dt><UserRound size={21} aria-hidden />Contact person</dt><dd>{company.contactPerson}</dd></div>
        <div><dt><Phone size={21} aria-hidden />Phone</dt><dd><a href={`tel:${company.phoneUri}`}>{company.phone}</a></dd></div>
        <div><dt><Mail size={21} aria-hidden />Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
        <div><dt><MapPin size={21} aria-hidden />Address</dt><dd><address>{company.address}</address></dd></div>
      </dl>
      {map && !quote && <details className="map-panel"><summary>View company location map</summary><iframe src={map} title="Perfect Engineering location" referrerPolicy="strict-origin-when-cross-origin" loading="lazy" allowFullScreen /></details>}
      {!quote && <Button asChild variant="light"><Link href="/request-quote">Request a Quote</Link></Button>}
    </aside>
  );
}
