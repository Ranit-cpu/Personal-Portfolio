import { useState } from "react";
import Row from "./Row";
import { ProjectCard, AchievementCard } from "./Cards";
import ProjectModal from "./ProjectModal";
import { projects, achievements } from "../data/resume";

export default function ProjectsSection() {
  const [active, setActive] = useState<(typeof projects)[number] | null>(null);

  return (
    <div>
      <div id="projects">
        <Row title="Featured Projects">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
          ))}
        </Row>
      </div>

      <div id="achievements">
        <Row title="Achievements & Certifications">
          {achievements.map((a) => (
            <AchievementCard key={a.title} title={a.title} type={a.type} />
          ))}
        </Row>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </div>
  );
}
