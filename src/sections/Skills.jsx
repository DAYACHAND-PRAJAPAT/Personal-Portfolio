import { useRef, useEffect, useState } from 'react'
import styles from './Skills.module.css'

function useInView(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return visible
}

const categories = [
  {
    icon: '🤖', title: 'Machine Learning', color: '#7C6EFA',
    skills: ['scikit-learn', 'Pandas', 'NumPy', 'Feature Engineering', 'Regression', 'Classification', 'Clustering'],
  },
  {
    icon: '🧬', title: 'Deep Learning', color: '#FF6B8A',
    skills: ['PyTorch', 'TensorFlow', 'CNN', 'Transfer Learning', 'Computer Vision', 'Image Classification'],
  },
  {
    icon: '✨', title: 'Generative AI', color: '#00E5B0',
    skills: ['LangChain', 'OpenAI', 'HuggingFace', 'Ollama', 'RAG', 'Vector DB', 'Embeddings', 'Pinecone', 'ChromaDB'],
  },
  {
    icon: '🕸️', title: 'Agentic AI', color: '#FFB547',
    skills: ['LangGraph', 'CrewAI', 'AutoGen', 'Multi-Agent', 'Tool Use', 'Orchestration'],
  },
  {
    icon: '☁️', title: 'Cloud AI & MLOps', color: '#7C6EFA',
    skills: ['AWS', 'Docker', 'GitHub Actions', 'CI/CD', 'MLflow', 'DVC', 'Jenkins', 'Git'],
  },
  {
    icon: '📊', title: 'Data Analysis', color: '#00E5B0',
    skills: ['Power BI', 'Tableau', 'Plotly', 'Matplotlib', 'Seaborn', 'EDA', 'Statistics'],
  },
  {
    icon: '🔧', title: 'Backend & Databases', color: '#FF6B8A',
    skills: ['FastAPI', 'Flask', 'Django', 'PostgreSQL', 'MySQL', 'Firebase', 'REST APIs'],
  },
  {
    icon: '🐍', title: 'Languages', color: '#FFB547',
    skills: ['Python', 'SQL', 'C', 'C++', 'JavaScript', 'HTML', 'CSS'],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const visible = useInView(ref)
  const [hovered, setHovered] = useState(null)

  return (
    <section id="skills" className={styles.skills} ref={ref}>
      <div className={styles.inner}>
        <div className={`${styles.header} ${visible ? styles.visible : ''}`}>
          <span className={styles.label}>// 02. tech_stack</span>
          <h2 className={styles.title}>My Tech Arsenal</h2>
          <p className={styles.subtitle}>Tools and technologies I work with to build production AI systems</p>
        </div>

        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className={`${styles.card} ${visible ? styles.visible : ''} ${hovered === i ? styles.hovered : ''}`}
              style={{ transitionDelay: `${i * 0.05}s`, '--cat-color': cat.color }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className={styles.cardGlow}></div>
              <div className={styles.cardTop}>
                <span className={styles.cardIcon}>{cat.icon}</span>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
              </div>
              <div className={styles.tags}>
                {cat.skills.map(skill => (
                  <span key={skill} className={styles.tag}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
