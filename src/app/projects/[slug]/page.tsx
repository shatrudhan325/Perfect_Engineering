import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { industries } from "@/data/industries";
import { getImage } from "@/data/images";
import { IndustrySites } from "@/components/shared/detail";
import { Photo } from "@/components/shared/photo";
import { CheckList, PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => projects.find((project) => project.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props) {
  const project = find((await params).slug);
  if (!project) return {};
  return pageMetadata(project.seoTitle, project.seoDescription, `/projects/${project.slug}`, project.coverImage);
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  const industry = industries.find((entry) => entry.slug === project.industry);
  const crumbs = [{ label: "Projects", href: "/projects" }, { label: project.name, href: `/projects/${project.slug}` }];
  const photo = getImage(project.coverImage);

  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title={project.name} label="Project site" description={project.location} crumbs={crumbs} />
      <section className="section"><div className="wrap">
        <div className="project-detail">
          <figure>
            <Photo asset={project.coverImage} sizes="(max-width: 820px) 92vw, 660px" fetchPriority="high" />
            <figcaption>
              {photo.caption} · Company profile, p. {project.sourcePage}
              {photo.verificationStatus === "duplicate-brochure-photo-attribution-pending" &&
                <p>This photograph appears under two site names in the profile. Its location is pending confirmation.</p>}
            </figcaption>
          </figure>
          <dl className="project-facts">
            <div><dt>Location</dt><dd>{project.location}{project.location === project.country ? "" : `, ${project.country}`}</dd></div>
            <div><dt>Industry</dt><dd><Link href={`/industries/${project.industry}`}>{industry?.title}</Link></dd></div>
            <div><dt>Plant type</dt><dd>{project.plantType}</dd></div>
            <div><dt>Profile-listed facility capacity</dt><dd>{project.capacity}</dd></div>
          </dl>
        </div>
        <div className="project-overview">
          <SectionHeading label="Company profile listing" title="Project overview" description={project.description} />
          {project.reviewNote && <p className="project-review-note">{project.reviewNote}</p>}
          {project.scopeOfWork?.length ? <article className="detail-box"><h3>Confirmed scope of work</h3><CheckList entries={project.scopeOfWork} /></article> : null}
        </div>
      </div></section>
      <IndustrySites industry={project.industry} exclude={project.slug} />
      <QuoteCTA industry={project.industry} />
    </>
  );
}
