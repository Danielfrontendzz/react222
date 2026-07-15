import { Link } from 'react-router-dom'
import { Tag, Button, message } from 'antd'
import { ShoppingCartOutlined } from '@ant-design/icons'
import useCartStore from '../store/cartStore'

function ProductCard({ product }) {
  const addToCart = useCartStore(s => s.addToCart)
  const items = useCartStore(s => s.items)
  const inCart = items.find(i => i.id === product.id)

  const image = product.images?.[0]?.replace(/["\[\]]/g, '') || 'https://placehold.co/300x200?text=No+Image'

  const handleAdd = (e) => {
    e.preventDefault()
    addToCart(product)
    message.success(`${product.title} добавлен в корзину`)
  }

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card-img">
        <img
          src={image}
          alt={product.title}
          onError={e => { e.target.src = 'https://placehold.co/300x200?text=No+Image' }}
        />
      </div>
      <div className="product-card-body">
        <Tag color="blue" style={{ marginBottom: 6 }}>{product.category?.name}</Tag>
        <h3 className="product-card-title">{product.title}</h3>
        <div className="product-card-footer">
          <span className="product-card-price">${product.price}</span>
          <Button
            type={inCart ? 'default' : 'primary'}
            icon={<ShoppingCartOutlined />}
            size="small"
            onClick={handleAdd}
          >
            {inCart ? `В корзине (${inCart.quantity})` : 'В корзину'}
          </Button>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
