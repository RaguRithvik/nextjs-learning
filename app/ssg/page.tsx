import Link from 'next/link'
import React from 'react'
interface todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

const page = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/');
    const data = await res.json();

    return (
        <div>
            <h1>Server Side Generated Page</h1>
            <ul>
                {data?.map((item: todo) => (
                    <li key={item.id}>
                        <Link href={`/todos/${item?.id}`}>
                            {item.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default page