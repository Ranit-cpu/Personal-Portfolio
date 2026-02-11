import { motion } from 'framer-motion'
import { stats } from '../data'
import SectionHeader from './SectionHeader'
import { fadeUp, slideLeft, slideRight, staggerContainer, viewportOpts } from '../motion'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className="section-wrapper">
      <SectionHeader num="01" title="About me" />

      <div className={styles.grid}>
        {/* Text column */}
        <motion.div
          className={styles.text}
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOpts}
        >
          <p>
            <strong>Software Engineer </strong>with a passion for building things that matter. I am a backend-focused engineer who dabbles in writing systems that scale and neat APIs, powering great user experiences.
          </p>
          <p>
            When I'm not coding, you'll find me deep-diving into{' '}
            <strong>data structures &amp; algorithms</strong>, contributing to open-source, or
            exploring new technologies. I believe great software is part engineering, part craft.
          </p>
          <p>
            Currently open to <strong>full-time roles</strong> and interesting freelance projects.
            Let's build something great together.
          </p>
        </motion.div>

        {/* Stats column */}
        <motion.div
          className={styles.stats}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOpts}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className={styles.statCard}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -6, borderColor: 'rgba(30,245,190,0.4)' }}
              transition={{ duration: 0.2 }}
            >
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
              <motion.div
                className={styles.statBar}
                initial={{ scaleY: 0 }}
                whileHover={{ scaleY: 1 }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
