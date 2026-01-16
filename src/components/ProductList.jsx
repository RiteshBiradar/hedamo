import React from 'react'
import ProductCard from './ProductCard'
import Filters from './Filters'
import './ProductList.css'

function ProductList({
  products,
  searchQuery,
  selectedCategory,
  selectedStatus,
  sortBy,
  categories,
  statuses,
  onSearch,
  onCategoryChange,
  onStatusChange,
  onSortChange,
  onProductClick,
  onClearFilters,
  hasActiveFilters,
  isLoading
}) {
  const isEmpty = products.length === 0 && hasActiveFilters

  return (
    <div className="app-page fade-enter">
      <div className="page-header">
        <h1>Product Registry</h1>
      </div>

      <div className="page-content">
        <Filters
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedStatus={selectedStatus}
          sortBy={sortBy}
          categories={categories}
          statuses={statuses}
          onSearch={onSearch}
          onCategoryChange={onCategoryChange}
          onStatusChange={onStatusChange}
          onSortChange={onSortChange}
          onClearFilters={onClearFilters}
          hasActiveFilters={hasActiveFilters}
          resultCount={products.length}
        />

        {isEmpty ? (
          <div className="empty-state">
            <p className="empty-state__title">No products found</p>
            <p className="empty-state__description">
              Try adjusting your filters or search query
            </p>
            <button
              className="empty-state__button"
              onClick={onClearFilters}
            >
              Clear all filters
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state__title">Loading products...</p>
          </div>
        ) : (
          <div className={`product-grid ${isLoading ? 'product-grid--loading' : ''}`}>
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => onProductClick(product)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductList
