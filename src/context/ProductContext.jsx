import { createContext, useContext, useReducer, useEffect } from 'react'

const ProductContext = createContext(null)

const initialState = {
  products: [],
  loading: false,
  error: null,
  search: '',
  sortBy: 'default',
  currentPage: 1,
  itemsPerPage: 8,
}

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null }
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, products: action.payload }
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload }
    case 'SET_SEARCH':
      return { ...state, search: action.payload, currentPage: 1 }
    case 'SET_SORT':
      return { ...state, sortBy: action.payload, currentPage: 1 }
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload }
    default:
      return state
  }
}

export function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    dispatch({ type: 'FETCH_START' })
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`)
        return res.json()
      })
      .then((data) => dispatch({ type: 'FETCH_SUCCESS', payload: data }))
      .catch((err) => dispatch({ type: 'FETCH_ERROR', payload: err.message }))
  }, [])

  const filtered = state.products.filter((p) =>
    p.title.toLowerCase().includes(state.search.toLowerCase())
  )

  const sorted = [...filtered].sort((a, b) => {
    if (state.sortBy === 'price-asc') return a.price - b.price
    if (state.sortBy === 'price-desc') return b.price - a.price
    if (state.sortBy === 'name-asc') return a.title.localeCompare(b.title)
    if (state.sortBy === 'name-desc') return b.title.localeCompare(a.title)
    return 0
  })

  const totalPages = Math.ceil(sorted.length / state.itemsPerPage)
  const paginated = sorted.slice(
    (state.currentPage - 1) * state.itemsPerPage,
    state.currentPage * state.itemsPerPage
  )

  return (
    <ProductContext.Provider
      value={{ state, dispatch, filtered: sorted, paginated, totalPages }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  return useContext(ProductContext)
}
