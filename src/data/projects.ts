import type { ImageKey } from "./images";

type ProjectIndustry = "distillery-ethanol" | "boilers";
type PlantType = "Molasses-based" | "Grain-based" | "Thermic fluid heater";
type ProjectEntry = {
  slug: ImageKey;
  name: string;
  location: string;
  state: string;
  country: "India" | "Nepal";
  industry: ProjectIndustry;
  plantType: PlantType;
  capacity: string;
  facility: string;
  sourcePage: 7 | 9;
  featured?: true;
  scopeOfWork?: string[];
  reviewNote?: string;
};
export type Project = Omit<ProjectEntry, "featured"> & {
  id: string;
  description: string;
  coverImage: ImageKey;
  images: ImageKey[];
  featured: boolean;
  verificationStatus: "profile-listed";
  seoTitle: string;
  seoDescription: string;
};

const entries: ProjectEntry[] = [
  { slug: "sahyadri-sahkari-sakhar-karkhana", name: "Sahyadri Sahkari Sakhar Karkhana", location: "Yashwantnagar, Karad", state: "Maharashtra", country: "India", industry: "distillery-ethanol", plantType: "Molasses-based", capacity: "100 KLPD", facility: "molasses-based RS, ENA and ethanol plant", sourcePage: 7, featured: true },
  { slug: "dr-patangrao-kadam-sonhira-sskl", name: "Dr. Patangrao Kadam Sonhira SSKL", location: "Vangi, Sangli", state: "Maharashtra", country: "India", industry: "distillery-ethanol", plantType: "Molasses-based", capacity: "75 KLPD", facility: "molasses-based ethanol plant", sourcePage: 7 },
  { slug: "vitthalrao-shinde-sahkari-sakhar-karkhana", name: "Vitthalrao Shinde Sahkari Sakhar Karkhana", location: "Tembhurni, Solapur", state: "Maharashtra", country: "India", industry: "distillery-ethanol", plantType: "Molasses-based", capacity: "150 KLPD RS / 200 KLPD ethanol", facility: "molasses-based RS and ethanol facility", sourcePage: 7 },
  { slug: "dalmia-bharat-sugar", name: "Dalmia Bharat Sugar", location: "Jawaharpur, Uttar Pradesh", state: "Uttar Pradesh", country: "India", industry: "distillery-ethanol", plantType: "Grain-based", capacity: "150 KLPD", facility: "grain-based ethanol plant", sourcePage: 7, featured: true, reviewNote: "The brochure lists 150 KLPD. The operator publishes a separate 200 KLPD grain distillery clearance for Jawaharpur. The unit or project phase referenced in the brochure is pending confirmation." },
  { slug: "modi-biotek", name: "Modi Biotek", location: "Raipur", state: "Chhattisgarh", country: "India", industry: "distillery-ethanol", plantType: "Grain-based", capacity: "130 KLPD", facility: "grain-based ethanol plant", sourcePage: 7 },
  { slug: "pancarbo-biofuels", name: "Pancarbo Biofuels", location: "Punjab", state: "Punjab", country: "India", industry: "distillery-ethanol", plantType: "Grain-based", capacity: "150 KLPD", facility: "grain-based ethanol plant", sourcePage: 7 },
  { slug: "kamakhya-biofuels", name: "Kamakhya Biofuels Private Limited", location: "Guwahati, Assam", state: "Assam", country: "India", industry: "distillery-ethanol", plantType: "Grain-based", capacity: "300 KLPD", facility: "grain-based plant", sourcePage: 9 },
  { slug: "vrudheshwar-sahkari-sakhar-karkhana", name: "Vrudheshwar Sahkari Sakhar Karkhana", location: "Ahmadnagar", state: "Maharashtra", country: "India", industry: "distillery-ethanol", plantType: "Molasses-based", capacity: "140 KLPD RS / 200 KLPD ethanol", facility: "molasses-based RS and ethanol facility", sourcePage: 9 },
  { slug: "yashraj-ethanol-processing-plant", name: "Yashraj Ethanol Processing Plant", location: "Limb, Satara", state: "Maharashtra", country: "India", industry: "distillery-ethanol", plantType: "Molasses-based", capacity: "100 KLPD", facility: "molasses-based plant", sourcePage: 9 },
  { slug: "ytt-industries", name: "YTT Industries Pvt. Ltd.", location: "Badau, Uttar Pradesh", state: "Uttar Pradesh", country: "India", industry: "distillery-ethanol", plantType: "Grain-based", capacity: "130 KLPD", facility: "grain-based plant", sourcePage: 9 },
  { slug: "himalayan-distillery", name: "Himalayan Distillery Limited", location: "Nepal", state: "Nepal", country: "Nepal", industry: "distillery-ethanol", plantType: "Grain-based", capacity: "25 KLPD", facility: "grain-based ENA plant", sourcePage: 9, reviewNote: "The brochure lists 25 KLPD. Himalayan Distillery describes a 30 KLPD distillation plant. The unit or project phase referenced in the brochure is pending confirmation." },
  { slug: "vinati-organics", name: "Vinati Organics", location: "Lote, Chiplun", state: "Maharashtra", country: "India", industry: "boilers", plantType: "Thermic fluid heater", capacity: "10 million kcal/hr", facility: "thermic fluid heater", sourcePage: 9, featured: true },
  { slug: "veeral-organics", name: "Veeral Organics", location: "Mahad", state: "Maharashtra", country: "India", industry: "boilers", plantType: "Thermic fluid heater", capacity: "10 million kcal/hr", facility: "thermic fluid heater", sourcePage: 9 },
  { slug: "deepak-novachem", name: "Deepak Novachem", location: "Lote", state: "Maharashtra", country: "India", industry: "boilers", plantType: "Thermic fluid heater", capacity: "2 million kcal/hr", facility: "thermic fluid heater", sourcePage: 9 },
];

export const projects: Project[] = entries.map((entry) => ({
  ...entry,
  id: entry.slug,
  featured: entry.featured ?? false,
  coverImage: entry.slug,
  images: [entry.slug],
  description: `The Perfect Engineering company profile lists ${entry.name} in ${entry.location} among the sites where the company worked. It identifies the facility as a ${entry.capacity} ${entry.facility}.`,
  verificationStatus: "profile-listed",
  seoTitle: `${entry.name} · ${entry.location}`,
  seoDescription: `View the ${entry.name} project site in ${entry.location} and details of its ${entry.capacity} ${entry.facility} as listed by Perfect Engineering.`,
}));

export const featuredProjects = projects.filter((project) => project.featured);
