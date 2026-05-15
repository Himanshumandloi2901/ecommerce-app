import React from "react"
import { useState, useEffect } from "react"

import Navbar from "../components/Navbar"
import SearchFilter from "../components/SearchFilter"
import ProductCard from "../components/ProductCard"
import ProductModal from "../components/ProductModal"
import ProductDetailsModal from "../components/ProductDetailsModal"
import productApi from "../api/productApi"

function Dashboard() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts()
  }, [])

  // Filter products based on search and category
  useEffect(() => {
    let filtered = products

    if (search) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category) {
      filtered = filtered.filter(
        (product) => product.category === category
      )
    }

    setFilteredProducts(filtered)
  }, [search, category, products])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await productApi.getProducts(1, 100, search)
      setProducts(response.data.data.products)
    } catch (err) {
      const message = err.response?.data?.message || "Failed to fetch products"
      setError(message)
      console.error("Fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return
    }

    try {
      await productApi.deleteProduct(id)
      setProducts((prev) => prev.filter((product) => product._id !== id))
      alert("Product deleted successfully")
    } catch (err) {
      const message = err.response?.data?.message || "Failed to delete product"
      alert(message)
      console.error("Delete error:", err)
    }
  }

  const handleAddProduct = () => {
    setEditProduct(null)
    setIsModalOpen(true)
  }

  const handleEdit = (product) => {
    setEditProduct(product)
    setIsModalOpen(true)
  }

  const handleSaveProduct = async (productData) => {
    try {
      if (editProduct) {
        // Update product
        const response = await productApi.updateProduct(editProduct._id, productData)
        setProducts((prev) =>
          prev.map((product) =>
            product._id === editProduct._id ? response.data.data : product
          )
        )
        alert("Product updated successfully")
      } else {
        // Create product
        const response = await productApi.createProduct(productData)
        setProducts((prev) => [response.data.data, ...prev])
        alert("Product created successfully")
      }
      setIsModalOpen(false)
      setEditProduct(null)
    } catch (err) {
      const message = err.response?.data?.message || "Failed to save product"
      alert(message)
      console.error("Save error:", err)
    }
  }

  const handleView = (product) => {
    setSelectedProduct(product)
    setIsDetailsOpen(true)
  }

  const handleSearch = (searchValue) => {
    setSearch(searchValue)
  }

  const handleCategoryFilter = (categoryValue) => {
    setCategory(categoryValue)
  }

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-xl font-semibold text-gray-600">
            Loading products...
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />

      <div className="p-4 md:p-6">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <SearchFilter
          onAdd={handleAddProduct}
          onSearch={handleSearch}
          onCategoryFilter={handleCategoryFilter}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onDelete={handleDelete}
                onEdit={handleEdit}
                onView={handleView}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-gray-500">
              No products found
            </div>
          )}
        </div>
      </div>

      {/* ADD / EDIT MODAL */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        editProduct={editProduct}
      />

      {/* DETAILS MODAL */}
      <ProductDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        product={selectedProduct}
      />
    </div>
  )
}

export default Dashboard