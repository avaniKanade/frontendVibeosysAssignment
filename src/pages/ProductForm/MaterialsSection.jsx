import MaterialRow from './MaterialRow'

function MaterialsSection({ materials, onAddMaterial, onUpdateMaterial, onRemoveMaterial, subTotal }) {
  return (
    <div className="materials-section">
      <div className="section-header">
        <h2>Materials</h2>
        <button type="button" onClick={onAddMaterial} className="btn btn-add">
          Product +
        </button>
      </div>
      {materials.map((mat, index) => (
        <MaterialRow
          key={mat.id}
          material={mat}
          index={index}
          onUpdate={(field, value) => onUpdateMaterial(index, field, value)}
          onRemove={() => onRemoveMaterial(index)}
          canRemove={materials.length > 1}
        />
      ))}
      <div className="subtotal-row">
        <strong>Sub Total (Total cost of all materials): ₹ {subTotal.toFixed(2)}</strong>
      </div>
    </div>
  )
}

export default MaterialsSection
