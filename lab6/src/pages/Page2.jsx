import styles from './Page2.module.css'

// Страница 2: О проекте
function Page2() {
  return (
    <div className={styles.page}>
      <h1>О проекте</h1>
      <p>Это простое веб-приложение, разработанное в рамках учебной лабораторной работы.</p>
      <p>В проекте используются React, маршрутизация и fetch-запросы к API.</p>
    </div>
  )
}

export default Page2
