import { useState, useEffect } from 'react'
import DataGrid from './components/DataGrid'
import ItemForm from './components/ItemForm'
import api from './services/api'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchItems = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.getItems()
      setItems(data)
    } catch (err) {
      setError('Failed to fetch items: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleCreate = async (itemData) => {
    try {
      setError(null)
      const newItem = await api.createItem(itemData)
      setItems([...items, newItem])
    } catch (err) {
      setError('Failed to create item: ' + err.message)
      throw err
    }
  }

  const handleUpdate = async (id, itemData) => {
    try {
      setError(null)
      const updatedItem = await api.updateItem(id, itemData)
      setItems(items.map(item => item._id === id ? updatedItem : item))
      setEditingItem(null)
    } catch (err) {
      setError('Failed to update item: ' + err.message)
      throw err
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return
    }
    try {
      setError(null)
      await api.deleteItem(id)
      setItems(items.filter(item => item._id !== id))
    } catch (err) {
      setError('Failed to delete item: ' + err.message)
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
  }

  const handleCancelEdit = () => {
    setEditingItem(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>MongoDB Grid CRUD Operations</h1>
        <p>Full-stack CRUD application with React and MongoDB</p>
      </header>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      <div className="app-container">
        <div className="form-section">
          <ItemForm
            onSubmit={editingItem ? handleUpdate : handleCreate}
            editingItem={editingItem}
            onCancel={handleCancelEdit}
          />
        </div>

        <div className="grid-section">
          <DataGrid
            items={items}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loading={loading}
          />
        </div>
      </div>
    </div>
  )
}

export default App
