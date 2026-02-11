import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function ProductList() {
  const products = useSelector((state) => state.products)

  return (
    <div className="page">
      <h1>Product Inventory - Pune Manufacturing Unit</h1>
      <Link to="/product/new" className="btn btn-primary">
        Add New Product
      </Link>
      <table className="list-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Category</th>
            <th>Total Cost (₹)</th>
            <th>Number of raw material required</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty">
                No products yet. Add a product to get started.
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link to={`/product/${p.id}`} className="link">
                    {p.name}
                  </Link>
                </td>
                <td>{p.category}</td>
                <td>{p.totalCost != null ? p.totalCost.toFixed(2) : '0.00'}</td>
                <td>{p.materials ? p.materials.length : 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default ProductList
