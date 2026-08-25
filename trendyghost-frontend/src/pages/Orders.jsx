import { orders } from '../data/orders'

const statusStyles = {
    "to-place": "bg-yellow-500/20 text-yellow-400",
    "placed": "bg-blue-500/20 text-blue-400",
    "shipped": "bg-purple-500/20 text-purple-400",
    "delivered": "bg-green-500/20 text-green-400",
    "cancelled": "bg-red-500/20 text-red-400"
}

const statusLabels = {
    "to-place": "To Be Placed",
    "placed": "Placed",
    "shipped": "Shipped",
    "delivered": "Delivered",
    "cancelled": "Cancelled"
}

function Orders() {
    if (orders.length === 0) {
        return (
            <div className="p-8 text-center">
                <h1 className="text-2xl font-bold text-white">No orders yet</h1>
            </div>
        )
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Your Orders</h1>

            <div className="space-y-5">
                {orders.map((order) => (
                    <div key={order.orderId} className="bg-slate-800 rounded-xl p-5">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                            <div>
                                <p className="text-white font-semibold">Order #{order.orderId}</p>
                                <p className="text-slate-400 text-sm">Placed on {order.createdAt}</p>
                            </div>
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[order.status]}`}
                            >
                                {statusLabels[order.status]}
                            </span>
                        </div>

                        <div className="mt-4 space-y-2">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-sm">
                                    <span className="text-slate-300">
                                        {item.name} (Size: {item.size}) × {item.qty}
                                    </span>
                                    <span className="text-slate-300">₹{item.priceAtOrder * item.qty}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center">
                            <span className="text-slate-400 text-sm">
                                {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid Online'} ·{' '}
                                <span className={order.paymentStatus === 'paid' ? 'text-green-400' : 'text-yellow-400'}>
                                    {order.paymentStatus}
                                </span>
                            </span>
                            <span className="text-white font-bold">₹{order.totalAmount}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Orders