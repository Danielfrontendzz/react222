import { create } from 'zustand'

const useCartStore = create((set, get) => ({
  items: [],

  addToCart: (product) => {
    const items = get().items
    const existing = items.find(i => i.id === product.id)

    if (existing) {
      set({
        items: items.map(i =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      })
    } else {
      set({ items: [...items, { ...product, quantity: 1 }] })
    }
  },

  removeFromCart: (id) => {
    set({ items: get().items.filter(i => i.id !== id) })
  },

  decreaseQuantity: (id) => {
    const items = get().items
    const item = items.find(i => i.id === id)

    if (item.quantity === 1) {
      set({ items: items.filter(i => i.id !== id) })
    } else {
      set({
        items: items.map(i =>
          i.id === id ? { ...i, quantity: i.quantity - 1 } : i
        ),
      })
    }
  },

  clearCart: () => set({ items: [] }),

  getTotalCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
  getTotalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
}))

export default useCartStore
