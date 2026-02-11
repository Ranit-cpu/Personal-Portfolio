import { motion } from 'framer-motion'
import { ArrowDown, Github, FileText } from 'lucide-react'
import styles from './Hero.module.css'
import { useEffect, useState } from 'react'
import HeroModel from './HeroModel'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Hero() {
  const [showScroll, setShowScroll] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY === 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} aria-hidden />

      <motion.div
        className={styles.orb}
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      {/* 3-D model — absolutely positioned on the right */}
      <HeroModel />

      <motion.div
        className={styles.content}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={item} className={styles.greeting}>
          Hi, I'm
        </motion.p>
        <motion.h1 variants={item} className={styles.name}>
          Ranit Saha<span className={styles.dot}>.</span>
        </motion.h1>
        <motion.p variants={item} className={styles.role}>
          Software Engineer
          <span className={styles.sep}>|</span>
          Java &amp; Python Developer
          <span className={styles.sep}>|</span>
          Backend-Focused
        </motion.p>
        <motion.p variants={item} className={styles.desc}>
          I build reliable, scalable software — from clean backend APIs to responsive
          frontends. Strong foundation in DSA, system design, and modern development tools.
        </motion.p>

        <motion.div variants={item} className={styles.ctas}>
          <motion.a
            href="#projects"
            className={`${styles.btn} ${styles.btnPrimary}`}
            whileHover={{ y: -3, boxShadow: '0 12px 30px rgba(30,245,190,0.28)' }}
            whileTap={{ scale: 0.97 }}
          >
            <ArrowDown size={15} strokeWidth={2.5} />
            View Projects
          </motion.a>

          <motion.a
            href="https://github.com/Ranit-cpu"
            target="_blank"
            rel="noreferrer"
            className={`${styles.btn} ${styles.btnOutline}`}
            whileHover={{ y: -3, borderColor: 'var(--teal)', color: 'var(--teal)' }}
            whileTap={{ scale: 0.97 }}
          >
            <Github size={15} />
            GitHub
          </motion.a>

          <motion.a
            href="/Ranit_Saha_Resume.pdf"
            download="Ranit_Saha_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className={`${styles.btn} ${styles.btnGhost}`}
            whileHover={{ color: 'var(--white)' }}
            whileTap={{ scale: 0.97 }}
          >
            <FileText size={15} />
            Download Resume
          </motion.a>
        </motion.div>

        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0, y: 6 }}
          animate={{
            opacity: showScroll ? 1 : 0,
            y: showScroll ? 0 : 10,
          }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <motion.div
            className={styles.scrollDot}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}