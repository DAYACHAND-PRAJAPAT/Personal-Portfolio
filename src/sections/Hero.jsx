import { useState, useEffect } from 'react'
import styles from './Hero.module.css'

const roles = ['Machine Learning Models', 'Data Analysis Dashboards', 'MLOps Pipelines', 'RAG Systems', 'Agentic AI Solutions']

function TypeWriter({ words }) {
  const [text, setText] = useState('')
  const [wIndex, setWIndex] = useState(0)
  const [cIndex, setCIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wIndex]
    const speed = deleting ? 50 : 90
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, cIndex + 1))
        if (cIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800)
        } else {
          setCIndex(c => c + 1)
        }
      } else {
        setText(current.slice(0, cIndex - 1))
        if (cIndex - 1 === 0) {
          setDeleting(false)
          setWIndex(w => (w + 1) % words.length)
          setCIndex(0)
        } else {
          setCIndex(c => c - 1)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, cIndex, wIndex, words])

  return (
    <span className={styles.typeWriter}>
      {text}
      <span className={styles.cursor}>|</span>
    </span>
  )
}

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* Background grid */}
      <div className={styles.grid}></div>
      {/* Glow orbs */}
      <div className={styles.orb1}></div>
      <div className={styles.orb2}></div>
      <div className={styles.orb3}></div>

      <div className={styles.inner}>
        <div className={`${styles.badge} animate-fade-up delay-1`}>
          <span className={styles.badgeDot}></span>
          <span className={styles.badgeMono}>Available for opportunities</span>
        </div>

        <h1 className={`${styles.name} animate-fade-up delay-2`}>
          <span className={styles.nameLine1}>Dayachand</span>
          <span className={styles.nameLine2}>Prajapat</span>
        </h1>

        <div className={`${styles.roleRow} animate-fade-up delay-3`}>
          <span className={styles.rolePrefix}>I build</span>
          <TypeWriter words={roles} />
        </div>

        <p className={`${styles.desc} animate-fade-up delay-4`}>
          AI &amp; ML Engineer from <strong>Jaipur, India 🇮🇳</strong> — building intelligent systems from
          classical ML to production-grade <strong>Agentic AI pipelines</strong>.
          Currently exploring <strong>LangGraph, LangChain &amp; Cloud AI</strong>.
        </p>

        <div className={`${styles.ctas} animate-fade-up delay-5`}>
          <button className={styles.btnPrimary} onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <a href="https://github.com/DAYACHAND-PRAJAPAT" target="_blank" rel="noreferrer" className={styles.btnOutline}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/dayachand-prajapat-m" target="_blank" rel="noreferrer" className={styles.btnOutline}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            LinkedIn
          </a>
        </div>

        <div className={`${styles.stats} animate-fade-up delay-6`}>
          {[
            { num: '28+', label: 'Repositories' },
            { num: '4', label: 'Key Projects' },
            { num: '5+', label: 'AI Domains' },
            { num: '∞', label: 'Curiosity' },
          ].map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollDot}></div>
      </div>
    </section>
  )
}
