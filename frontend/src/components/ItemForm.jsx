import { useState, useEffect } from 'react'
import './ItemForm.css'

function ItemForm({ onSubmit, editingItem, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: ''
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name || '',
        description: editingItem.description || '',
        price: editingItem.price || '',
        quantity: editingItem.quantity || '',
        category: editingItem.category || ''
      })
    }
  }, [editingItem])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price) || 0,
        quantity: parseInt(formData.quantity) || 0
      }

      if (editingItem) {
        await onSubmit(editingItem._id, data)
      } else {
        await onSubmit(data)
      }

      // Reset form only if creating new item
      if (!editingItem) {
        setFormData({
          name: '',
          description: '',
          price: '',
          quantity: '',
          category: ''
        })
      }
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = () => {
    if (editingItem && onCancel) {
      onCancel()
    }
    setFormData({
      name: '',
      description: '',
      price: '',
      quantity: '',
      category: ''
    })
  }

  return (
    <div className="item-form-container">
      <h2>{editingItem ? 'Edit Item' : 'Create New Item'}</h2>
      <form onSubmit={handleSubmit} className="item-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter item name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Enter item description"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity *</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Enter category"
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-submit"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : (editingItem ? 'Update' : 'Create')}
          </button>
          <button
            type="button"
            className="btn-reset"
            onClick={handleReset}
            disabled={submitting}
          >
            {editingItem ? 'Cancel' : 'Reset'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ItemForm
