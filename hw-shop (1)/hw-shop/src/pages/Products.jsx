import { useLoaderData } from 'react-router-dom'
import { Alert, Input } from 'antd'
import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../api/products'

export async function productsLoader() {
  const products = await getProducts()
  return products
}

function Products() {
  const products = useLoaderData()
  const [search, setSearch] = useState('')

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  if (!products) {
    return <Alert message="Ошибка загрузки товаров" type="error" />
  }

  return (
    <div className="products-page">
      <h1 className="page-title">Каталог товаров</h1>

      <Input
        placeholder="Поиск по названию..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        allowClear
        size="large"
        className="search-input"
      />

      <p className="products-count">{filtered.length} товаров</p>

      <div className="products-grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Products
