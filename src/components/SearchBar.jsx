import { useState, useEffect } from 'react'
import { useProducts } from '../context/ProductContext.jsx'

export default function SearchBar() {
  const { state, dispatch } = useProducts()
  const [value, setValue] = useState(state.search)

  // Debounce: only dispatch after 350ms of no typing
  useEffect(() => {
    const id = setTimeout(() => {
      dispatch({ type: 'SET_SEARCH', payload: value })
    }, 350)
    return () => clearTimeout(id)
  }, [value, dispatch])

  return (
    <div className="search-wrap">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search products…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Search products"
      />
      {value && (
        <button
          className="search-clear"
          onClick={() => setValue('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  )
}
