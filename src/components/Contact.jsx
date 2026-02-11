import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Send } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { slideLeft, slideRight, viewportOpts } from '../motion'
import styles from './Contact.module.css'

const contactLinks = [
  { icon: Mail, label: 'ranits003@gmail.com', href: 'mailto:ranits003@gmail.com' },
  { icon: Linkedin, label: 'LinkedIn.com', href: 'https://www.linkedin.com/in/ranit-saha-b58984225/' },
  { icon: Github, label: 'github.com/Ranit Saha', href: 'https://github.com/Ranit-cpu' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://formspree.io/f/mvgaydpo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      if (response.ok) {
        setSent(true)
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        alert("Failed to send message.")
      }
    } catch (error) {
      alert("Something went wrong.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-wrapper">
      <SectionHeader num="05" title="Get in touch" />

      <div className={styles.wrapper}>
        {/* Info */}
        <motion.div
          className={styles.info}
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOpts}
        >
          <p className={styles.blurb}>
            I'm currently open to new opportunities — whether it's a full-time role,
            freelance project, or just a conversation about technology.
            My inbox is always open.
          </p>

          <div className={styles.links}>
            {contactLinks.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={styles.link}
                whileHover={{
                  color: 'var(--teal)',
                  x: 4,
                }}
              >
                <Icon size={16} />
                {label}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          className={styles.form}
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOpts}
          onSubmit={handleSubmit}
        >
          <div className={styles.row}>
            <div className={styles.group}>
              <label className={styles.label}>NAME</label>
              <input
                name="name"
                className={styles.input}
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className={styles.group}>
              <label className={styles.label}>EMAIL</label>
              <input
                type="email"
                name="email"
                className={styles.input}
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className={styles.group}>
            <label className={styles.label}>SUBJECT</label>
            <input
              name="subject"
              className={styles.input}
              placeholder="What's this about?"
              value={form.subject}
              onChange={e => setForm({ ...form, subject: e.target.value })}
              required
            />
          </div>

          <div className={styles.group}>
            <label className={styles.label}>MESSAGE</label>
            <textarea
              name="message"
              className={styles.textarea}
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              required
            />
          </div>

          <motion.button
            type="submit"
            className={styles.submit}
            disabled={isSubmitting}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <Send size={14} />
            {isSubmitting ? 'Sending...' : sent ? 'Message Sent!' : 'Send Message'}
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
