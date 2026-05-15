import { useState } from "react"
import { useAuth } from "../context/AuthContext"

function SearchFilter({ onAdd, onSearch, onCategoryFilter }) {
  const { isAuthenticated } = useAuth()
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    if (onSearch) {
      onSearch(value)
    }
  }

  const handleCategoryChange = (e) => {
    const value = e.target.value
    setCategory(value)
    if (onCategoryFilter) {
      onCategoryFilter(value)
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-4 justify-between mb-6">
      
      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 w-full">
        
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearchChange}
          className="border p-3 rounded w-full bg-white"
        />

        <select 
          value={category}
          onChange={handleCategoryChange}
          className="border p-3 rounded w-full md:w-[250px] bg-white"
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="books">Books</option>
        </select>

      </div>

      {/* Add Product Button - Only for authenticated users */}
      {isAuthenticated && (
        <button
          onClick={onAdd}
          className="bg-blue-500 text-white px-5 py-3 rounded hover:bg-blue-600 whitespace-nowrap"
        >
          + Add Product
        </button>
      )}

    </div>
  )
}

export default SearchFilter