import { motion } from 'framer-motion'
import { viewportOpts } from '../motion'
import styles from './SectionHeader.module.css'

export default function SectionHeader({ num, title }) {
  return (
    <div className={styles.wrapper}>
      <motion.p
        className={styles.label}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewportOpts}
        transition={{ duration: 0.5 }}
      >
        {num}. {title.toLowerCase().replace(/\s/g, '_')}
      </motion.p>
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOpts}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title}<span className={styles.dot}>.</span>
      </motion.h2>
    </div>
  )
}
