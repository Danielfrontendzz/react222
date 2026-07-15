import { Link } from 'react-router-dom'
import { Button } from 'antd'

function Home() {
  return (
    <div className="home">
      <div className="home-hero">
        <h1>Добро пожаловать в ShopApp</h1>
        <p>Найдите всё что нужно в нашем каталоге товаров</p>
        <Link to="/products">
          <Button type="primary" size="large">Перейти к товарам</Button>
        </Link>
      </div>

      <div className="home-features">
        <div className="feature-card">
          <span>🚀</span>
          <h3>Быстрая доставка</h3>
          <p>Доставим за 1-2 дня</p>
        </div>
        <div className="feature-card">
          <span>💎</span>
          <h3>Качество</h3>
          <p>Только проверенные товары</p>
        </div>
        <div className="feature-card">
          <span>🔒</span>
          <h3>Безопасность</h3>
          <p>Защищённая оплата</p>
        </div>
      </div>
    </div>
  )
}

export default Home
