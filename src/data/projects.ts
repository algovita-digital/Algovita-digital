import type { Accent } from "@/lib/accents";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  href: string; // use "#" until the project is live
  accent: Accent; // card preview colour
  mark: string; // big letter shown on the preview panel
  image?: string;
};

/** The Portfolio section renders the projects in this array. */
export const projects: Project[] = [
  {
    id: "devocion",
    title: "Devoción",
    category: "Specialty Coffee & E-commerce",
    description:
      "Devoción is a specialty coffee brand sourcing Colombian coffee directly from independent farms and roasting fresh in Brooklyn. Its online store offers coffees, subscriptions, and café experiences.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
    href: "https://www.devocion.com/",
    accent: "ember",
    mark: "D",
    image: "/devocion-home-hero.png",
  },
  {
    id: "stagmenfashion",
    title: "Stagmenfashion",
    category: "Men's Fashion & E-commerce",
    description:
      "Stagmenfashion is a Kerala-based online and retail men's fashion label specializing in contemporary streetwear and everyday essentials. Founded in 2017, the brand creates in-house tailored apparel using heavyweight, pre-shrunk fabrics.",
    tags: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
    ],
    href: "https://stagmenfashion.com/",
    accent: "white",
    mark: "S",
    image: "/stagmenfashion-preview.png",
  },
  {
    id: "ttp-crm",
    title: "TTP CRM (AI-Powered CRM)",
    category: "AI-Powered CRM",
    description:
      "A smart, full-stack CRM platform built for modern digital agencies and freelancers, integrated with Google Gemini AI.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Tailwind CSS",
      "Google Gemini API",
    ],
    href: "https://ttp-crm-three.vercel.app/",
    accent: "mint",
    mark: "T",
    image: "/ttp-crm-login-rounded.svg",
  }
];
