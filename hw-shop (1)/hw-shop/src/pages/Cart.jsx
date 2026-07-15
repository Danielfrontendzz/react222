import { Link } from 'react-router-dom'
import { Button, Empty, Divider } from 'antd'
import { DeleteOutlined, PlusOutlined, MinusOutlined } from '@ant-design/icons'
import useCartStore from '../store/cartStore'

function Cart() {
  const items = useCartStore(s => s.items)
  const removeFromCart = useCartStore(s => s.removeFromCart)
  const addToCart = useCartStore(s => s.addToCart)
  const decreaseQuantity = useCartStore(s => s.decreaseQuantity)
  const clearCart = useCartStore(s => s.clearCart)
  const getTotalPrice = useCartStore(s => s.getTotalPrice)

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <h1 className="page-title">Корзина</h1>
        <Empty
          description="Корзина пуста"
          style={{ marginTop: 60 }}
        >
          <Link to="/products">
            <Button type="primary">Перейти к товарам</Button>
          </Link>
        </Empty>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="page-title">Корзина</h1>
        <Button danger onClick={clearCart}>Очистить корзину</Button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map(item => {
            const image = item.images?.[0]?.replace(/["\[\]]/g, '') || 'https://placehold.co/80x80?text=No'

            return (
              <div key={item.id} className="cart-item">
                <img
                  src={image}
                  alt={item.title}
                  className="cart-item-img"
                  onError={e => { e.target.src = 'https://placehold.co/80x80?text=No' }}
                />
                <div className="cart-item-info">
                  <Link to={`/products/${item.id}`} className="cart-item-title">
                    {item.title}
                  </Link>
                  <span className="cart-item-price">${item.price}</span>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button className="qty-btn" onClick={() => decreaseQuantity(item.id)}>
                      <MinusOutlined />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => addToCart(item)}>
                      <PlusOutlined />
                    </button>
                  </div>
                  <span className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</span>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <DeleteOutlined />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        <div className="cart-summary">
          <h2>Итого</h2>
          <Divider />
          <div className="summary-row">
            <span>Товаров</span>
            <span>{items.reduce((s, i) => s + i.quantity, 0)} шт.</span>
          </div>
          <div className="summary-row summary-total">
            <span>Сумма</span>
            <span>${getTotalPrice().toFixed(2)}</span>
          </div>
          <Button type="primary" size="large" block style={{ marginTop: 20 }}>
            Оформить заказ
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Cart
