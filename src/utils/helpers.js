export const formatDate = (isoString) => {
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export const formatDateTime = (isoString) => {
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const searchProducts = (products, query) => {
  if (!query.trim()) return products
  
  const lowerQuery = query.toLowerCase()
  return products.filter(product =>
    product.name.toLowerCase().includes(lowerQuery) ||
    product.producer.toLowerCase().includes(lowerQuery)
  )
}

export const filterProducts = (products, category, status) => {
  return products.filter(product => {
    const categoryMatch = !category || product.category === category
    const statusMatch = !status || product.status === status
    return categoryMatch && statusMatch
  })
}

export const sortProducts = (products, sortBy) => {
  const sorted = [...products]
  
  switch (sortBy) {
    case 'name-asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name))
    case 'name-desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name))
    case 'updated-newest':
      return sorted.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated))
    case 'updated-oldest':
      return sorted.sort((a, b) => new Date(a.lastUpdated) - new Date(b.lastUpdated))
    default:
      return sorted
  }
}

export const getStatusColorClass = (status) => {
  switch (status) {
    case 'Draft':
      return 'status-draft'
    case 'Submitted':
      return 'status-submitted'
    case 'Published':
      return 'status-published'
    default:
      return 'status-draft'
  }
}
