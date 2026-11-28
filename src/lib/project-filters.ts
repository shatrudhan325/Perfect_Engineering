import { projects } from "@/data/projects";

export const locations = [...new Set(projects.map(({ state }) => state))].sort();
export const plantTypes = [...new Set(projects.map(({ plantType }) => plantType))].sort();
export const projectIndustries = [...new Set(projects.map(({ industry }) => industry))];

export const defaultFilters = { q: "", industry: "", location: "", plant: "", sort: "", view: "grid" };
export type ProjectFilters = typeof defaultFilters;

function allowed(value: string | null, values: readonly string[]) {
  return value && values.includes(value) ? value : "";
}

export function readFilters(params: URLSearchParams): ProjectFilters {
  return {
    q: (params.get("q") ?? "").slice(0, 120),
    industry: allowed(params.get("industry"), projectIndustries),
    location: allowed(params.get("location"), locations),
    plant: allowed(params.get("plant"), plantTypes),
    sort: allowed(params.get("sort"), ["az", "za"]),
    view: params.get("view") === "list" ? "list" : "grid",
  };
}

export function filterProjects(filters: ProjectFilters) {
  const terms = filters.q.trim().toLocaleLowerCase().split(/\s+/);
  const matches = projects.filter((project) => {
    const text = [project.name, project.location, project.country, project.state, project.facility, project.capacity].join(" ").toLocaleLowerCase();
    return terms.every((term) => text.includes(term))
      && (!filters.industry || project.industry === filters.industry)
      && (!filters.location || project.state === filters.location)
      && (!filters.plant || project.plantType === filters.plant);
  });
  if (filters.sort) matches.sort((a, b) => filters.sort === "az" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
  return matches;
}
