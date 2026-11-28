import type { ImageKey } from "./images";

export type Industry = {
  slug: string;
  title: string;
  description: string;
  overview: string;
  status: "documented" | "listed";
  icon: "flask" | "flame" | "factory" | "sun" | "utensils" | "zap";
  image?: ImageKey;
  scope?: string[];
};

export const industries: Industry[] = [
  {
    slug: "distillery-ethanol", title: "Distillery and Ethanol", status: "documented", icon: "flask",
    description: "Process equipment erection, tank fabrication, piping and ducting for distillery facilities.",
    overview: "The company profile documents work for molasses-based and grain-based facilities covering process sections, equipment erection and fabrication of fermentation, receiver and storage tanks.",
    image: "process-vessels-and-piping", scope: ["Liquefaction and fermentation", "Distillation, evaporation and MSDH sections", "Tank fabrication and process pipework"],
  },
  {
    slug: "boilers", title: "Boilers", status: "documented", icon: "flame",
    description: "Equipment erection and related structural, ducting and hot oil piping work.",
    overview: "The company profile records thermic fluid heater work and lists Thermopac erection alongside structural, ducting and hot oil piping work.",
    image: "thermic-fluid-heater", scope: ["Thermic fluid heater erection", "Thermopac equipment erection", "Supporting steelwork, ducting and hot oil piping"],
  },
  {
    slug: "sugar-industry", title: "Sugar Industry", status: "documented", icon: "factory",
    description: "Sugar house maintenance, structural steelwork and silo grader fabrication and erection.",
    overview: "The sugar industry work summary covers sugar house maintenance, MS structural fabrication and erection, and silo grader work.",
    image: "sugar-house-equipment", scope: ["Sugar house maintenance", "MS structure fabrication and erection", "Silo grader fabrication and erection"],
  },
  {
    slug: "solar", title: "Solar", status: "listed", icon: "sun",
    description: "A solution category listed in the Perfect Engineering company profile.",
    overview: "Solar appears among the company profile’s six industry categories. Share your requirements with our team to discuss the proposed scope.",
  },
  {
    slug: "food-and-beverage", title: "Food and Beverage", status: "listed", icon: "utensils",
    description: "A solution category listed in the Perfect Engineering company profile.",
    overview: "Food and beverage appears among the company profile’s six industry categories. Contact the team to review the requirements of your facility.",
  },
  {
    slug: "substation-automation", title: "Substation Automation", status: "listed", icon: "zap",
    description: "A solution category listed in the Perfect Engineering company profile.",
    overview: "Substation automation appears among the company profile’s six industry categories. The team can discuss your proposed scope and confirm where it can support the project.",
  },
];
