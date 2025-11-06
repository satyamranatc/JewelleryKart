import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductForm from '../components/ProductForm.jsx'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const Admin = () => {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const res = await axios.get(`${API_BASE}/api/products`)
      setProducts(res.data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (data) => {
    await axios.post(`${API_BASE}/api/products`, data)
    await load()
  }

  const handleUpdate = async (id, data) => {
    await axios.put(`${API_BASE}/api/products/${id}`, data)
    setEditing(null)
    await load()
  }

  const handleDelete = async (id) => {
    // optional confirm
    await axios.delete(`${API_BASE}/api/products/${id}`)
    await load()
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6">Admin</h2>
      <div className="mb-8 p-4 border border-gray-200 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Add New Product</h3>
        <ProductForm onSubmit={handleCreate} submitLabel="Add" />
      </div>

      <div className="p-4 border border-gray-200 rounded-xl overflow-x-auto">
        <h3 className="text-xl font-semibold mb-4">Manage Products</h3>
        {loading ? (
          <div className="text-gray-600">Loading...</div>
        ) : (
          <table className="min-w-full text-left">
            <thead>
              <tr className="text-sm text-gray-600">
                <th className="py-2 pr-4">ID</th>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Price</th>
                <th className="py-2 pr-4">Qty</th>
                <th className="py-2 pr-4">Image</th>
                <th className="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-t border-gray-200 align-top">
                  <td className="py-3 pr-4">{p.id}</td>
                  <td className="py-3 pr-4">{editing === p.id ? (
                    <ProductForm initialValues={p} onSubmit={(data) => handleUpdate(p.id, data)} submitLabel="Update" onCancel={() => setEditing(null)} />
                  ) : (
                    <div>
                      <div className="font-semibold text-black">{p.name}</div>
                      <div className="text-sm text-gray-600 max-w-md line-clamp-2">{p.description}</div>
                    </div>
                  )}</td>
                  <td className="py-3 pr-4">{p.type}</td>
                  <td className="py-3 pr-4">${Number(p.price).toFixed(2)}</td>
                  <td className="py-3 pr-4">{p.quantity}</td>
                  <td className="py-3 pr-4 truncate max-w-[200px]">{p.image_url || '-'}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    {editing === p.id ? null : (
                      <div className="flex gap-2">
                        <button onClick={() => setEditing(p.id)} className="px-3 py-1 border border-gray-300 rounded-md">Edit</button>
                        <button onClick={() => handleDelete(p.id)} className="px-3 py-1 bg-red-600 text-white rounded-md">Delete</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td className="py-3 text-gray-600" colSpan={7}>No products yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Admin


