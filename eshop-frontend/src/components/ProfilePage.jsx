import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function ProfilePage() {
  const { token } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({ ordersCount: 0, totalSpent: 0 })

  useEffect(() => {
    fetch('http://localhost:5291/api/auth/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setFullName(data.fullName)
        setEmail(data.email)
      })
  }, [])

  useEffect(() => {
    fetch('http://localhost:5291/api/orders', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        const ordersCount = Array.isArray(data) ? data.length : 0
        const totalSpent = Array.isArray(data)
          ? data.reduce((sum, o) => sum + (o.totalAmount || 0), 0)
          : 0
        setStats({ ordersCount, totalSpent })
      })
      .catch(() => {})
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    setMessage(null)
    setError(null)

    fetch('http://localhost:5291/api/auth/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ fullName, currentPassword, newPassword })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Greška pri čuvanju')
          return
        }
        setMessage('Profil uspešno sačuvan!')
        setCurrentPassword('')
        setNewPassword('')
      })
  }

  return (
    <div className="container-page animate-in">
      <div className="mx-auto max-w-xl">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Moj profil</h2>
          <p className="mt-1 text-sm text-slate-500">Ažurirajte lične podatke i lozinku.</p>
        </div>

        <div className="card mb-6 p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-soft">
              <span className="text-lg font-extrabold">
                {(fullName || 'U').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-extrabold text-slate-900 dark:text-slate-100">{fullName || 'Korisnik'}</p>
              <p className="truncate text-sm text-slate-500">{email}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Narudžbine</p>
              <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                {stats.ordersCount}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Ukupno potrošeno</p>
              <p className="mt-2 text-2xl font-extrabold tracking-tight text-brand">
                {stats.totalSpent.toFixed(2)} €
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          {message && (
            <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              {message}
            </div>
          )}
          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Ime i prezime</label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                required
                className="input"
              />
            </div>

            <div>
              <label className="label">Email (ne može se menjati)</label>
              <input
                type="email"
                value={email}
                disabled
                className="input"
              />
            </div>

            <div className="pt-3">
              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">Promena lozinke</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Popuni samo ako želiš da promeniš lozinku.
                </p>
              </div>
            </div>

            <div>
              <label className="label">Trenutna lozinka</label>
              <input
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                placeholder="Unesi trenutnu lozinku"
                className="input"
              />
            </div>
            <div>
              <label className="label">Nova lozinka</label>
              <input
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="Minimum 6 karaktera"
                className="input"
              />
            </div>

            <button type="submit" className="btn btn-primary w-full py-3 text-base">
              Sačuvaj izmene
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage