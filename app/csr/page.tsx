'use client'
import React, { useEffect, useState } from 'react'
interface todo {
  userId: number
  id: number
  title: string
  completed: boolean
}
const Page = () => {
  const [todos, setTodos] = useState<todo[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/csr', { cache: 'no-store' })
        const data = await response.json()
        setTodos(data)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div style={{ padding: '2rem' }}>
      <h1>CSR Page</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {todos?.map((todo) => (
            <li key={todo.id}>
              {todo.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Page