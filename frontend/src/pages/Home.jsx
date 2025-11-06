import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-black text-black mb-4">Welcome to Jewelry Shop</h1>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8">
        Discover exquisite pieces crafted with precision and passion. Explore rings, necklaces, bracelets, and more.
      </p>
      <Link to="/products" className="px-6 py-3 bg-black text-white rounded-md font-semibold">View Products</Link>
    </div>
  )
}

export default Home


