import { motion } from 'framer-motion'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <motion.footer
      className={styles.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.copy}>
        Designed &amp; Built by <span>Ranit Saha</span> &middot; <span>2026</span>
      </div>
      <div className={styles.socials}>
        {[
          { label: 'GitHub',   href: 'https://github.com/Ranit-cpu' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranit-saha-b58984225/' },
          { label: 'Email',    href: 'mailto:ranits003@gmail.com' },
        ].map(({ label, href }) => (
          <motion.a
            key={label}
            href={href}
            className={styles.socialLink}
            whileHover={{ color: 'var(--teal)', y: -2 }}
            transition={{ duration: 0.15 }}
          >
            {label}
          </motion.a>
        ))}
      </div>
    </motion.footer>
  )
}
