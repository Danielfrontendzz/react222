import axios from 'axios'

const instance = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1',
})

export const getProducts = async () => {
  const { data } = await instance.get('/products?limit=30')
  return data
}

export const getProductById = async (id) => {
  const { data } = await instance.get(`/products/${id}`)
  return data
}
