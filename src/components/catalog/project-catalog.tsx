"use client";

import { LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ProjectCard } from "@/components/shared/cards";
import { Button } from "@/components/ui/button";
import { industries } from "@/data/industries";
import { defaultFilters, filterProjects, locations, plantTypes, projectIndustries, readFilters, type ProjectFilters } from "@/lib/project-filters";

export function ProjectCatalog() {
  const [filters, setFilters] = useState(defaultFilters);
  useEffect(() => {
    const restore = () => setFilters(readFilters(new URLSearchParams(window.location.search)));
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function apply(filtersToApply: ProjectFilters) {
    setFilters(filtersToApply);
    const params = new URLSearchParams(window.location.search);
    for (const key of Object.keys(defaultFilters) as (keyof ProjectFilters)[]) {
      if (filtersToApply[key] === defaultFilters[key]) params.delete(key);
      else params.set(key, filtersToApply[key]);
    }
    const search = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`);
  }

  const matched = filterProjects(filters);
  const filtered = Object.keys(defaultFilters).some((key) => {
    const filter = key as keyof ProjectFilters;
    return filter !== "view" && filters[filter] !== defaultFilters[filter];
  });

  return (
    <>
      <div className="filter-panel" aria-label="Project filters">
        <label className="filter-search">Search projects
          <div className="search-field"><Search size={18} aria-hidden />
            <input type="search" placeholder="Project, capacity or location" maxLength={120} value={filters.q}
              onChange={(event) => apply({ ...filters, q: event.target.value })} />
          </div>
        </label>
        <label>Industry
          <select value={filters.industry} onChange={(event) => apply({ ...filters, industry: event.target.value })}>
            <option value="">All industries</option>
            {industries.filter((industry) => projectIndustries.some((slug) => industry.slug === slug)).map((industry) => <option key={industry.slug} value={industry.slug}>{industry.title}</option>)}
          </select>
        </label>
        <label>Location
          <select value={filters.location} onChange={(event) => apply({ ...filters, location: event.target.value })}>
            <option value="">All locations</option>
            {locations.map((location) => <option key={location}>{location}</option>)}
          </select>
        </label>
        <label>Plant type
          <select value={filters.plant} onChange={(event) => apply({ ...filters, plant: event.target.value })}>
            <option value="">All plant types</option>
            {plantTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label>Sort by
          <select value={filters.sort} onChange={(event) => apply({ ...filters, sort: event.target.value })}>
            <option value="">Profile order</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
          </select>
        </label>
      </div>
      <div className="results-bar">
        <p role="status">{matched.length} {matched.length === 1 ? "project" : "projects"}</p>
        {filtered && <button type="button" className="reset-button" onClick={() => apply({ ...defaultFilters, view: filters.view })}><X size={16} aria-hidden /> Reset filters</button>}
        <div className="view-buttons" role="group" aria-label="Display options">
          <button type="button" className="icon-control" aria-label="Grid view" aria-pressed={filters.view === "grid"} onClick={() => apply({ ...filters, view: "grid" })}><LayoutGrid size={19} aria-hidden /></button>
          <button type="button" className="icon-control" aria-label="List view" aria-pressed={filters.view === "list"} onClick={() => apply({ ...filters, view: "list" })}><List size={21} aria-hidden /></button>
        </div>
      </div>
      {matched.length ? (
        <div className={`project-grid ${filters.view === "list" ? "project-list" : ""}`}>
          {matched.map((project) => <ProjectCard project={project} key={project.id} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No projects match these filters</h3>
          <p>Try another search term or clear the filters to view all project sites.</p>
          <Button variant="outline" onClick={() => apply({ ...defaultFilters, view: filters.view })}>Clear filters</Button>
        </div>
      )}
    </>
  );
}
