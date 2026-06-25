import React from 'react'

interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

type Props = {
  params: Promise<{ id: string }>
}

async function getTodo(id: string): Promise<Todo> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    cache: 'no-store'
  })
  
  if (!res.ok) throw new Error('Failed to fetch todo')
  return res.json()
}

export default async function Page({ params }: Props) {
  const { id } = await params
  const todo = await getTodo(id)

  return (
    <div style={{ padding: '2rem' }}>
      <h1>SSR Todo Detail</h1>
      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', marginTop: '1rem' }}>
        <p><strong>ID:</strong> {todo.id}</p>
        <p><strong>User ID:</strong> {todo.userId}</p>
        <p><strong>Title:</strong> {todo.title}</p>
        <p><strong>Completed:</strong> {todo.completed ? '✅ Yes' : '⬜ No'}</p>
      </div>
    </div>
  )
}
