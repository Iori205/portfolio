import {
  ContactSection,
  FeaturedProjectsSection,
  HeroSection,
  HomeFooter,
  SkillsOverviewSection,
} from "@/app/_components";

export default function Home() {
  return (
    <div className="min-h-screen pb-nav pt-12">
      <main className="home-main">
        <HeroSection />
        <FeaturedProjectsSection />
        <SkillsOverviewSection />
        <ContactSection />
        <HomeFooter />
      </main>
    </div>
  );
}
