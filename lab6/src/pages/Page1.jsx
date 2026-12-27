import styles from './Page1.module.css'

// Страница 1: Главная
function Page1() {
  return (
    <div className={styles.page}>
      <h1>Добро пожаловать</h1>
      <p>Это простое веб-приложение, разработанное в рамках учебной лабораторной работы.</p>
      <p>Проект демонстрирует базовые возможности React: маршрутизацию, компоненты и работу с API.</p>
      <div className="features">
        <div className="feature">
          <strong>3 страницы</strong> — Главная, О проекте, Данные с API
        </div>
        <div className="feature">
          <strong>React Router</strong> — для переключения между страницами
        </div>
        <div className="feature">
          <strong>CSS Modules</strong> — стилизация компонентов
        </div>
      </div>
    </div>
  )
}

export default Page1
