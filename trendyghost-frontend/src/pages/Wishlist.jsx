import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist()

  if (wishlistItems.length === 0) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Your wishlist is empty</h1>
        <Link to="/" className="text-purple-400 underline">Continue shopping</Link>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">Your Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="bg-slate-800 rounded-xl p-4 flex items-center gap-4"
          >
            <Link to={`/product/${item.id}`}>
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-24 object-cover rounded-lg"
              />
            </Link>

            <div className="flex-1">
              <p className="text-xs text-purple-400 uppercase">{item.brand}</p>
              <Link to={`/product/${item.id}`}>
                <p className="text-white font-medium hover:underline">{item.name}</p>
              </Link>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-white font-semibold">₹{item.price}</span>
                <span className="text-slate-500 line-through text-sm">₹{item.mrp}</span>
              </div>
            </div>

            <button
              onClick={() => removeFromWishlist(item.id)}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist