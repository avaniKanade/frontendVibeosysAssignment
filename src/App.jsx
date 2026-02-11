import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ProductList from './pages/ProductList'
import ProductForm from './pages/ProductForm'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <Link to="/">Vibeosys</Link>
          <Link to="/">Products</Link>
          <Link to="/product/new">Add Product</Link>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
