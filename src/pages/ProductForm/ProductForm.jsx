import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  calcMaterialTotal,
  calcProductTotalCost,
  nextId,
} from '../../store/reducers/productsReducer'
import ProductFormFields from './ProductFormFields'
import MaterialsSection from './MaterialsSection'

function getDefaultMaterial() {
  return {
    id: null,
    materialId: '',
    name: '',
    unitOfMeasure: 'kg',
    quantity: 0,
    price: 0,
    totalPrice: 0,
    taxAmt: 0,
    totalAmount: 0,
  }
}

function ProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const isEdit = id !== 'new'
  const existingProduct = useSelector((state) =>
    state.products.find((p) => p.id === Number(id))
  )

  const [name, setName] = useState('')
  const [unitOfMeasure, setUnitOfMeasure] = useState('kg')
  const [category, setCategory] = useState('Finished')
  const [expiry, setExpiry] = useState('')
  const [materials, setMaterials] = useState([{ ...getDefaultMaterial(), id: 1 }])

  useEffect(() => {
    if (isEdit && existingProduct) {
      setName(existingProduct.name)
      setUnitOfMeasure(existingProduct.unitOfMeasure || 'kg')
      setCategory(existingProduct.category || 'Finished')
      setExpiry(existingProduct.expiry || '')
      const mats = existingProduct.materials && existingProduct.materials.length > 0
        ? existingProduct.materials.map((m, i) => ({
            ...m,
            id: m.id != null ? m.id : i + 1,
          }))
        : [{ ...getDefaultMaterial(), id: 1 }]
      setMaterials(mats)
    }
  }, [isEdit, existingProduct])

  const subTotal = calcProductTotalCost(materials)

  function addMaterial() {
    const newId = nextId(materials)
    setMaterials([...materials, { ...getDefaultMaterial(), id: newId }])
  }

  function removeMaterial(index) {
    if (materials.length <= 1) return
    setMaterials(materials.filter((_, i) => i !== index))
  }

  function updateMaterial(index, field, value) {
    const updated = materials.map((m, i) => {
      if (i !== index) return m
      const next = { ...m, [field]: value }
      if (field === 'quantity' || field === 'price') {
        const qty = field === 'quantity' ? Number(value) : m.quantity
        const price = field === 'price' ? Number(value) : m.price
        const { totalPrice, taxAmt, totalAmount } = calcMaterialTotal(qty, price)
        next.totalPrice = totalPrice
        next.taxAmt = taxAmt
        next.totalAmount = totalAmount
      }
      return next
    })
    setMaterials(updated)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const product = {
      name,
      unitOfMeasure,
      category,
      expiry,
      materials,
    }
    if (isEdit) {
      dispatch({ type: 'UPDATE_PRODUCT', payload: { ...product, id: existingProduct.id } })
    } else {
      dispatch({ type: 'ADD_PRODUCT', payload: product })
    }
    navigate('/')
  }

  if (isEdit && !existingProduct) {
    return (
      <div className="page">
        <p>Product not found.</p>
        <button type="button" onClick={() => navigate('/')}>Back to List</button>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>{isEdit ? 'Update Product' : 'Add New Product'}</h1>
      <form onSubmit={handleSubmit} className="form">
        <ProductFormFields
          name={name}
          unitOfMeasure={unitOfMeasure}
          category={category}
          expiry={expiry}
          onNameChange={setName}
          onUnitChange={setUnitOfMeasure}
          onCategoryChange={setCategory}
          onExpiryChange={setExpiry}
        />
        <MaterialsSection
          materials={materials}
          onAddMaterial={addMaterial}
          onUpdateMaterial={updateMaterial}
          onRemoveMaterial={removeMaterial}
          subTotal={subTotal}
        />
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEdit ? 'Update Product' : 'Save Product'}
          </button>
          <button type="button" onClick={() => navigate('/')} className="btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProductForm
