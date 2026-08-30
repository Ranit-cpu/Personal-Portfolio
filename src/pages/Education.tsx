import PageIntro from "../components/PageIntro";
import EducationSection from "../components/EducationSection";

export default function Education() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <PageIntro index="04" label="EDUCATION" />
      <EducationSection />
    </div>
  );
}
