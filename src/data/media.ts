import type { ImageKey } from "./images";

export const categories = [
  "Steel Fabrication", "Tank Fabrication", "Structural Erection", "Industrial Piping",
  "Equipment Installation", "Industrial Construction",
] as const;
type GalleryCategory = (typeof categories)[number];

export type MediaItem = {
  image: ImageKey;
  category: string;
  title?: string;
  description?: string;
};

const galleryEntries: [ImageKey, GalleryCategory][] = [
  ["steel-tank-with-guardrail", "Tank Fabrication"],
  ["crane-assisted-steel-erection", "Structural Erection"],
  ["process-piping-assembly", "Industrial Piping"],
  ["structural-steel-welding", "Steel Fabrication"],
  ["equipment-module-lift", "Equipment Installation"],
  ["industrial-building-frame", "Industrial Construction"],
  ["storage-tank-construction", "Tank Fabrication"],
  ["paired-tank-shells", "Tank Fabrication"],
  ["process-pipework-and-access", "Industrial Piping"],
  ["multi-bay-steel-frame", "Industrial Construction"],
  ["structural-steel-members", "Steel Fabrication"],
  ["process-vessels-and-piping", "Industrial Piping"],
  ["night-equipment-lift", "Equipment Installation"],
  ["tank-roof-lift", "Tank Fabrication"],
  ["valves-and-process-lines", "Industrial Piping"],
  ["tank-assembly-lift", "Tank Fabrication"],
  ["cylindrical-tank-fabrication", "Tank Fabrication"],
  ["vessel-support-frame", "Equipment Installation"],
  ["vertical-column-installation", "Equipment Installation"],
  ["hopper-support-structure", "Structural Erection"],
  ["braced-steel-tower", "Structural Erection"],
  ["steel-access-platforms", "Structural Erection"],
];
export const gallery: MediaItem[] = galleryEntries.map(([image, category]) => ({ image, category }));

export const equipmentCategories = ["Welding", "Cutting", "Drilling", "Plate forming"] as const;
type EquipmentCategory = (typeof equipmentCategories)[number];

const equipmentEntries: [ImageKey, EquipmentCategory, string, string][] = [
  ["rectifier-welding-machine", "Welding", "Rectifier welding machine", "Welding equipment listed for fabrication work."],
  ["welding-machines", "Welding", "Welding machines", "Welding equipment and accessories for steel fabrication."],
  ["gas-cutting-torch", "Cutting", "Gas cutting torch", "Torch and accessories for cutting steel in fabrication work."],
  ["hand-drill-machine", "Drilling", "Hand drill machine", "Handheld drill for drilling work on fabricated components."],
  ["magnetic-drill-machine", "Drilling", "Magnetic drill machine", "Magnetic-base drill for work on ferrous steel components."],
  ["bench-drill-machine", "Drilling", "Bench drill machine", "Bench-mounted machine for drilling components."],
  ["pug-cutting-machine", "Cutting", "Pug cutting machine", "Guided cutting equipment for steel plate work."],
  ["plate-rolling-machine", "Plate forming", "20 mm plate rolling machine", "Profile-listed machine for 20 mm thick plate, with associated fabrication tools and tackles."],
];
export const equipment: MediaItem[] = equipmentEntries.map(([image, category, title, description]) => ({ image, category, title, description }));

export const clients: { name: string; image: ImageKey }[] = [
  { name: "Mojj Engineering Systems Ltd.", image: "mojj-engineering-systems" },
  { name: "AWL Agri Business Limited (formerly Adani Wilmar)", image: "adani-wilmar" },
  { name: "Chintamani Engineers, Chikhali Pune", image: "chintamani-engineers" },
  { name: "Urjatherm", image: "urjatherm" },
];
