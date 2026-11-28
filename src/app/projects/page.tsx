import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/shared/cards";
import { ProjectCatalog } from "@/components/catalog/project-catalog";
import { PageIntro, QuoteCTA, SectionHeading } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Projects", href: "/projects" }];
export const metadata = pageMetadata("Industrial Project Portfolio", "Search all 14 industrial work sites listed by Perfect Engineering in India and Nepal, including distillery, ethanol and thermic fluid heater projects.", "/projects", "multi-bay-steel-frame");

export default function ProjectsPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Industrial project portfolio." label="Our work" description="Explore the industrial facilities listed in our company profile across India and Nepal." crumbs={crumbs} image="multi-bay-steel-frame" />
      <section className="section section-soft"><div className="wrap">
        <SectionHeading label="Featured projects" title="Selected industrial sites" />
        <div className="project-grid">{featuredProjects.map((project) => <ProjectCard project={project} key={project.id} />)}</div>
      </div></section>
      <section className="section" id="project-directory"><div className="wrap">
        <SectionHeading label="Project directory" title="Browse all project sites" description="Capacities shown are for the listed facilities." />
        <ProjectCatalog />
      </div></section>
      <QuoteCTA />
    </>
  );
}
