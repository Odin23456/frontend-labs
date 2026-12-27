import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

// Шапка с навигацией
function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.link}>
          Мой сайт
        </NavLink>

        <nav>
          <NavLink
            to="/page1"
            className={({ isActive }) => (isActive ? styles.active : styles.link)}
          >
            Страница 1
          </NavLink>
          <NavLink
            to="/page2"
            className={({ isActive }) => (isActive ? styles.active : styles.link)}
          >
            Страница 2
          </NavLink>
          <NavLink
            to="/page3"
            className={({ isActive }) => (isActive ? styles.active : styles.link)}
          >
            Страница 3
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
