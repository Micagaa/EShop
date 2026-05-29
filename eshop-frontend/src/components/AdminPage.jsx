import { useMemo, useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function AdminPage({ onProductsChange }) {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: '', stock: '', imageUrl: ''
  })
  const [editingId, setEditingId] = useState(null)
  const { token } = useAuth()
  const [orders, setOrders] = useState([])

  useEffect(() => {
    loadProducts()
  }, [])

  useEffect(() => {
    fetch('http://localhost:5291/api/orders/all', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setOrders(Array.isArray(data) ? data : []))
      .catch(() => setOrders([]))
  }, [])

  const adminStats = useMemo(() => {
    const totalSales = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)
    const ordersCount = orders.length
    const productsCount = products.length
    const usersCount = new Set(orders.map(o => o?.user?.id ?? o?.user?.email ?? o?.user?.fullName).filter(Boolean)).size
    return { totalSales, ordersCount, productsCount, usersCount }
  }, [orders, products])

  const salesByMonth = useMemo(() => {
    const map = new Map()
    for (const o of orders) {
      const d = new Date(o.createdAt)
      if (Number.isNaN(d.getTime())) continue
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      map.set(key, (map.get(key) || 0) + (o.totalAmount || 0))
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, sales]) => ({ month, sales: Number(sales.toFixed(2)) }))
  }, [orders])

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
      imageUrl: form.imageUrl || ''
    }

    if (editingId) {
      fetch(`http://localhost:5291/api/products/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      }).then(() => {
        loadProducts()
        onProductsChange()
        resetForm()
      })
    } else {
      fetch('http://localhost:5291/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      }).then(() => {
        loadProducts()
        onProductsChange()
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
      stock: product.stock.toString(),
      imageUrl: product.imageUrl || ''
    })
    setEditingId(product.id)
  }

  function handleDelete(id) {
    if (!window.confirm('Da li ste sigurni?')) return
    fetch(`http://localhost:5291/api/products/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(() => {
      loadProducts()
      onProductsChange()
    })
  }

  function resetForm() {
    setForm({ name: '', description: '', price: '', category: '', stock: '', imageUrl: '' })
    setEditingId(null)
  }

  return (
    <div className="container-page animate-in">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Admin dashboard</h2>
        <p className="mt-1 text-sm text-slate-500">Dodavanje i uređivanje proizvoda.</p>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Ukupna prodaja</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-brand">{adminStats.totalSales.toFixed(2)} €</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Narudžbine</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{adminStats.ordersCount}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Proizvodi</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{adminStats.productsCount}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Korisnici</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{adminStats.usersCount}</p>
          <p className="mt-1 text-xs text-slate-400">iz narudžbina</p>
        </div>
      </div>

      <div className="card mb-8 p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">Prodaja po mesecima</h3>
            <p className="mt-1 text-sm text-slate-500">Agregirano iz narudžbina</p>
          </div>
        </div>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.25)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="sales" fill="#4169E1" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card mb-8 p-5 sm:p-6">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
          {editingId ? 'Izmeni proizvod' : 'Dodaj novi proizvod'}
        </h3>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label">Naziv</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Naziv proizvoda" required className="input" />
            </div>
            <div>
              <label className="label">Kategorija</label>
              <input name="category" value={form.category} onChange={handleChange} placeholder="Kategorija" required className="input" />
            </div>
            <div>
              <label className="label">Cena (€)</label>
              <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} placeholder="0.00" required className="input" />
            </div>
            <div>
              <label className="label">Količina</label>
              <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="0" required className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Opis</label>
              <input name="description" value={form.description} onChange={handleChange} placeholder="Opis proizvoda" required className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Image URL</label>
              <input
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://..."
                className="input"
              />
              <p className="mt-1 text-xs text-slate-500">
                Ako je prazno, na kartici će se prikazati placeholder slika.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Sačuvaj izmene' : 'Dodaj proizvod'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="btn btn-outline">
                Otkaži
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="mb-3 flex items-end justify-between gap-4">
        <h3 className="text-lg font-extrabold text-slate-900">Svi proizvodi</h3>
        <span className="badge">{products.length}</span>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50">
              <tr className="text-slate-600">
                <th className="px-4 py-3 font-extrabold">Naziv</th>
                <th className="px-4 py-3 font-extrabold">Kategorija</th>
                <th className="px-4 py-3 text-right font-extrabold">Cena</th>
                <th className="px-4 py-3 text-right font-extrabold">Stanje</th>
                <th className="px-4 py-3 text-center font-extrabold">Akcije</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-bold text-slate-900">{product.name}</td>
                  <td className="px-4 py-3">
                    <span className="badge badge-brand">{product.category}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-extrabold text-slate-900">{product.price.toFixed(2)} €</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">{product.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => handleEdit(product)} className="btn btn-outline">
                        Izmeni
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="btn btn-danger">
                        Obriši
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminPage