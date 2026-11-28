import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import manifest from "../src/data/image-manifest.json";
import { industries } from "../src/data/industries";
import { clients, equipment, gallery } from "../src/data/media";
import { projects } from "../src/data/projects";
import { services } from "../src/data/services";
import { defaultFilters, filterProjects, readFilters } from "../src/lib/project-filters";

test("all named projects have unique slugs and preserved brochure photographs", () => {
  assert.equal(projects.length, 14);
  assert.equal(new Set(projects.map(({ slug }) => slug)).size, 14);
  for (const { slug, coverImage, sourcePage } of projects) {
    assert.equal(slug, coverImage);
    assert.equal(manifest[coverImage].sourcePage, sourcePage);
  }
});

test("all displayed images and separately preserved originals exist", () => {
  for (const asset of Object.values(manifest)) {
    assert.ok(existsSync(asset.original), asset.original);
    if (asset.filename) assert.ok(existsSync(`public${asset.filename}`), asset.filename);
  }
  for (const { image } of [...gallery, ...equipment, ...clients, ...services]) assert.ok(manifest[image].filename);
  for (const { image, status } of industries) {
    if (status === "listed") assert.equal(image, undefined);
  }
  assert.equal(manifest["unverified-client-mark"].filename, null);
});

test("project filters search across fields, combine, sort and validate URL values", () => {
  assert.equal(filterProjects(defaultFilters).length, 14);
  assert.equal(filterProjects({ ...defaultFilters, q: "Dalmia 150" }).length, 1);
  assert.equal(filterProjects({ ...defaultFilters, location: "Nepal" })[0].slug, "himalayan-distillery");
  assert.equal(filterProjects({ ...defaultFilters, industry: "boilers", plant: "Grain-based" }).length, 0);
  assert.equal(filterProjects({ ...defaultFilters, sort: "az" })[0].slug, "dalmia-bharat-sugar");
  assert.deepEqual(readFilters(new URLSearchParams({ industry: "unknown", view: "list" })), { ...defaultFilters, view: "list" });
});
