import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

function CheckoutPage({ cart, onOrderComplete }) {
  const { user, token } = useAuth()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (!user) {
    return (
      <div className="container-page">
        <div className="card mx-auto max-w-xl p-8 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Morate biti prijavljeni</h2>
          <p className="mt-2 text-sm text-slate-500">Da biste naručili, najpre se prijavite.</p>
          <Link to="/login" className="btn btn-primary mt-6">
            Prijavi se
          </Link>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="container-page">
        <div className="card mx-auto max-w-xl p-8 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Korpa je prazna</h2>
          <p className="mt-2 text-sm text-slate-500">Dodajte bar jedan proizvod pre poručivanja.</p>
          <Link to="/" className="btn btn-outline mt-6">
            Nazad na proizvode
          </Link>
        </div>
      </div>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const orderData = {
      shippingAddress: address,
      items: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity
      }))
    }

    fetch('http://localhost:5291/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Greška pri kreiranju narudžbine')
          setLoading(false)
          return
        }
        onOrderComplete()
        navigate(`/orders/${data.id}`)
      })
      .catch(() => {
        setError('Greška na serveru')
        setLoading(false)
      })
  }

  return (
    <div className="container-page animate-in">
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Checkout</p>
          <div className="hidden sm:flex items-center gap-2 text-xs font-extrabold text-slate-500">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200">1</span>
            <span>Korpa</span>
            <span className="text-slate-300">→</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">2</span>
            <span className="text-slate-900 dark:text-slate-100">Dostava</span>
            <span className="text-slate-300">→</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200">3</span>
            <span>Potvrda</span>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className="h-full w-2/3 rounded-full bg-brand transition" />
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Završi narudžbinu</h2>
        <p className="mt-1 text-sm text-slate-500">Proveri stavke i unesi adresu dostave.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="card p-5 sm:p-6">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">Dostava</h3>
          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="label">Adresa</label>
              <textarea
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Ulica i broj, Grad, Poštanski broj"
                required
                rows={4}
                className="input resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-3 text-base"
            >
              {loading ? 'Slanje...' : 'Potvrdi narudžbinu'}
            </button>

            <div className="text-center text-sm text-slate-500">
              <Link to="/cart" className="font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white">
                ← Nazad na korpu
              </Link>
            </div>
          </form>
        </section>

        <aside className="card p-5 sm:p-6">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">Order summary</h3>
          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {cart.map(item => (
              <div key={item.id} className="flex items-start justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-900 dark:text-slate-100">{item.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.quantity} × {item.price.toFixed(2)} €</p>
                </div>
                <p className="shrink-0 font-extrabold text-slate-900 dark:text-slate-100">
                  {(item.price * item.quantity).toFixed(2)} €
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-900/50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Ukupno</span>
              <span className="text-xl font-extrabold tracking-tight text-brand">{total.toFixed(2)} €</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default CheckoutPage