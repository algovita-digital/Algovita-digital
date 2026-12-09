import Marquee from "@/components/Marquee";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  name: "Algovita Digital",
  url: "https://algovitadigital.online",
  description:
    "Custom Next.js and MERN websites, e-commerce storefronts, and AI automation solutions for businesses in Kerala and worldwide.",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Kerala, India",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Development and AI Automation Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Web Development",
          description:
            "Custom Next.js and MERN websites, web applications, and e-commerce storefronts.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Automation Solutions",
          description:
            "AI chatbots, lead capture, and workflow automation for businesses.",
        },
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Marquee />
      <Header />
      <main>
        <Hero />
        <Marquee/>
        <About />
        <Marquee/>
        <Services />
        <Marquee/>
        <Portfolio />
        <Marquee/>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
