import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
    const { cartCount } = useCart()

    return (
        <nav className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-white">
                Trendy<span className="text-purple-400">Ghost</span> 👻
            </Link>

            <div className="flex items-center gap-6 text-slate-300">
                <Link to="/" className="hover:text-white transition">Home</Link>
                <Link to="/wishlist" className="hover:text-white transition">Wishlist</Link>
                <Link to="/cart" className="hover:text-white transition">
                    Cart {cartCount > 0 && <span className="text-purple-400">({cartCount})</span>}
                </Link>
                <Link to="/orders" className="hover:text-white transition">Orders</Link>
            </div>
        </nav>
    )
}

export default Navbar