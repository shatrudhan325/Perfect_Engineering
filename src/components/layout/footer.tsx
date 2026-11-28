import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { Photo } from "@/components/shared/photo";
import { ProfileLink } from "@/components/shared/primitives";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="Perfect Engineering home">
              <Photo asset="perfect-engineering-white-wordmark" sizes="210px" alt="" />
            </Link>
            <p>Industrial steel fabrication, structural erection and engineering solutions.</p>
            <ProfileLink className="footer-download" />
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {services.slice(0, 5).map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.shortTitle}</Link></li>)}
              <li><Link href="/services">All services</Link></li>
            </ul>
          </div>
          <div>
            <h2>Industries</h2>
            <ul>{industries.map((industry) => <li key={industry.slug}><Link href={`/industries/${industry.slug}`}>{industry.title}</Link></li>)}</ul>
          </div>
          <div className="footer-contact">
            <h2>Contact</h2>
            <address>
              <Link href="/contact#location"><MapPin size={17} aria-hidden /> <span>{company.address}</span></Link>
              <a href={`tel:${company.phoneUri}`}><Phone size={16} aria-hidden /> {company.phone}</a>
              <a href={`mailto:${company.email}`}><Mail size={16} aria-hidden /> {company.email}</a>
            </address>
          </div>
        </div>
        <nav className="footer-quick" aria-label="Footer navigation">
          <Link href="/about">About us</Link>
          <Link href="/projects">Project portfolio</Link>
          <Link href="/equipment">Equipment</Link>
          <Link href="/safety-quality">Safety &amp; quality</Link>
          <Link href="/clients">Clients</Link>
          <Link href="/gallery">Photo gallery</Link>
        </nav>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Perfect Engineering.</p>
          <div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms and Conditions</Link></div>
        </div>
      </div>
    </footer>
  );
}
