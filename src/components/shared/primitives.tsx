import type { ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronRight, Download, Mail, Phone } from "lucide-react";
import { company } from "@/data/company";
import type { ImageKey } from "@/data/images";
import { Button } from "@/components/ui/button";
import { Photo } from "./photo";

export const breadcrumbRoot = { label: "Home", href: "/" };
export type BreadcrumbItem = { label: string; href: string };

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span aria-hidden="true" />{children}</p>;
}

export function ProfileLink({ className }: { className?: string }) {
  return <a className={className} href={company.profile} download><Download size={16} aria-hidden /> <span>Download Company Profile</span></a>;
}

export function Breadcrumbs({ crumbs }: { crumbs: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {[breadcrumbRoot, ...crumbs].map((crumb, index, all) => (
          <li key={crumb.href}>
            {index > 0 && <ChevronRight size={13} aria-hidden />}
            {index === all.length - 1
              ? <span aria-current="page">{crumb.label}</span>
              : <Link href={crumb.href}>{crumb.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageIntro({ title, label, description, crumbs, image }: {
  title: string; label?: string; description?: string; crumbs: BreadcrumbItem[]; image?: ImageKey;
}) {
  return (
    <section className={`page-intro blueprint ${image ? "page-intro-with-image" : ""}`}>
      {image && <div className="page-intro-image"><Photo asset={image} sizes="(max-width: 750px) 100vw, 55vw" fill loading="eager" fetchPriority="high" /></div>}
      <div className="wrap page-intro-inner">
        <Breadcrumbs crumbs={crumbs} />
        {label && <Eyebrow>{label}</Eyebrow>}
        <h1>{title}</h1>
        {description && <p className="page-intro-copy">{description}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({ label, title, description, action }: {
  label: string; title: string; description?: string; action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="section-action">{action}</div>}
    </div>
  );
}

export function CheckList({ entries }: { entries: readonly string[] }) {
  return <ul className="check-list">{entries.map((item) => <li key={item}><Check size={17} aria-hidden /><span>{item}</span></li>)}</ul>;
}

export function QuoteCTA({ service, industry, context }: { service?: string; industry?: string; context?: string }) {
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (industry) params.set("industry", industry);
  const href = params.size ? `/request-quote?${params}` : "/request-quote";

  return (
    <section className="quote-cta blueprint">
      <div className="wrap quote-cta-inner">
        <div>
          <Eyebrow>Business enquiries</Eyebrow>
          <h2>Let&apos;s Build Your Next Industrial Project.</h2>
          <p>{context ?? "Connect with Perfect Engineering to discuss your fabrication, erection and industrial engineering requirements."}</p>
        </div>
        <div className="quote-cta-actions">
          <Button asChild><Link href={href}>Request a Quote</Link></Button>
          <Button asChild variant="light"><a href={`tel:${company.phoneUri}`}><Phone size={17} aria-hidden /> Call Our Team</a></Button>
          <a className="quiet-on-dark" href={`mailto:${company.email}`}><Mail size={16} aria-hidden /> Send an Email</a>
        </div>
      </div>
    </section>
  );
}
