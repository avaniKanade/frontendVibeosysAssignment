import { UNIT_OPTIONS, CATEGORY_OPTIONS } from '../../store/reducers/productsReducer'

function ProductFormFields({ name, unitOfMeasure, category, expiry, onNameChange, onUnitChange, onCategoryChange, onExpiryChange }) {
  return (
    <>
      <div className="form-row">
        <label>Product Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          required
        />
      </div>
      <div className="form-row">
        <label>Unit of Measure</label>
        <select value={unitOfMeasure} onChange={(e) => onUnitChange(e.target.value)}>
          {UNIT_OPTIONS.map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <label>Category</label>
        <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <label>Expiry Date (Future date)</label>
        <input
          type="date"
          value={expiry}
          onChange={(e) => onExpiryChange(e.target.value)}
          min={new Date().toISOString().slice(0, 10)}
          required
        />
      </div>
    </>
  )
}

export default ProductFormFields
