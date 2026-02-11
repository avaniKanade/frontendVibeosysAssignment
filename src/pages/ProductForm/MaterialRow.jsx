import { UNIT_OPTIONS } from '../../store/reducers/productsReducer'

function MaterialRow({ material, index, onUpdate, onRemove, canRemove }) {
  return (
    <div className="material-block">
      <h3>Material {index + 1}</h3>
      <div className="form-grid">
        <div className="form-row">
          <label>Material ID</label>
          <input
            type="text"
            value={material.materialId}
            onChange={(e) => onUpdate('materialId', e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Name</label>
          <input
            type="text"
            value={material.name}
            onChange={(e) => onUpdate('name', e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Unit of Measure</label>
          <select
            value={material.unitOfMeasure}
            onChange={(e) => onUpdate('unitOfMeasure', e.target.value)}
          >
            {UNIT_OPTIONS.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Quantity</label>
          <input
            type="number"
            min="0"
            step="any"
            value={material.quantity || ''}
            onChange={(e) => onUpdate('quantity', e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Price (₹)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={material.price || ''}
            onChange={(e) => onUpdate('price', e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Total Price (₹)</label>
          <input
            type="text"
            value={material.totalPrice != null ? material.totalPrice.toFixed(2) : '0.00'}
            readOnly
            className="readonly"
          />
        </div>
        <div className="form-row">
          <label>Tax 10% (₹)</label>
          <input
            type="text"
            value={material.taxAmt != null ? material.taxAmt.toFixed(2) : '0.00'}
            readOnly
            className="readonly"
          />
        </div>
        <div className="form-row">
          <label>Total Amount (₹)</label>
          <input
            type="text"
            value={material.totalAmount != null ? material.totalAmount.toFixed(2) : '0.00'}
            readOnly
            className="readonly"
          />
        </div>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="btn btn-remove"
        disabled={!canRemove}
      >
        Remove Material
      </button>
    </div>
  )
}

export default MaterialRow
