import { useRef, useEffect, useState } from 'react'
import styles from './Projects.module.css'

function useInView(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return visible
}

const projects = [
  {
    emoji: '🏥',
    title: 'Medical Chatbot (RAG)',
    desc: 'Production-grade medical chatbot using Retrieval-Augmented Generation. Deployed on AWS with a full GitHub Actions CI/CD pipeline. Leverages vector databases (ChromaDB) for intelligent document retrieval and Llama 2 as the core LLM.',
    stack: ['LangChain', 'RAG', 'AWS', 'GitHub Actions', 'Docker', 'Python', 'ChromaDB'],
    tags: [
      { text: 'AWS Deployed', color: '#FFB547' },
      { text: 'CI/CD', color: '#00E5B0' },
    ],
    github: 'https://github.com/DAYACHAND-PRAJAPAT/Medical_ChatBot',
    category: 'GenAI / MLOps',
    accent: '#7C6EFA',
  },
  {
    emoji: '🌾',
    title: 'Crop Disease Prediction',
    desc: 'Deep learning system for identifying and managing crop diseases from leaf images. Uses CNN-based transfer learning to classify diseases with high accuracy — helping farmers detect and act before crop damage spreads.',
    stack: ['PyTorch', 'TensorFlow', 'CNN', 'Transfer Learning', 'Computer Vision', 'Python'],
    tags: [
      { text: 'Deep Learning', color: '#FF6B8A' },
      { text: 'Computer Vision', color: '#7C6EFA' },
    ],
    github: 'https://github.com/DAYACHAND-PRAJAPAT/Crop_Disease_Prediction',
    category: 'Deep Learning',
    accent: '#FF6B8A',
  },
  {
    emoji: '📊',
    title: 'Customer Behaviour Dashboard',
    desc: 'Interactive analytics dashboard exploring customer behaviour patterns. Built with Python and PostgreSQL, featuring segmentation analysis, cohort analysis, and actionable business insights through rich visualizations.',
    stack: ['Python', 'PostgreSQL', 'Pandas', 'Plotly', 'Seaborn', 'Power BI'],
    tags: [
      { text: 'Data Analytics', color: '#00E5B0' },
      { text: 'Dashboard', color: '#FFB547' },
    ],
    github: 'https://github.com/DAYACHAND-PRAJAPAT/Customer_Behavior_Analisys_Dashboard',
    category: 'Data Analysis',
    accent: '#00E5B0',
  },
  {
    emoji: '🚢',
    title: 'Titanic Dataset Analysis',
    desc: 'Comprehensive EDA and predictive modelling on the Titanic dataset. Uses Python and MySQL for data processing with detailed statistical analysis, feature engineering, and survival prediction using multiple ML algorithms.',
    stack: ['Python', 'MySQL', 'scikit-learn', 'Matplotlib', 'Pandas', 'EDA'],
    tags: [
      { text: 'EDA', color: '#7C6EFA' },
      { text: 'Predictive ML', color: '#FF6B8A' },
    ],
    github: 'https://github.com/DAYACHAND-PRAJAPAT/Customer_Behavior_Analisys_Dashboard',
    category: 'Data Science',
    accent: '#FFB547',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const visible = useInView(ref)

  return (
    <section id="projects" className={styles.projects} ref={ref}>
      <div className={styles.inner}>
        <div className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.label}>// 03. projects</span>
          <h2 className={styles.title}>Featured Projects</h2>
          <p className={styles.subtitle}>A selection of real-world AI/ML systems I've built and deployed</p>
        </div>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`${styles.card} ${visible ? styles.visible : ''}`}
              style={{ transitionDelay: `${i * 0.08}s`, '--project-accent': p.accent }}
            >
              <div className={styles.cardAccentBar}></div>
              <div className={styles.cardInner}>
                <div className={styles.cardTop}>
                  <div className={styles.topLeft}>
                    <span className={styles.emoji}>{p.emoji}</span>
                    <span className={styles.category}>{p.category}</span>
                  </div>
                  <a href={p.github} target="_blank" rel="noreferrer" className={styles.ghLink} title="View on GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                    </svg>
                    <span>Code</span>
                  </a>
                </div>

                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardDesc}>{p.desc}</p>

                <div className={styles.tagRow}>
                  {p.tags.map(t => (
                    <span key={t.text} className={styles.tag} style={{ color: t.color, borderColor: `${t.color}30`, background: `${t.color}12` }}>
                      {t.text}
                    </span>
                  ))}
                </div>

                <div className={styles.stack}>
                  {p.stack.map(s => (
                    <span key={s} className={styles.stackTag}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.cta} ${visible ? styles.visible : ''}`}>
          <a href="https://github.com/DAYACHAND-PRAJAPAT" target="_blank" rel="noreferrer" className={styles.ctaBtn}>
            View all 28+ repositories on GitHub
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </section>
  )
}
