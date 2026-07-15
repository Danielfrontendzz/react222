import { useLoaderData, Link } from 'react-router-dom'
import { Tag, Button, message, InputNumber } from 'antd'
import { ArrowLeftOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { getProductById } from '../api/products'
import useCartStore from '../store/cartStore'

export async function productDetailLoader({ params }) {
  const product = await getProductById(params.id)
  return product
}

function ProductDetail() {
  const product = useLoaderData()
  const addToCart = useCartStore(s => s.addToCart)
  const items = useCartStore(s => s.items)
  const inCart = items.find(i => i.id === product.id)

  const image = product.images?.[0]?.replace(/["\[\]]/g, '') || 'https://placehold.co/600x400?text=No+Image'

  const handleAdd = () => {
    addToCart(product)
    message.success('Товар добавлен в корзину!')
  }

  return (
    <div className="detail-page">
      <Link to="/products">
        <Button icon={<ArrowLeftOutlined />} style={{ marginBottom: 24 }}>
          Назад к товарам
        </Button>
      </Link>

      <div className="detail-layout">
        <div className="detail-image">
          <img
            src={image}
            alt={product.title}
            onError={e => { e.target.src = 'https://placehold.co/600x400?text=No+Image' }}
          />
        </div>

        <div className="detail-info">
          <Tag color="blue" style={{ marginBottom: 12 }}>{product.category?.name}</Tag>
          <h1>{product.title}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-description">{product.description}</p>

          {inCart && (
            <p style={{ marginTop: 16, color: '#1677ff', fontSize: 14 }}>
              В корзине: {inCart.quantity} шт.
            </p>
          )}

          <Button
            type="primary"
            size="large"
            block
            icon={<ShoppingCartOutlined />}
            onClick={handleAdd}
            style={{ marginTop: 24 }}
          >
            {inCart ? 'Добавить ещё' : 'В корзину'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
