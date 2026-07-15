import { useRouteError, Link } from 'react-router-dom'
import { Button, Result } from 'antd'

function ErrorPage() {
  const error = useRouteError()

  return (
    <Result
      status="500"
      title="Что-то пошло не так"
      subTitle={error?.message || 'Неизвестная ошибка'}
      extra={
        <Link to="/">
          <Button type="primary">На главную</Button>
        </Link>
      }
    />
  )
}

export default ErrorPage
