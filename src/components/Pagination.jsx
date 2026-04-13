import { useProducts } from '../context/ProductContext.jsx'

export default function Pagination() {
  const { state, dispatch, totalPages } = useProducts()
  const { currentPage } = state

  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        className="page-btn"
        onClick={() => dispatch({ type: 'SET_PAGE', payload: currentPage - 1 })}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        ‹
      </button>

      {pages.map((page) => (
        <button
          key={page}
          className={`page-btn ${page === currentPage ? 'active' : ''}`}
          onClick={() => dispatch({ type: 'SET_PAGE', payload: page })}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      <button
        className="page-btn"
        onClick={() => dispatch({ type: 'SET_PAGE', payload: currentPage + 1 })}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  )
}
