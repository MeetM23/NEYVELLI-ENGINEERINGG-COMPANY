import {
  BadgeCheck,
  Building2,
  ClipboardList,
  Cog,
  Factory,
  Flame,
  Fuel,
  Hammer,
  HardHat,
  Landmark,
  MessageSquare,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

export const serviceDetails = [
  {
    slug: "fabrication-erection",
    icon: Hammer,
    title: "Structural Fabrication & Erection",
    summary: "Manufacture, supply, fabrication, erection & dismantling of heavy steel structures.",
    description:
      "From shop-floor fabrication to on-site erection and dismantling, we execute structural steel, MS plate, chequered plate, shed, truss, handrail and grating works with strict tolerances and safety discipline.",
    features: [
      "Heavy structural steel fabrication, erection & dismantling",
      "Industrial sheds, stock yard roofing & GI sheet fixing",
      "Ducting, chutes, hoppers, girders & supporting brackets",
      "Handrails, toe guards, platforms, walkways & gratings",
      "Surface preparation and multi-coat protective painting",
    ],
    image: "/img/project-1.jpg",
  },
  {
    slug: "equipment-erection",
    icon: Building2,
    title: "Equipment & Boiler Erection",
    summary: "Mechanical erection of heavy plant machinery, boiler parts, silos & hoppers.",
    description:
      "Our rigging and erection teams safely lift, position and align heavy industrial equipment for power plants, cement works and process industries using our own 17T Hydra cranes and chain blocks.",
    features: [
      "Boiler columns, tanks, pressure & non-pressure parts",
      "Bottom ash silos, buffer hoppers & tube settlers",
      "ESP inlet ducts, kiln inlet chutes & transformer platforms",
      "Vacuum pumps, air blowers, compressors & bag filters",
      "Machinery loading, unloading, levelling & alignment",
    ],
    image: "/img/project-3.jpg",
  },
  {
    slug: "conveyor-gantry-works",
    icon: Cog,
    title: "Conveyor Belt & Pipe Gantry Works",
    summary: "Pipe conveyor gantries, trestles, belt conveyor jointing & maintenance.",
    description:
      "Proven execution of belt and pipe conveyor systems for thermal power and material-handling projects, including gantry fabrication, dismantling, erection and conveyor belt jointing.",
    features: [
      "Pipe conveyor & belt conveyor gantry fabrication and erection",
      "Trestle structures and elevated conveyor galleries",
      "Conveyor belt jointing and routine maintenance works",
      "Emergency feeding hoppers and discharge chute works",
      "Full rigging plans with safety lifelines and supervision",
    ],
    image: "/img/project-2.jpg",
  },
  {
    slug: "ash-coal-piping",
    icon: Wrench,
    title: "Ash, Coal Handling & Pipeline Erection",
    summary: "Ash & coal handling systems, MS ERW pipelines and cast basalt bends.",
    description:
      "End-to-end mechanical erection for ash handling and coal handling packages, including large-diameter MS ERW ash pipelines, fluidizing air piping, valves, couplings and cast basalt bends.",
    features: [
      "Ash handling systems (bottom ash & fly ash silos/hoppers)",
      "MS ERW ash & slurry pipelines (250 NB, 300 NB, 350 NB)",
      "Cast basalt bends, spool pieces & sleeve couplings",
      "Fluidizing air, instrument air & service water piping",
      "Knife gate, isolation & butterfly valve installation",
    ],
    image: "/img/project-5.jpg",
  },
  {
    slug: "manpower-supply",
    icon: Users,
    title: "Shutdown Maintenance & Manpower Supply",
    summary: "Annual maintenance contracts, kiln shutdowns & skilled technical manpower.",
    description:
      "Reliable, ESI & EPF compliant technical manpower and annual plant maintenance services across mechanical, production, electrical and mines departments—ready for scheduled or emergency shutdowns.",
    subServices: ["Mechanical Maintenance", "Shutdown Manpower", "Electrical & Panel Works"],
    features: [
      "Certified welders, fitters, riggers/khalasi and helpers",
      "Kiln major shutdowns & 24/7 plant maintenance support",
      "Electrical earth flat welding, panel board & GI tray erection",
      "Bag filter bag changing, air slide & casing replacement",
      "Full PPE compliance, ESI, EPF & Workmen Compensation coverage",
    ],
    image: "/img/project-6.jpg",
  },
];

export const processSteps = [
  {
    icon: MessageSquare,
    title: "Enquiry & Study",
    text: "We review work orders, drawings, site safety rules and project schedules.",
  },
  {
    icon: ClipboardList,
    title: "Planning & Estimate",
    text: "Detailed method statements, rigging plans, manpower deployment and transparent rates.",
  },
  {
    icon: Hammer,
    title: "Fabrication",
    text: "Precision cutting, welding and assembly with stage-wise quality checks.",
  },
  {
    icon: HardHat,
    title: "Erection",
    text: "Safe, supervised crane erection, alignment and daily safety briefings.",
  },
  {
    icon: BadgeCheck,
    title: "Handover",
    text: "Steel reconciliation, final inspection, completion certification and maintenance support.",
  },
];

export const industries = [
  { icon: Zap, label: "Power & Thermal Plants" },
  { icon: Building2, label: "Cement & Sugar Plants" },
  { icon: Wrench, label: "Ash & Coal Handling" },
  { icon: Fuel, label: "Petrochemical Industry" },
  { icon: Flame, label: "Boiler & Pressure Parts" },
  { icon: Landmark, label: "Heavy Structural & Piping" },
];
