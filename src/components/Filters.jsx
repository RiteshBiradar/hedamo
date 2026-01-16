import React from 'react'
import './Filters.css'

function Filters({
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
  onClearFilters,
  hasActiveFilters,
  resultCount
}) {
  return (
    <div className="filters">
      <div className="filters__top">
        <div className="filters__search">
          <input
            type="text"
            placeholder="Search by product name or producer…"
            value={searchQuery}
            onChange={onSearch}
            className="filters__input"
            aria-label="Search products"
          />
        </div>

        <div className="filters__result-count">
          <span className="text-tertiary">
            {resultCount === 1 ? '1 product' : `${resultCount} products`}
          </span>
        </div>
      </div>

      <div className="filters__controls">
        <div className="filters__group">
          <label htmlFor="category-filter" className="filters__label">
            Category
          </label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={onCategoryChange}
            className="filters__select"
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__group">
          <label htmlFor="status-filter" className="filters__label">
            Status
          </label>
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={onStatusChange}
            className="filters__select"
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            {statuses.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__group">
          <label htmlFor="sort-control" className="filters__label">
            Sort by
          </label>
          <select
            id="sort-control"
            value={sortBy}
            onChange={onSortChange}
            className="filters__select"
            aria-label="Sort products"
          >
            <option value="updated-newest">Last updated (newest)</option>
            <option value="updated-oldest">Last updated (oldest)</option>
            <option value="name-asc">Name (A–Z)</option>
            <option value="name-desc">Name (Z–A)</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="filters__clear"
            aria-label="Clear all filters"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}

export default Filters
