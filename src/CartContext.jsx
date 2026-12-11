import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [storeOrderId, setStoreOrderId] = useState([])

  const changeQty = (id, amount) => {
    setStoreOrderId(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, selectedQty: Math.max(1, item.selectedQty + amount) }
          : item
      )
    )
  }

  const totalItems = storeOrderId.reduce((sum, item) => sum + item.selectedQty, 0)
  const totalPrice = storeOrderId.reduce((sum, item) => sum + item.price * item.selectedQty, 0)

  return (
    <CartContext.Provider
      value={{ storeOrderId, setStoreOrderId, changeQty, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}