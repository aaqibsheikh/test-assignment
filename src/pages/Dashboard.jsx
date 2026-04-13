import { useProducts } from '../context/ProductContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SortControl from '../components/SortControl.jsx'
import Pagination from '../components/Pagination.jsx'

export default function Dashboard() {
  const { state, paginated, filtered } = useProducts()
  const { loading, error } = state

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Product Listing</h1>
        <p className="dashboard-subtitle">
          {!loading && !error && `${filtered.length} products found`}
        </p>
      </div>

      <div className="controls">
        <SearchBar />
        <SortControl />
      </div>

      {loading && (
        <div className="state-box">
          <div className="spinner" aria-label="Loading…" />
          <p>Loading products…</p>
        </div>
      )}

      {error && (
        <div className="state-box error-box">
          <p className="error-icon">⚠️</p>
          <p className="error-msg">Failed to load products: {error}</p>
          <p className="error-hint">Please check your connection and try refreshing.</p>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="state-box">
          <p className="empty-icon">🔍</p>
          <p>No products match your search.</p>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <>
          <div className="product-grid">
            {paginated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination />
        </>
      )}
    </section>
  )
}
