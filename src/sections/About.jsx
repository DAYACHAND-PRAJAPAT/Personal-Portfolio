import { useRef, useEffect, useState } from 'react'
import styles from './About.module.css'

function useInView(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return visible
}

const journey = [
  { step: '01', title: 'Python & Foundations', desc: 'Mastered Python, C, C++ — the building blocks.', color: 'var(--accent)' },
  { step: '02', title: 'ML & Data Science', desc: 'scikit-learn, Pandas, NumPy — making data talk.', color: 'var(--accent2)' },
  { step: '03', title: 'Deep Learning', desc: 'PyTorch, TensorFlow — neural networks & CNNs.', color: 'var(--accent3)' },
  { step: '04', title: 'Generative AI', desc: 'LangChain, OpenAI, HuggingFace, RAG pipelines.', color: 'var(--accent4)' },
  { step: '05', title: 'Agentic AI', desc: 'LangGraph, CrewAI, AutoGen — multi-agent systems.', color: 'var(--accent)' },
  { step: '06', title: 'Cloud AI & MLOps', desc: 'AWS, Docker, CI/CD, MLflow — production ready.', color: 'var(--accent2)' },
]

export default function About() {
  const ref = useRef(null)
  const visible = useInView(ref)

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={styles.inner}>
        <div className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.label}>// 01. about_me</span>
          <h2 className={styles.title}>Who I Am</h2>
        </div>

        <div className={styles.grid}>
          <div className={`${styles.left} ${visible ? styles.visible : ''}`}>
            <p>
              Hey! I'm <strong>Dayachand Prajapat</strong>, an AI &amp; ML Engineer from
              <strong> Jaipur, Rajasthan, India</strong>. I build intelligent systems — from
              classical machine learning to production-grade Agentic AI pipelines.
            </p>
            <p>
              I love deploying real-world AI systems that actually work in production.
              My stack spans the full AI engineering lifecycle — from data pipelines and
              model training to RAG systems, cloud deployment, and MLOps automation.
            </p>
            <p className={styles.funFact}>
              ⚡ Fun fact: I'm also a <em>Mimicry Artist</em> — so I do impressions of both people and models!
            </p>

            <div className={styles.info}>
              {[
                { icon: '📍', label: 'Location', val: 'Jaipur, Rajasthan, India' },
                { icon: '📧', label: 'Email', val: 'dharmsinghp223@gmail.com', href: 'mailto:dharmsinghp223@gmail.com' },
                { icon: '📞', label: 'Phone', val: '+91 6377946670', href: 'tel:+916377946670' },
                { icon: '🐙', label: 'GitHub', val: 'DAYACHAND-PRAJAPAT', href: 'https://github.com/DAYACHAND-PRAJAPAT' },
                { icon: '💼', label: 'LinkedIn', val: 'dayachand-prajapat-m', href: 'https://www.linkedin.com/in/dayachand-prajapat-m' },
                { icon: '📊', label: 'Kaggle', val: 'dayachand-prajapat', href: 'https://kaggle.com/dayachand-prajapat' },
              ].map(item => (
                <div key={item.label} className={styles.infoRow}>
                  <span className={styles.infoIcon}>{item.icon}</span>
                  <span className={styles.infoLabel}>{item.label}</span>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className={styles.infoVal}>{item.val}</a>
                  ) : (
                    <span className={styles.infoValPlain}>{item.val}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.right} ${visible ? styles.visible : ''}`}>
            <div className={styles.journeyTitle}>
              <span className={styles.label}>Learning Roadmap</span>
            </div>
            <div className={styles.journey}>
              {journey.map((item, i) => (
                <div key={item.step} className={styles.journeyItem} style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className={styles.journeyLeft}>
                    <div className={styles.journeyStep} style={{ color: item.color, borderColor: item.color }}>
                      {item.step}
                    </div>
                    {i < journey.length - 1 && <div className={styles.journeyLine}></div>}
                  </div>
                  <div className={styles.journeyContent}>
                    <h4 style={{ color: item.color }}>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
