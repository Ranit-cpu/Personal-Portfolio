import PageIntro from "../components/PageIntro";
import ProjectsSection from "../components/ProjectsSection";

export default function Projects() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <PageIntro index="03" label="PROJECTS & ACHIEVEMENTS" />
      <ProjectsSection />
    </div>
  );
}
