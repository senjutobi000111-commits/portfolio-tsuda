import Navbar from "@/components/navbar/navbar";
import { ScrollMemory } from "@/components/scroll-memory";
import HeroSection from "@/components/sections/hero/hero-section";
import AboutSection from "@/components/sections/about/about-section";
import TechStackSection from "@/components/sections/techstack/techstack-section";
import ServicesSection from "@/components/sections/services/services-section";
import StrengthsSection from "@/components/sections/strengths/strengths-section";
import ProcessSection from "@/components/sections/process/process-section";
import PackagesSection from "@/components/sections/packages/packages-section";
import ProjectsSection from "@/components/sections/projects/projects-section";
import BlogSection from "@/components/sections/blog/blog-section";
import ContactSection from "@/components/sections/contact/contact-section";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "ManekiCat_29",
    jobTitle: "Full-Stack AI Engineer",
    url: "https://portfolio-manekicat29.vercel.app",
    description:
      "Webエンジニアとして8年間、ECサイトの制作から業務システム・SaaS・AI業務自動化まで幅広く開発。",
    knowsAbout: [
      "Web開発",
      "EC構築",
      "業務システム開発",
      "AI業務自動化",
      "UIデザイン",
    ],
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <ScrollMemory />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ServicesSection />
      <StrengthsSection />
      <ProcessSection />
      <PackagesSection />
      <ProjectsSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}
