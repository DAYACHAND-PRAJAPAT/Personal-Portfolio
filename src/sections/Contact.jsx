import { useRef, useEffect, useState } from 'react'
import styles from './Contact.module.css'

function useInView(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return visible
}

const links = [
  { icon: '📧', label: 'Email', val: 'dharmsinghp223@gmail.com', href: 'mailto:dharmsinghp223@gmail.com', color: '#7C6EFA' },
  { icon: '📞', label: 'Phone', val: '+91 6377946670', href: 'tel:+916377946670', color: '#00E5B0' },
  { icon: '💼', label: 'LinkedIn', val: 'dayachand-prajapat-m', href: 'https://www.linkedin.com/in/dayachand-prajapat-m', color: '#0A66C2' },
  { icon: '🐙', label: 'GitHub', val: 'DAYACHAND-PRAJAPAT', href: 'https://github.com/DAYACHAND-PRAJAPAT', color: '#aaa' },
  { icon: '📊', label: 'Kaggle', val: 'dayachand-prajapat', href: 'https://kaggle.com/dayachand-prajapat', color: '#20BEFF' },
]

export default function Contact() {
  const ref = useRef(null)
  const visible = useInView(ref)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    const subject = encodeURIComponent(form.subject || `Portfolio Contact from ${form.name}`)
    window.location.href = `mailto:dharmsinghp223@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className={styles.contact} ref={ref}>
      <div className={styles.inner}>
        <div className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.label}>// 04. contact</span>
          <h2 className={styles.title}>Let's Connect</h2>
          <p className={styles.subtitle}>
            Open for <strong>ML Engineering</strong>, <strong>Data Analysis</strong>, <strong>MLOps</strong> &amp; <strong>LLM/RAG</strong> roles and freelance projects.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={`${styles.left} ${visible ? styles.visible : ''}`}>
            <p className={styles.intro}>
              I'm actively looking for opportunities where I can build production AI systems.
              If you have an interesting project, role, or just want to talk AI — let's connect!
            </p>

            <div className={styles.links}>
              {links.map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={styles.linkRow} style={{ '--link-color': l.color }}>
                  <span className={styles.linkIcon}>{l.icon}</span>
                  <div className={styles.linkText}>
                    <span className={styles.linkLabel}>{l.label}</span>
                    <span className={styles.linkVal}>{l.val}</span>
                  </div>
                  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              ))}
            </div>
          </div>

          <div className={`${styles.right} ${visible ? styles.visible : ''}`}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="e.g. ML Engineer opportunity"
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Message</label>
                <textarea
                  placeholder="Hi Dayachand, I'd love to discuss..."
                  rows="5"
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  required
                ></textarea>
              </div>
              <button type="submit" className={`${styles.submit} ${sent ? styles.sent : ''}`}>
                {sent ? '✅ Opening your mail client...' : (
                  <>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
