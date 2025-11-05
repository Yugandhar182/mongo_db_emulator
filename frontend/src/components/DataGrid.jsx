import './DataGrid.css'

function DataGrid({ items, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="loading">Loading items...</div>
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>No items yet</h3>
        <p>Create your first item using the form on the left</p>
      </div>
    )
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString()
  }

  return (
    <div className="data-grid-container">
      <h2>Items ({items.length})</h2>
      <div className="table-wrapper">
        <table className="data-grid">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Category</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td className="name-cell">{item.name}</td>
                <td className="description-cell">{item.description}</td>
                <td className="price-cell">${item.price?.toFixed(2) || '0.00'}</td>
                <td className="quantity-cell">{item.quantity || 0}</td>
                <td className="category-cell">{item.category || 'N/A'}</td>
                <td className="date-cell">{formatDate(item.createdAt)}</td>
                <td className="actions-cell">
                  <button
                    className="btn-edit"
                    onClick={() => onEdit(item)}
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(item._id)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataGrid
