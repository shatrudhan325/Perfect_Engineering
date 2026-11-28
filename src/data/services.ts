import type { ImageKey } from "./images";

type FAQ = { question: string; answer: string };
export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  overview: string;
  image: ImageKey;
  photos: ImageKey[];
  scope: string[];
  capabilities: string[];
  industrySlugs: string[];
  faq: FAQ[];
};

export const services: Service[] = [
  {
    slug: "steel-structure-fabrication", title: "Steel Structure Fabrication", shortTitle: "Steel fabrication",
    description: "Mild steel structures, industrial frameworks and fabricated structural components.",
    overview: "We fabricate steel components and frameworks for industrial applications. Work can cover preparation, fabrication and assembly of mild steel structures to project requirements.",
    image: "structural-steel-members", photos: ["ms-structure-fabrication", "structural-steel-welding"],
    scope: ["MS structure fabrication", "Industrial steel frameworks", "Structural components", "Fabrication and assembly"],
    capabilities: ["Mild steel fabrication", "Framework and component assembly", "Work to project drawings and specifications"],
    industrySlugs: ["distillery-ethanol", "sugar-industry", "boilers"],
    faq: [{ question: "What information helps define a steel fabrication enquiry?", answer: "Share drawings if available, along with the required material, component list, project location and target schedule." }],
  },
  {
    slug: "structural-erection", title: "Structural Erection", shortTitle: "Structural erection",
    description: "On-site assembly and crane-assisted erection of industrial steel structures.",
    overview: "We erect structural steel components and industrial support frameworks on site. The scope is developed around the structure, site conditions and agreed installation requirements.",
    image: "crane-assisted-steel-erection", photos: ["braced-steel-tower", "steel-access-platforms"],
    scope: ["On-site steel structure erection", "Equipment support structures", "Crane-assisted installation", "Industrial structural assembly"],
    capabilities: ["Steel component alignment and assembly", "Equipment support framing", "Coordination around site lifting arrangements"],
    industrySlugs: ["distillery-ethanol", "sugar-industry"],
    faq: [{ question: "Can the erection scope include equipment support steelwork?", answer: "Equipment support structures can be discussed as part of the erection package. Share drawings and site requirements when enquiring." }],
  },
  {
    slug: "tank-fabrication", title: "MS and SS Tank Fabrication", shortTitle: "Tank fabrication",
    description: "Mild and stainless steel tanks for industrial storage and fermentation applications.",
    overview: "The company profile lists bulk molasses and ethanol storage tanks, receiver tanks and stainless steel fermentation tanks among its fabrication work.",
    image: "steel-tank-with-guardrail", photos: ["bulk-molasses-storage-tank", "stainless-fermentation-tanks", "ethanol-receiver-and-storage"],
    scope: ["Bulk molasses storage tanks", "MS storage tanks", "SS fermentation tanks", "Receiver tanks", "Ethanol receiver and storage tanks"],
    capabilities: ["Mild steel and stainless steel fabrication", "Fabrication and erection of fermentation tanks", "Tank and piping interfaces where included in the scope"],
    industrySlugs: ["distillery-ethanol"],
    faq: [{ question: "Can I request a quote for a stainless steel fermentation tank?", answer: "Yes. Include the application, design requirements, material and installation location so the team can review the scope." }],
  },
  {
    slug: "industrial-equipment-erection", title: "Industrial Equipment Erection", shortTitle: "Equipment erection",
    description: "On-site installation of industrial columns, vessels and equipment assemblies.",
    overview: "We support industrial equipment erection across documented distillery and boiler work, including vessels, process sections and associated accessories.",
    image: "vertical-column-installation", photos: ["equipment-module-lift", "dryer-and-accessories"],
    scope: ["Process equipment erection", "Crane-assisted positioning", "Equipment accessories and supports", "Assembly coordination with site teams"],
    capabilities: ["Distillation and evaporation equipment erection", "Dryer and accessory installation", "Coordination of equipment interfaces"],
    industrySlugs: ["distillery-ethanol", "boilers"],
    faq: [{ question: "What site details should I include?", answer: "Include equipment drawings, lifting and access constraints, the project location and any interfaces with existing systems." }],
  },
  {
    slug: "industrial-piping-and-ducting", title: "Industrial Piping and Ducting", shortTitle: "Piping and ducting",
    description: "Industrial MS and SS piping, equipment connections, ducting and hot oil piping.",
    overview: "We undertake piping and ducting associated with industrial equipment. The company profile documents mild and stainless steel piping in distillery works and ducting and hot oil piping in boiler-related work.",
    image: "process-piping-assembly", photos: ["liquefaction-equipment-and-piping", "valves-and-process-lines"],
    scope: ["MS piping", "SS piping", "Industrial process piping", "Equipment piping", "Ducting", "Hot oil piping"],
    capabilities: ["Industrial process pipework", "Fabricated ductwork", "Mechanical interfaces with process and heating equipment"],
    industrySlugs: ["distillery-ethanol", "boilers"],
    faq: [{ question: "What helps the team review piping and ducting work?", answer: "Provide available routing drawings, pipe or duct material requirements, tie-in points and site access constraints." }],
  },
  {
    slug: "boiler-equipment-erection", title: "Boiler Equipment Erection", shortTitle: "Boiler equipment works",
    description: "Thermic fluid heater and Thermopac erection with associated structural and piping work.",
    overview: "Our documented boiler work involves equipment erection, structural work, ducting and hot oil piping for industrial thermal systems.",
    image: "thermic-fluid-heater", photos: ["veeral-organics", "deepak-novachem"],
    scope: ["Thermic fluid heater equipment erection", "Thermopac boiler equipment erection", "Structural work", "Ducting", "Hot oil piping"],
    capabilities: ["Positioning industrial thermal equipment", "Steel equipment supports", "Ducting and hot oil piping interfaces"],
    industrySlugs: ["boilers"],
    faq: [{ question: "Can the erection package include ducting and hot oil piping?", answer: "Yes. The company profile lists structural work, ducting and hot oil piping alongside heater and Thermopac equipment erection." }],
  },
  {
    slug: "sugar-industry-works", title: "Sugar Industry Works", shortTitle: "Sugar industry works",
    description: "Sugar house maintenance, fabrication and erection of structures and silo graders.",
    overview: "Our sugar industry capability combines sugar house maintenance with structural fabrication and erection. The company profile also lists fabrication and erection of silo graders.",
    image: "sugar-house-equipment", photos: ["industrial-building-frame", "structural-steel-members"],
    scope: ["Sugar house maintenance", "MS structure fabrication and erection", "Silo grader fabrication and erection"],
    capabilities: ["Mild steel structures", "Site erection around existing equipment", "Silo grader fabrication and installation"],
    industrySlugs: ["sugar-industry"],
    faq: [{ question: "Can I enquire about sugar house maintenance?", answer: "Yes. Describe the equipment, work area and available maintenance window so the team can review the request." }],
  },
  {
    slug: "distillery-and-ethanol-plant-works", title: "Distillery and Ethanol Plant Works", shortTitle: "Distillery and ethanol works",
    description: "Fabrication, piping and equipment erection across distillery process sections.",
    overview: "The company profile documents work across liquefaction, fermentation, distillation, evaporation and MSDH sections, with fabrication of receiver and storage tanks and erection of dryer accessories.",
    image: "distillery-process-structure", photos: ["stainless-fermentation-tanks", "liquefaction-equipment-and-piping", "dryer-and-accessories"],
    scope: ["Liquefaction section erection and piping", "Fermentation tank fabrication and erection", "Distillation equipment erection", "Evaporation equipment erection", "MSDH section equipment erection", "Receiver and storage tank fabrication", "Dryer and accessories erection", "Silo, cyclone, bag filter and high-speed mixer installation"],
    capabilities: ["Equipment erection and process piping", "MS and SS tank fabrication", "Associated structures and ducting"],
    industrySlugs: ["distillery-ethanol"],
    faq: [{ question: "Can I request a quote for a single process section?", answer: "Yes. Name the process section and describe the fabrication, piping or erection scope you need reviewed." }],
  },
];
