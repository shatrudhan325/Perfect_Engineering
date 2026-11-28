import Link from "next/link";
import { Building2, Factory, Flame, FlaskConical, MapPin, Sun, Utensils, Zap } from "lucide-react";
import { type Industry, industries } from "@/data/industries";
import { type Project } from "@/data/projects";
import { type Service } from "@/data/services";
import { clients } from "@/data/media";
import { Photo } from "./photo";

const tileSizes = "(max-width: 620px) 95vw, (max-width: 960px) 48vw, 390px";
const industryIcons = { flask: FlaskConical, flame: Flame, factory: Factory, sun: Sun, utensils: Utensils, zap: Zap };

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <Link href={`/services/${service.slug}`} prefetch={false}>
        <div className="service-image"><Photo asset={service.image} sizes={tileSizes} fill /></div>
        <div className="service-body">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span className="card-label" aria-hidden="true">View service</span>
        </div>
      </Link>
    </article>
  );
}

export function IndustryCard({ industry }: { industry: Industry }) {
  const Icon = industryIcons[industry.icon];
  return (
    <article className="industry-card">
      <Link href={`/industries/${industry.slug}`} prefetch={false}>
        <div className="industry-icon"><Icon size={24} strokeWidth={1.7} aria-hidden /></div>
        <div>
          <span className="industry-status">{industry.status === "documented" ? "Documented work" : "Profile-listed category"}</span>
          <h3>{industry.title}</h3>
          <p>{industry.description}</p>
        </div>
      </Link>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const industry = industries.find((item) => item.slug === project.industry);
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} prefetch={false}>
        <div className="project-image"><Photo asset={project.coverImage} sizes={tileSizes} fill /></div>
        <div className="project-card-content">
          <p className="project-industry"><Building2 size={15} aria-hidden />{industry?.title}</p>
          <h3>{project.name}</h3>
          <p className="project-location"><MapPin size={15} aria-hidden />{project.location}{project.country !== project.location ? `, ${project.country}` : ""}</p>
          <div className="project-card-footer"><span>{project.capacity}</span><span className="card-label" aria-hidden="true">Details</span></div>
        </div>
      </Link>
    </article>
  );
}

export function ClientGrid() {
  return (
    <ul className="client-grid">
      {clients.map((client) => (
        <li key={client.image}>
          <Photo asset={client.image} sizes="(max-width: 620px) 38vw, 200px" alt="" />
          <span>{client.name}</span>
        </li>
      ))}
    </ul>
  );
}
