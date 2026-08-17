import { Product } from "@/types/product";

export const dispensingRobots: Product = {
  slug: "dispensing-robots",

  category: "Automation",

  title: "Dispensing Robots",

  shortDescription:
    "High-precision XYZ gantry robots for automated adhesive and fluid dispensing.",

  description:
    "ADOfil dispensing robots provide high-speed, high-precision automated fluid dispensing for manufacturing applications requiring repeatability, accuracy and flexibility.",

  gallery: [
    "/images/products/robots.jpg",
  ],

  specifications: [
    {
      parameter: "Motion",
      value: "XYZ Gantry",
    },
    {
      parameter: "Programming",
      value: "Teach Pendant",
    },
    {
      parameter: "Repeatability",
      value: "±0.02 mm",
    },
    {
      parameter: "Application",
      value: "Fluid Dispensing",
    },
  ],

  features: [
    "XYZ Gantry Motion",
    "High Repeatability",
    "Industrial Automation",
    "Easy Programming",
    "Servo Driven",
  ],

  applications: [
    {
      title: "Gap Filling",
      slug: "gap-filling",
    },
    {
      title: "Potting",
      slug: "potting",
    },
    {
      title: "Bonding",
      slug: "bonding",
    },
  ],

  downloads: [
    {
      title: "Robot Brochure",
      file: "/downloads/robot-brochure.pdf",
    },
  ],

  tds: [
    {
      title: "Robot Technical Datasheet",
      file: "/downloads/robot-tds.pdf",
    },
  ],

  videos: [
    {
      title: "Robot Demonstration",
      youtube: "https://youtube.com/",
    },
  ],

  relatedProducts: [
    "dsd-55-controller",
    "dispensing-valves",
    "pressure-tanks",
  ],

  faq: [
    {
      question: "Can the robot dispense epoxy?",
      answer:
        "Yes. The robot supports dispensing of epoxy, silicone, UV adhesive and many other industrial fluids.",
    },
  ],
};