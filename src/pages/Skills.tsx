import PageIntro from "../components/PageIntro";
import SkillsSection from "../components/SkillsSection";

export default function Skills() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <PageIntro index="01" label="SKILLS & TOOLS" />
      <SkillsSection />
    </div>
  );
}
