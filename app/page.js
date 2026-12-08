import Navbar from "@/components/Navbar/Navbar";
import HeroSection from "@/components/HeroSection/HeroSection";
import AboutSection from "@/components/About/AboutSection";
import SmoothScroll from "@/components/SmoothScroll";
import Projects from "@/components/Projects/Projects";
import PortfolioSections from "@/components/Portfolio/PortfolioSections";
import Contact from "@/components/Contact/Contact";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import BlurController from "@/components/GradualBlur/BlurController";
import { SITE_URL } from "./site-config";

export const metadata = {
  title: "Web Developer in Mysore | Full-Stack & AI Developer",
  description: "Mohammed Zain J is a full-stack web developer based in Mysuru, Karnataka, building responsive web applications, React and Next.js experiences, Python tools, and practical AI-powered solutions.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Mohammed Zain J | Full-Stack Web & AI Developer in Mysuru",
    description: "Explore web applications, full-stack engineering, AI workflows, and software projects by Mohammed Zain J, based in Mysuru, India.",
    siteName: "Mohammed Zain J",
    images: [{ url: `${SITE_URL}/hero-section.webp`, alt: "Mohammed Zain J developer portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Zain J | Full-Stack Web & AI Developer",
    description: "Full-stack web development, AI workflows, and software projects from Mysuru, India.",
    images: [`${SITE_URL}/hero-section.webp`],
  },
};

export default function Home() {
  return (
    <SmoothScroll>
      <div className="bg-bg text-fg h-auto w-screen overflow-x-clip">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <Projects />
        <PortfolioSections />
        <Contact />
        <SiteFooter />
        <BlurController />
      </div>
    </SmoothScroll>
  );
}
