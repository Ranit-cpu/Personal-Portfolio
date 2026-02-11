import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { projects } from '../data'
import SectionHeader from './SectionHeader'
import { fadeUp, staggerContainer, viewportOpts } from '../motion'
import styles from './Projects.module.css'

function ProjectCard({ project, index }) {
  return (
    <motion.div
      className={`${styles.card} ${project.featured ? styles.featured : ''}`}
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -6, borderColor: 'rgba(30,245,190,0.3)' }}
      transition={{ duration: 0.22 }}
    >
      <div className={styles.cardBody}>
        <div className={styles.num}>// {project.num}{project.featured ? ' — FEATURED' : ''}</div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.desc}</p>
        <div className={styles.stack}>
          {project.stack.map(s => (
            <span key={s} className={styles.stackTag}>{s}</span>
          ))}
        </div>
        <div className={styles.links}>
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
              whileHover={{ color: 'var(--teal)', x: 2 }}
              transition={{ duration: 0.15 }}
            >
              <Github size={13} /> Source
            </motion.a>
          )}
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
              whileHover={{ color: 'var(--teal)', x: 2 }}
              transition={{ duration: 0.15 }}
            >
              <ExternalLink size={13} /> Live Demo
            </motion.a>
          )}
        </div>
      </div>

      {/* Diagram for featured */}
      {project.diagram && (
        <div className={styles.diagram}>
          <pre className={styles.diagramText}>{project.diagram}</pre>
          <motion.div
            className={styles.diagramGlow}
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </div>
      )}

      {/* Hover glow */}
      <motion.div
        className={styles.cardGlow}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  )
}

export default function Projects() {
  const [featured, ...rest] = projects

  return (
    <section id="projects" className="section-wrapper">
      <SectionHeader num="03" title="Things I've built" />

      <motion.div
        className={styles.grid}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOpts}
      >
        <ProjectCard project={featured} index={0} />
        {rest.map((p, i) => (
          <ProjectCard key={p.num} project={p} index={i + 1} />
        ))}
      </motion.div>
    </section>
  )
}
