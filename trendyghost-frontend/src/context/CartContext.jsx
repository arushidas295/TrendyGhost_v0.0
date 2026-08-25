import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([])

    const addToCart = (product, size) => {
        setCartItems((prev) => {
            // check if this exact product+size is already in cart
            const existing = prev.find(
                (item) => item.id === product.id && item.size === size
            )

            if (existing) {
                // increase quantity
                return prev.map((item) =>
                    item.id === product.id && item.size === size
                        ? { ...item, qty: item.qty + 1 }
                        : item
                )
            }

            // add new item
            return [
                ...prev,
                {
                    id: product.id,
                    name: product.name,
                    brand: product.brand,
                    image: product.images[0],
                    price: product.sellingPrice,
                    size,
                    qty: 1
                }
            ]
        })
    }

    const removeFromCart = (id, size) => {
        setCartItems((prev) =>
            prev.filter((item) => !(item.id === id && item.size === size))
        )
    }

    const updateQty = (id, size, newQty) => {
        if (newQty < 1) return
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id && item.size === size ? { ...item, qty: newQty } : item
            )
        )
    }

    const cartTotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    )

    const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)

    return (
        <CartContext.Provider
            value={{ cartItems, addToCart, removeFromCart, updateQty, cartTotal, cartCount }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    return useContext(CartContext)
}