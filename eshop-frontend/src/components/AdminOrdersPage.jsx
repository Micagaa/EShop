import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import LoadingSkeleton from './LoadingSkeleton'

function AdminOrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const { token } = useAuth()

  const statusColor = {
    'Pending': '#f0ad4e',
    'Processing': '#5bc0de',
    'Shipped': '#4169E1',
    'Delivered': '#5cb85c',
    'Cancelled': '#ff4444'
  }

  useEffect(() => {
    loadOrders()
  }, [])

  function loadOrders() {
    fetch('http://localhost:5291/api/orders/all', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setOrders(data)
        setLoading(false)
      })
  }

  function updateStatus(orderId, newStatus) {
    fetch(`http://localhost:5291/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(newStatus)
    }).then(() => loadOrders())
  }

  if (loading) return <LoadingSkeleton />

  return (
    <div className="container-page animate-in">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Upravljanje narudžbinama</h2>
          <p className="mt-1 text-sm text-slate-500">Ukupno: {orders.length} narudžbina</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50">
              <tr className="text-slate-600">
                <th className="px-4 py-3 font-extrabold">#</th>
                <th className="px-4 py-3 font-extrabold">Kupac</th>
                <th className="px-4 py-3 font-extrabold">Datum</th>
                <th className="px-4 py-3 font-extrabold">Adresa</th>
                <th className="px-4 py-3 text-right font-extrabold">Iznos</th>
                <th className="px-4 py-3 text-center font-extrabold">Status</th>
                <th className="px-4 py-3 text-center font-extrabold">Promeni status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-extrabold text-slate-900">#{order.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-900">{order.user.fullName}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{order.user.email}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    {new Date(order.createdAt).toLocaleDateString('sr-RS')}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    <span className="block max-w-[20rem] truncate">{order.shippingAddress}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-extrabold text-slate-900">
                    {order.totalAmount.toFixed(2)} €
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold text-white"
                      style={{ backgroundColor: statusColor[order.status] || '#64748b' }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <select
                      value={order.status}
                      onChange={e => updateStatus(order.id, e.target.value)}
                      className="input mx-auto w-full min-w-44 max-w-52 cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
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

export default AdminOrdersPage