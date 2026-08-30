import PageIntro from "../components/PageIntro";
import ExperienceSection from "../components/ExperienceSection";

export default function Experience() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <PageIntro index="02" label="EXPERIENCE" />
      <ExperienceSection />
    </div>
  );
}
