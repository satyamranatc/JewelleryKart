const ProductCard = ({ product }) => {
  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-white hover:shadow-md transition-shadow">
      {product.image_url ? (
        <img src={product.image_url} alt={product.name} className="w-full h-40 object-cover rounded-md mb-3" />
      ) : (
        <div className="w-full h-40 bg-gray-100 rounded-md mb-3" />
      )}
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-lg font-bold text-black">{product.name}</h3>
        <span className="text-black font-semibold">${Number(product.price).toFixed(2)}</span>
      </div>
      <div className="text-sm text-gray-600">Type: {product.type} • Qty: {product.quantity}</div>
      {product.description && (
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{product.description}</p>
      )}
    </div>
  )
}

export default ProductCard


