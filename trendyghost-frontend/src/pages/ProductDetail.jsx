import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

function ProductDetail() {
    const { id } = useParams()
    const product = products.find((p) => p.id === Number(id))
    const { addToCart } = useCart()

    const [selectedSize, setSelectedSize] = useState(null)
    const [message, setMessage] = useState('')
    const { toggleWishlist, isInWishlist } = useWishlist()
    const wishlisted = isInWishlist(product.id)

    if (!product) {
        return (
            <div className="p-8">
                <h1 className="text-2xl text-white">Product not found</h1>
                <Link to="/" className="text-purple-400 underline">Go back home</Link>
            </div>
        )
    }

    const discount = Math.round(
        ((product.mrp - product.sellingPrice) / product.mrp) * 100
    )

    const handleAddToCart = () => {
        if (!selectedSize) {
            setMessage('Please select a size first.')
            return
        }
        addToCart(product, selectedSize)
        setMessage(`Added "${product.name}" (Size: ${selectedSize}) to cart!`)
    }

    return (
        <div className="p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full rounded-xl object-cover"
                />
            </div>

            <div>
                <p className="text-sm text-purple-400 uppercase tracking-wide">{product.brand}</p>
                <h1 className="text-3xl font-bold text-white mt-1">{product.name}</h1>

                <div className="flex items-center gap-3 mt-4">
                    <span className="text-2xl font-bold text-white">₹{product.sellingPrice}</span>
                    <span className="text-slate-500 line-through">₹{product.mrp}</span>
                    <span className="text-green-400">{discount}% off</span>
                </div>

                <p className="text-slate-300 mt-4">{product.description}</p>

                <div className="mt-6">
                    <p className="text-white font-medium mb-2">Select Size</p>
                    <div className="flex gap-3 flex-wrap">
                        {product.variants.map((variant) => {
                            const outOfStock = variant.stock === 0
                            const isSelected = selectedSize === variant.size

                            return (
                                <button
                                    key={variant.size}
                                    disabled={outOfStock}
                                    onClick={() => {
                                        setSelectedSize(variant.size)
                                        setMessage('')
                                    }}
                                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition
                    ${outOfStock
                                            ? 'border-slate-700 text-slate-600 cursor-not-allowed line-through'
                                            : isSelected
                                                ? 'border-purple-400 bg-purple-400 text-slate-900'
                                                : 'border-slate-600 text-slate-300 hover:border-purple-400'
                                        }`}
                                >
                                    {variant.size}
                                </button>
                            )
                        })}
                    </div>
                </div>

                <button
                    onClick={handleAddToCart}
                    className="mt-6 w-full bg-purple-500 hover:bg-purple-400 text-white font-semibold py-3 rounded-lg transition"
                >
                    Add to Cart
                </button>
                <button
                    onClick={() => toggleWishlist(product)}
                    className="mt-3 w-full border border-slate-600 hover:border-purple-400 text-white font-medium py-3 rounded-lg transition"
                >
                    {wishlisted ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
                </button>

                {message && (
                    <p className="mt-3 text-sm text-slate-300">{message}</p>
                )}
            </div>
        </div>
    )
}

export default ProductDetail