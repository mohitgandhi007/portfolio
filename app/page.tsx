import { Hero } from "@/components/hero";
import { CurrentMission } from "@/components/mission";
import { ResearchInterests } from "@/components/research-interests";
import { FeaturedInnovation } from "@/components/featured-innovation";
import { QuantumLab } from "@/components/quantum-lab";
import { ReadingList } from "@/components/reading-list";
import { CurrentResearch } from "@/components/current-research";
import { Projects } from "@/components/projects";
import { About } from "@/components/about";
import { EngineeringPrinciples } from "@/components/engineering-principles";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full">
      {/* Hero */}
      <Hero />

      {/* Current Mission */}
      <CurrentMission />

      {/* Research Interests */}
      <ResearchInterests />

      {/* Featured Patent */}
      <FeaturedInnovation />

      {/* Quantum Lab */}
      <QuantumLab />

      {/* Current Reading */}
      <ReadingList />

      {/* Current Research */}
      <CurrentResearch />

      {/* Engineering Projects */}
      <Projects />

      {/* Research Journey (About Narrative & Timeline) */}
      <About />

      {/* Engineering Principles */}
      <EngineeringPrinciples />

      {/* Contact & Footer */}
      <Footer />
    </main>
  );
}
