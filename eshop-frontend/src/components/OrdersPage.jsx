import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSkeleton from './LoadingSkeleton'

function OrdersPage() {
  const { token, user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5291/api/orders', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setOrders(data)
        setLoading(false)
      })
  }, [])

  if (!user) {
    return (
      <div className="container-page animate-in">
        <div className="card mx-auto max-w-xl p-8 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Morate biti prijavljeni</h2>
          <p className="mt-2 text-sm text-slate-500">Prijavite se da biste videli svoje narudžbine.</p>
          <Link to="/login" className="btn btn-primary mt-6">
            Prijavi se
          </Link>
        </div>
      </div>
    )
  }

  if (loading) return <LoadingSkeleton />

  const statusColor = {
    'Pending': '#f0ad4e',
    'Processing': '#5bc0de',
    'Shipped': '#4169E1',
    'Delivered': '#5cb85c',
    'Cancelled': '#ff4444'
  }

  return (
    <div className="container-page animate-in">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Moje narudžbine</h2>
        <p className="mt-1 text-sm text-slate-500">Pregled svih vaših porudžbina na jednom mestu.</p>
      </div>

      {orders.length === 0 ? (
        <div className="card mx-auto max-w-2xl p-8 text-center">
          <p className="text-lg font-bold text-slate-900">Nemate još nijednu narudžbinu</p>
          <p className="mt-2 text-sm text-slate-500">Kada poručite, ovde će se pojaviti istorija narudžbina.</p>
          <Link to="/" className="btn btn-primary mt-6">
            Počnite kupovinu
          </Link>
        </div>
      ) : (
        <div className="grid gap-3">
          {orders.map(order => (
            <Link key={order.id} to={`/orders/${order.id}`} className="no-underline">
              <div className="card card-hover p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">Narudžbina #{order.id}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString('sr-RS')} · {order.items.length} stavki
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold text-white"
                      style={{ backgroundColor: statusColor[order.status] || '#64748b' }}
                    >
                      {order.status}
                    </span>
                    <p className="text-base font-extrabold text-brand">
                      {order.totalAmount.toFixed(2)} €
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrdersPage