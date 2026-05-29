import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSkeleton from './LoadingSkeleton'

function OrderDetailPage() {
  const { id } = useParams()
  const { token } = useAuth()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:5291/api/orders/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setOrder(data)
        setLoading(false)
      })
  }, [id])

  if (loading) return <LoadingSkeleton />
  if (!order) return <p className="container-page py-10 text-sm text-slate-500">Narudžbina nije pronađena</p>

  const statusColor = {
    'Pending': '#f0ad4e',
    'Processing': '#5bc0de',
    'Shipped': '#4169E1',
    'Delivered': '#5cb85c',
    'Cancelled': '#ff4444'
  }

  return (
    <div className="container-page animate-in">
      <Link to="/orders" className="text-sm font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white no-underline">
        ← Sve narudžbine
      </Link>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Narudžbina #{order.id}</h2>
          <p className="mt-1 text-sm text-slate-500">
            Datum: {new Date(order.createdAt).toLocaleDateString('sr-RS')}
          </p>
          <p className="mt-1 text-sm text-slate-500">Adresa: {order.shippingAddress}</p>
        </div>
        <span
          className="inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-extrabold text-white"
          style={{ backgroundColor: statusColor[order.status] || '#64748b' }}
        >
          {order.status}
        </span>
      </div>

      <h3 className="mt-7 text-lg font-extrabold text-slate-900 dark:text-slate-100">Proizvodi</h3>
      <div className="card mt-3 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {order.items.map(item => (
            <div key={item.id} className="flex items-start justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className="truncate font-bold text-slate-900">{item.product.name}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {item.quantity} × {item.unitPrice.toFixed(2)} €
                </p>
              </div>
              <p className="shrink-0 font-extrabold text-slate-900">
                {(item.quantity * item.unitPrice).toFixed(2)} €
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between bg-slate-50 px-5 py-4">
          <span className="text-sm font-bold text-slate-600">Ukupno</span>
          <span className="text-lg font-extrabold text-brand">{order.totalAmount.toFixed(2)} €</span>
        </div>
      </div>

      <Link to="/" className="btn btn-primary mt-6">
        Nastavi kupovinu
      </Link>
    </div>
  )
}

export default OrderDetailPage