import { useState, useEffect } from 'react'

function AdminPage() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: '', stock: ''
  })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  function loadProducts() {
    fetch('http://localhost:5291/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const productData = {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      category: form.category,
      stock: parseInt(form.stock),
      imageUrl: ''
    }

    if (editingId) {
      fetch(`http://localhost:5291/api/products/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      }).then(() => {
        loadProducts()
        resetForm()
      })
    } else {
      fetch('http://localhost:5291/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      }).then(() => {
        loadProducts()
        resetForm()
      })
    }
  }

  function handleEdit(product) {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      stock: product.stock.toString()
    })
    setEditingId(product.id)
  }

  function handleDelete(id) {
    if (!window.confirm('Da li ste sigurni?')) return
    fetch(`http://localhost:5291/api/products/${id}`, {
      method: 'DELETE'
    }).then(() => loadProducts())
  }

  function resetForm() {
    setForm({ name: '', description: '', price: '', category: '', stock: '' })
    setEditingId(null)
  }

  const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box'
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h2>Admin panel</h2>

      <div style={{
        backgroundColor: '#f8f8f8',
        padding: '24px',
        borderRadius: '12px',
        marginBottom: '30px'
      }}>
        <h3 style={{ marginTop: 0 }}>
          {editingId ? 'Izmeni proizvod' : 'Dodaj novi proizvod'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '13px', color: '#666' }}>Naziv</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Naziv proizvoda"
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: '#666' }}>Kategorija</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Kategorija"
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: '#666' }}>Cena (€)</label>
              <input
                name="price"
                type="number"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                placeholder="0.00"
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ fontSize: '13px', color: '#666' }}>Količina</label>
              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                placeholder="0"
                required
                style={inputStyle}
              />
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ fontSize: '13px', color: '#666' }}>Opis</label>
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Opis proizvoda"
                required
                style={inputStyle}
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <button type="submit" style={{
              backgroundColor: '#2a9d8f', color: 'white', border: 'none',
              padding: '12px 24px', borderRadius: '6px', cursor: 'pointer',
              fontSize: '14px', fontWeight: 'bold'
            }}>
              {editingId ? 'Sačuvaj izmene' : 'Dodaj proizvod'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} style={{
                backgroundColor: '#888', color: 'white', border: 'none',
                padding: '12px 24px', borderRadius: '6px', cursor: 'pointer',
                fontSize: '14px'
              }}>
                Otkaži
              </button>
            )}
          </div>
        </form>
      </div>

      <h3>Svi proizvodi ({products.length})</h3>
      <table style={{
        width: '100%', borderCollapse: 'collapse',
        backgroundColor: '#fff', borderRadius: '10px', overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#2a9d8f', color: 'white' }}>
            <th style={{ padding: '12px', textAlign: 'left' }}>Naziv</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Kategorija</th>
            <th style={{ padding: '12px', textAlign: 'right' }}>Cena</th>
            <th style={{ padding: '12px', textAlign: 'right' }}>Stanje</th>
            <th style={{ padding: '12px', textAlign: 'center' }}>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{product.name}</td>
              <td style={{ padding: '12px' }}>{product.category}</td>
              <td style={{ padding: '12px', textAlign: 'right' }}>{product.price.toFixed(2)} €</td>
              <td style={{ padding: '12px', textAlign: 'right' }}>{product.stock}</td>
              <td style={{ padding: '12px', textAlign: 'center' }}>
                <button onClick={() => handleEdit(product)} style={{
                  backgroundColor: '#f0ad4e', color: 'white', border: 'none',
                  padding: '6px 12px', borderRadius: '4px', cursor: 'pointer',
                  marginRight: '6px', fontSize: '12px'
                }}>Izmeni</button>
                <button onClick={() => handleDelete(product.id)} style={{
                  backgroundColor: '#ff4444', color: 'white', border: 'none',
                  padding: '6px 12px', borderRadius: '4px', cursor: 'pointer',
                  fontSize: '12px'
                }}>Obriši</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminPage