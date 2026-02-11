import { motion } from 'framer-motion'
import { experiences } from '../data'
import SectionHeader from './SectionHeader'
import { fadeUp, viewportOpts } from '../motion'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper">
      <SectionHeader num="04" title="Where I've worked" />

      <div className={styles.timeline}>
        {/* Animated line */}
        <motion.div
          className={styles.line}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={viewportOpts}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        />

        {experiences.map((exp, i) => (
          <motion.div
            key={exp.role + exp.company}
            className={styles.item}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOpts}
            custom={i}
          >
            {/* Dot */}
            <motion.div
              className={styles.dot}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={viewportOpts}
              transition={{ delay: 0.1 + i * 0.12, duration: 0.35, type: 'spring' }}
              whileHover={{ backgroundColor: 'var(--teal)', scale: 1.3 }}
            />

            <div className={styles.content}>
              <div className={styles.date}>{exp.date}</div>
              <div className={styles.role}>{exp.role}</div>
              <div className={styles.company}>
                {exp.company} &mdash; <em>{exp.type}</em>
              </div>
              <ul className={styles.bullets}>
                {exp.bullets.map((b, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewportOpts}
                    transition={{ delay: 0.15 + j * 0.08 }}
                  >
                    {b}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
