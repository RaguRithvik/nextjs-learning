import React from 'react'

type Product = {
  id: number
  title: string
  price: number
  image: string
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch('https://fakestoreapi.com/products', { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to fetch products')
  return res.json()
}

export default async function Page() {
  const products = await getProducts()

  return (
    <div style={{ padding: '2rem' }}>
      <h1>SSR Products</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem' }}>
            <img src={product.image} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
            <h3 style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{product.title}</h3>
            <p style={{ fontWeight: 'bold', color: '#2ecc71' }}>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
