import React from 'react'
import { formatDate, formatDateTime, getStatusColorClass } from '../utils/helpers'
import './ProductDetail.css'

function ProductDetail({ product, onBackClick, isLoading }) {
  if (!product) {
    return null
  }

  const statusClass = getStatusColorClass(product.status)

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onBackClick()
    }
  }

  React.useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className={`app-page fade-enter ${isLoading ? 'app-page--loading' : ''}`}>
      <div className="detail-header">
        <button
          onClick={onBackClick}
          className="detail-header__back"
          aria-label="Back to product list"
        >
          ← Back to list
        </button>
        <h1>{product.name}</h1>
      </div>

      <div className="detail-content">
        <div className="detail-layout">
          {/* Main content */}
          <div className="detail-main">
            {/* Disclosure Summary */}
            <section className="detail-section">
              <h2>Disclosure Summary</h2>
              <div className="disclosure-summary">
                <div className="disclosure-summary__item">
                  <span className="disclosure-summary__label">Producer</span>
                  <p className="disclosure-summary__value">{product.producer}</p>
                </div>
                <div className="disclosure-summary__item">
                  <span className="disclosure-summary__label">Status</span>
                  <span className={`badge ${statusClass}`}>
                    {product.status}
                  </span>
                </div>
                <div className="disclosure-summary__item">
                  <span className="disclosure-summary__label">Declared on</span>
                  <p className="disclosure-summary__value">
                    {formatDateTime(product.declaredOn)}
                  </p>
                </div>
                <div className="disclosure-summary__item">
                  <span className="disclosure-summary__label">Evidence attached</span>
                  <p className="disclosure-summary__value">
                    {product.evidenceCount === 1
                      ? '1 document'
                      : `${product.evidenceCount} documents`}
                  </p>
                </div>
              </div>
            </section>

            {/* Version History */}
            <section className="detail-section">
              <h2>Version History</h2>
              <div className="version-timeline">
                {product.versions.map((version, index) => {
                  const versionStatusClass = getStatusColorClass(version.status)
                  return (
                    <div key={index} className="version-item">
                      <div className="version-item__marker" />
                      <div className="version-item__content">
                        <div className="version-item__header">
                          <span className="version-item__date">
                            {formatDate(version.date)}
                          </span>
                          <span className={`badge ${versionStatusClass}`}>
                            {version.status}
                          </span>
                        </div>
                        <p className="version-item__description">
                          {version.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Disclaimer */}
            <section className="detail-section detail-section--disclaimer">
              <div className="disclaimer">
                <p className="disclaimer__text">
                  <strong>Disclaimer.</strong> This page presents producer-declared
                  information; it is not certification or verification.
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="detail-sidebar">
            <div className="detail-info-box">
              <h3>Product Information</h3>
              <dl className="detail-info-list">
                <dt>Category</dt>
                <dd>{product.category}</dd>

                <dt>Last Updated</dt>
                <dd>{formatDate(product.lastUpdated)}</dd>

                <dt>Product ID</dt>
                <dd className="text-tertiary">{product.id}</dd>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
