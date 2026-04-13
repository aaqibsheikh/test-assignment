import { useProducts } from '../context/ProductContext.jsx'

const OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'name-asc', label: 'Name: A → Z' },
  { value: 'name-desc', label: 'Name: Z → A' },
]

export default function SortControl() {
  const { state, dispatch } = useProducts()

  return (
    <div className="sort-wrap">
      <label htmlFor="sort-select" className="sort-label">Sort by:</label>
      <select
        id="sort-select"
        className="sort-select"
        value={state.sortBy}
        onChange={(e) => dispatch({ type: 'SET_SORT', payload: e.target.value })}
      >
        {OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}
