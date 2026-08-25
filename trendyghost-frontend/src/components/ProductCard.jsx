import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'

function ProductCard({ product }) {
    const { toggleWishlist, isInWishlist } = useWishlist()
    const wishlisted = isInWishlist(product.id)

    const discount = Math.round(
        ((product.mrp - product.sellingPrice) / product.mrp) * 100
    )

    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden hover:scale-[1.02] transition relative">
            <button
                onClick={(e) => {
                    e.preventDefault()
                    toggleWishlist(product)
                }}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-slate-900/70 flex items-center justify-center text-lg"
            >
                {wishlisted ? '❤️' : '🤍'}
            </button>

            <Link to={`/product/${product.id}`} className="block">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                />
                <div className="p-4">
                    <p className="text-xs text-purple-400 uppercase tracking-wide">{product.brand}</p>
                    <h3 className="text-white font-medium mt-1 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-white font-bold">₹{product.sellingPrice}</span>
                        <span className="text-slate-500 line-through text-sm">₹{product.mrp}</span>
                        <span className="text-green-400 text-sm">{discount}% off</span>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default ProductCard