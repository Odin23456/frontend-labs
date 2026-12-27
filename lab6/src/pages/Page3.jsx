import { useEffect, useState } from 'react'
import styles from './Page3.module.css'

// Страница 3: здесь данные получаются fetch запросом с API
function Page3() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Делаем fetch запрос при загрузке страницы
    async function loadData() {
      try {
        // JSONPlaceholder — надежный публичный API, всегда работает
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?limit=5')
        if (!response.ok) {
          throw new Error('API ошибка: ' + response.status)
        }
        const result = await response.json()

        // JSONPlaceholder возвращает массив объектов с полями: id, title, body, userId
        setData(result)
        setError('')
      } catch (err) {
        // Обработка ошибок сети
        const errorMessage = err.message && err.message.includes('Failed to fetch')
          ? 'Не удалось связаться с сервером. Проверьте интернет-соединение.'
          : err.message || 'Произошла ошибка при загрузке данных'
        setError(errorMessage)
        setData(null)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return <div className={styles.loading}>Загрузка данных...</div>
  }

  return (
    <div className={styles.page}>
      <h1>Данные с открытого API</h1>
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
      {!error && data && data.length > 0 ? (
        <ul>
          {data.map((item, index) => (
            <li key={index}>
              <strong>{item.title}</strong> — {item.body.substring(0, 50)}{item.body.length > 50 ? '...' : ''}
            </li>
          ))}
        </ul>
      ) : (
        <p>Данные с API не загрузились или пусты. Попробуйте обновить страницу.</p>
      )}
    </div>
  )
}

export default Page3
