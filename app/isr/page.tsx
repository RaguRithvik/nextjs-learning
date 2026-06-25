import React from 'react'

interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

async function getTodos(): Promise<Todo[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/', {
    next: { revalidate: 60 }
  })
  if (!res.ok) throw new Error('Failed to fetch todos')
  return res.json()
}

export default async function Page() {
  const todos = await getTodos()

  return (
    <div style={{ padding: '2rem' }}>
      <h1>ISR Todos (revalidates every 60s)</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginTop: '0.5rem' }}>
            {todo.completed ? '✅' : '⬜'} {todo.title}
          </li>
        ))}
      </ul>
    </div>
  )
}
