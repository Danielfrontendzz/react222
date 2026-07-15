import { Outlet, useNavigation } from 'react-router-dom'
import { Spin } from 'antd'
import Navbar from './Navbar'

function Layout() {
  const navigation = useNavigation()
  const loading = navigation.state === 'loading'

  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        {loading ? (
          <div className="loading-screen">
            <Spin size="large" />
          </div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  )
}

export default Layout
