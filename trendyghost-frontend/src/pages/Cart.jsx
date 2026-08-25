import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Cart() {
    const { cartItems, removeFromCart, updateQty, cartTotal } = useCart()

    if (cartItems.length === 0) {
        return (
            <div className="p-8 text-center">
                <h1 className="text-2xl font-bold text-white mb-4">Your cart is empty</h1>
                <Link to="/" className="text-purple-400 underline">Continue shopping</Link>
            </div>
        )
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Your Cart</h1>

            <div className="space-y-4">
                {cartItems.map((item) => (
                    <div
                        key={`${item.id}-${item.size}`}
                        className="bg-slate-800 rounded-xl p-4 flex items-center gap-4"
                    >
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-24 object-cover rounded-lg"
                        />

                        <div className="flex-1">
                            <p className="text-xs text-purple-400 uppercase">{item.brand}</p>
                            <p className="text-white font-medium">{item.name}</p>
                            <p className="text-slate-400 text-sm">Size: {item.size}</p>
                            <p className="text-white font-semibold mt-1">₹{item.price}</p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => updateQty(item.id, item.size, item.qty - 1)}
                                className="w-8 h-8 rounded bg-slate-700 text-white hover:bg-slate-600"
                            >
                                -
                            </button>
                            <span className="text-white w-6 text-center">{item.qty}</span>
                            <button
                                onClick={() => updateQty(item.id, item.size, item.qty + 1)}
                                className="w-8 h-8 rounded bg-slate-700 text-white hover:bg-slate-600"
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={() => removeFromCart(item.id, item.size)}
                            className="text-red-400 hover:text-red-300 text-sm ml-4"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-between items-center bg-slate-800 rounded-xl p-4">
                <span className="text-white text-lg font-semibold">Total</span>
                <span className="text-white text-xl font-bold">₹{cartTotal}</span>
            </div>
        </div>
    )
}

export default Cart