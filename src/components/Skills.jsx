import { motion } from 'framer-motion'
import { skillGroups } from '../data'
import SectionHeader from './SectionHeader'
import { staggerContainer, fadeUp, viewportOpts } from '../motion'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      <SectionHeader num="02" title="Tech I work with" />

      <motion.div
        className={styles.grid}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOpts}
      >
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            className={styles.group}
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -5, borderColor: 'rgba(30,245,190,0.3)' }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.groupTitle}>{group.title}</div>
            <div className={styles.tags}>
              {group.tags.map((tag, j) => (
                <motion.span
                  key={tag}
                  className={styles.tag}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={viewportOpts}
                  transition={{ delay: 0.05 * j + 0.1 * i, duration: 0.3 }}
                  whileHover={{
                    backgroundColor: 'rgba(30,245,190,0.14)',
                    color: 'var(--teal)',
                    borderColor: 'rgba(30,245,190,0.4)',
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
