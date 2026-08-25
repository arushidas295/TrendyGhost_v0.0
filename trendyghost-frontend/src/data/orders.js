export const orders = [
    {
        orderId: "TG10001",
        items: [
            { productId: 1, name: "Oversized Graphic Tee - Ghost Print", size: "M", qty: 1, priceAtOrder: 649 },
            { productId: 3, name: "Anime Hoodie - Limited Edition", size: "L", qty: 1, priceAtOrder: 1799 }
        ],
        status: "delivered",
        paymentMethod: "online",
        paymentStatus: "paid",
        totalAmount: 2448,
        createdAt: "2025-07-14"
    },
    {
        orderId: "TG10002",
        items: [
            { productId: 2, name: "Streetwear Cargo Pants", size: "32", qty: 2, priceAtOrder: 1299 }
        ],
        status: "shipped",
        paymentMethod: "cod",
        paymentStatus: "pending",
        totalAmount: 2598,
        createdAt: "2025-08-02"
    },
    {
        orderId: "TG10003",
        items: [
            { productId: 4, name: "Classic Denim Jacket", size: "M", qty: 1, priceAtOrder: 2199 }
        ],
        status: "to-place",
        paymentMethod: "online",
        paymentStatus: "paid",
        totalAmount: 2199,
        createdAt: "2025-08-20"
    }
]