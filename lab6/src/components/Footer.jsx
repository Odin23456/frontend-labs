import styles from './Footer.module.css'

// Подвал
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>© 2026 Мой учебный проект</p>
      </div>
    </footer>
  )
}

export default Footer
