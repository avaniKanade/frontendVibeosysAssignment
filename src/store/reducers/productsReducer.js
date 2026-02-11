const UNIT_OPTIONS = ['ml', 'ltr', 'gm', 'kg', 'mtr', 'mm', 'box', 'units']
const CATEGORY_OPTIONS = ['Finished', 'Semi finished', 'Subsidiary']

function nextId(items) {
  const ids = items.map((i) => i.id).filter((id) => typeof id === 'number')
  if (ids.length === 0) return 1
  return Math.max(...ids) + 1
}

function calcMaterialTotal(quantity, price) {
  const totalPrice = (Number(quantity) || 0) * (Number(price) || 0)
  const taxAmt = totalPrice * 0.1
  const totalAmount = totalPrice + taxAmt
  return { totalPrice, taxAmt, totalAmount }
}

function calcProductTotalCost(materials) {
  return materials.reduce((sum, m) => sum + (m.totalAmount || 0), 0)
}

const initialState = {
  products: [],
}

function productsReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      const product = action.payload
      const id = nextId(state.products)
      const totalCost = calcProductTotalCost(product.materials)
      const newProduct = {
        ...product,
        id,
        totalCost,
      }
      return {
        ...state,
        products: [...state.products, newProduct],
      }
    }
    case 'UPDATE_PRODUCT': {
      const product = action.payload
      const totalCost = calcProductTotalCost(product.materials)
      const updated = { ...product, totalCost }
      return {
        ...state,
        products: state.products.map((p) => (p.id === product.id ? updated : p)),
      }
    }
    case 'DELETE_PRODUCT': {
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      }
    }
    default:
      return state
  }
}

export default productsReducer
export { UNIT_OPTIONS, CATEGORY_OPTIONS, calcMaterialTotal, calcProductTotalCost, nextId }
