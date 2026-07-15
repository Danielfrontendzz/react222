import { Link, useLocation } from 'react-router-dom'
import { Badge } from 'antd'
import { ShoppingCartOutlined } from '@ant-design/icons'
import useCartStore from '../store/cartStore'

function Navbar() {
  const { pathname } = useLocation()
  const getTotalCount = useCartStore(s => s.getTotalCount)

  const links = [
    { to: '/', label: 'Главная' },
    { to: '/products', label: 'Товары' },
  ]

  return (
    <header className="navbar">
      <div className="navbar-brand">🛍 ShopApp</div>
      <nav className="navbar-links">
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`nav-link ${pathname === link.to ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        <Link to="/cart" className={`nav-link cart-link ${pathname === '/cart' ? 'active' : ''}`}>
          <Badge count={getTotalCount()} size="small" offset={[2, -2]}>
            <ShoppingCartOutlined style={{ fontSize: 18 }} />
          </Badge>
          Корзина
        </Link>
      </nav>
    </header>
  )
}

export default Navbar
