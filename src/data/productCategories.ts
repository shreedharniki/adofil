export interface ProductCategory {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: 1,
    title: "Dispensing Robots",
    slug: "dispensing-robots",
    description:
      "High-precision XYZ robotic dispensing systems for automated manufacturing and precision fluid dispensing.",
    image: "/images/product-categories/dispensing-robots.jpg",
  },
  {
    id: 2,
    title: "Dispensing Controllers",
    slug: "dispensing-controllers",
    description:
      "Programmable dispensing controllers providing accurate timing, pressure control and repeatable dispensing cycles.",
    image: "/images/product-categories/dispensing-controllers.jpg",
  },
  {
    id: 3,
    title: "Dispensing Valves",
    slug: "dispensing-valves",
    description:
      "Needle, diaphragm, spray and jet valves designed for precise adhesive and fluid dispensing.",
    image: "/images/product-categories/dispensing-valves.jpg",
  },
  {
    id: 4,
    title: "Meter Mix Systems",
    slug: "meter-mix-systems",
    description:
      "Two-component metering and mixing systems for bonding, sealing, potting and gasketing applications.",
    image: "/images/product-categories/meter-mix-systems.jpg",
  },
  {
    id: 5,
    title: "Material Supply Systems",
    slug: "material-supply-systems",
    description:
      "Pressure tanks, pumps and material feeding equipment for continuous dispensing operations.",
    image: "/images/product-categories/material-supply.jpg",
  },
  {
    id: 6,
    title: "Dispensing Accessories",
    slug: "dispensing-accessories",
    description:
      "Needles, syringes, barrels, static mixers and essential dispensing accessories.",
    image: "/images/product-categories/dispensing-accessories.jpg",
  },
];