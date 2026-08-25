import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

function Home() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-6">New Arrivals</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default Home