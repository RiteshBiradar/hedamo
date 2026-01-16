import React from 'react'
import { formatDate, getStatusColorClass } from '../utils/helpers'
import './ProductCard.css'

function ProductCard({ product, onClick }) {
  const statusClass = getStatusColorClass(product.status)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <div
      className="product-card"
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${product.name} by ${product.producer}`}
    >
      <div className="product-card__header">
        <div className="product-card__title-section">
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__producer text-secondary">{product.producer}</p>
        </div>
        <span className={`product-card__badge badge ${statusClass}`}>
          {product.status}
        </span>
      </div>

      <div className="product-card__meta">
        <div className="product-card__category">
          <span className="product-card__meta-label">Category</span>
          <p>{product.category}</p>
        </div>
        <div className="product-card__updated">
          <span className="product-card__meta-label">Last Updated</span>
          <p>{formatDate(product.lastUpdated)}</p>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
