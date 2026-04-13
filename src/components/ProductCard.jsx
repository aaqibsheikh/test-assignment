export default function ProductCard({ product }) {
  const { title, image, price, category, rating } = product

  return (
    <article className="product-card">
      <div className="card-image-wrap">
        <img src={image} alt={title} className="card-image" loading="lazy" />
      </div>
      <div className="card-body">
        <span className="card-category">{category}</span>
        <h3 className="card-title">{title}</h3>
        <div className="card-footer">
          <span className="card-price">${price.toFixed(2)}</span>
          <span className="card-rating">
            ★ {rating?.rate ?? '—'}{' '}
            <span className="rating-count">({rating?.count ?? 0})</span>
          </span>
        </div>
      </div>
    </article>
  )
}
