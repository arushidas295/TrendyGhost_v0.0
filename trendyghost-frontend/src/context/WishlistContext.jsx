import { createContext, useContext, useState } from 'react'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
    const [wishlistItems, setWishlistItems] = useState([])

    const isInWishlist = (id) => {
        return wishlistItems.some((item) => item.id === id)
    }

    const toggleWishlist = (product) => {
        setWishlistItems((prev) => {
            const exists = prev.some((item) => item.id === product.id)

            if (exists) {
                // remove it
                return prev.filter((item) => item.id !== product.id)
            }

            // add it
            return [
                ...prev,
                {
                    id: product.id,
                    name: product.name,
                    brand: product.brand,
                    image: product.images[0],
                    price: product.sellingPrice,
                    mrp: product.mrp
                }
            ]
        })
    }

    const removeFromWishlist = (id) => {
        setWishlistItems((prev) => prev.filter((item) => item.id !== id))
    }

    return (
        <WishlistContext.Provider
            value={{ wishlistItems, toggleWishlist, isInWishlist, removeFromWishlist }}
        >
            {children}
        </WishlistContext.Provider>
    )
}

export function useWishlist() {
    return useContext(WishlistContext)
}