import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard.jsx'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const Products = () => {
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/products`)
        setProducts(res.data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const types = useMemo(() => {
    const set = new Set(products.map(p => p.type))
    return Array.from(set)
  }, [products])

  const filtered = products.filter(p => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase())
    const matchesType = typeFilter ? p.type === typeFilter : true
    return matchesQuery && matchesType
  })

  return (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6">Products</h2>
      <div className="flex flex-wrap gap-3 items-center mb-6">
        <input
          placeholder="Search by name"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2"
        />
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border border-gray-300 rounded-md px-3 py-2">
          <option value="">All Types</option>
          {types.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      {loading ? (
        <div className="text-gray-600">Loading...</div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
          {filtered.length === 0 && (
            <div className="text-gray-600">No products found.</div>
          )}
        </div>
      )}
    </div>
  )
}

export default Products


