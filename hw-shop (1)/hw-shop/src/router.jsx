import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout'
import ErrorPage from './components/ErrorPage'
import Home from './pages/Home'
import Products, { productsLoader } from './pages/Products'
import ProductDetail, { productDetailLoader } from './pages/ProductDetail'
import Cart from './pages/Cart'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products />, loader: productsLoader },
      { path: 'products/:id', element: <ProductDetail />, loader: productDetailLoader },
      { path: 'cart', element: <Cart /> },
    ],
  },
])

export default router
