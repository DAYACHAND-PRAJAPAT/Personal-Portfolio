import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.logo}>DP</span>
          <span className={styles.name}>Dayachand Prajapat</span>
          <span className={styles.role}>AI &amp; ML Engineer · Jaipur, India</span>
        </div>
        <div className={styles.center}>
          <p className={styles.quote}>"The best way to predict the future is to create it."</p>
          <p className={styles.quoteBy}>— Peter Drucker</p>
        </div>
        <div className={styles.right}>
          {[
            { label: 'GitHub', href: 'https://github.com/DAYACHAND-PRAJAPAT' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dayachand-prajapat-m' },
            { label: 'Kaggle', href: 'https://kaggle.com/dayachand-prajapat' },
            { label: 'Email', href: 'mailto:dharmsinghp223@gmail.com' },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={styles.footerLink}>{l.label}</a>
          ))}
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Dayachand Prajapat. Built with React + Vite.</span>
      </div>
    </footer>
  )
}
