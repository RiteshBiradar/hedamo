import React, { useState, useCallback } from 'react'
import { mockProducts, categories, statuses } from './data/mockData'
import { searchProducts, filterProducts, sortProducts } from './utils/helpers'
import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail'
import './App.css'

function App() {
  const [view, setView] = useState('list')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [sortBy, setSortBy] = useState('updated-newest')
  const [isLoading, setIsLoading] = useState(false)

  const filteredProducts = useCallback(() => {
    let result = searchProducts(mockProducts, searchQuery)
    result = filterProducts(result, selectedCategory, selectedStatus)
    result = sortProducts(result, sortBy)
    return result
  }, [searchQuery, selectedCategory, selectedStatus, sortBy])()

  const handleProductClick = (product) => {
    setIsLoading(true)
    // Simulate loading delay for smoothness
    setTimeout(() => {
      setSelectedProduct(product)
      setView('detail')
      setIsLoading(false)
    }, 150)
  }

  const handleBackClick = () => {
    setIsLoading(true)
    setTimeout(() => {
      setView('list')
      setSelectedProduct(null)
      setIsLoading(false)
    }, 150)
  }

  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
  }

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
  }

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value)
  }

  const handleSortChange = (e) => {
    setSortBy(e.target.value)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
    setSelectedStatus('')
    setSortBy('updated-newest')
  }

  const hasActiveFilters = searchQuery || selectedCategory || selectedStatus

  return (
    <div className={`app ${isLoading ? 'app--loading' : ''}`}>
      {view === 'list' ? (
        <ProductList
          products={filteredProducts}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedStatus={selectedStatus}
          sortBy={sortBy}
          categories={categories}
          statuses={statuses}
          onSearch={handleSearch}
          onCategoryChange={handleCategoryChange}
          onStatusChange={handleStatusChange}
          onSortChange={handleSortChange}
          onProductClick={handleProductClick}
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
          isLoading={isLoading}
        />
      ) : (
        <ProductDetail
          product={selectedProduct}
          onBackClick={handleBackClick}
          isLoading={isLoading}
        />
      )}
    </div>
  )
}

export default App
