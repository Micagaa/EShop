import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    fetch('http://localhost:5291/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Greška pri prijavi')
          return
        }
        login(data.token, data.user)
        navigate('/')
      })
      .catch(() => setError('Greška na serveru'))
  }

  return (
    <div className="container-page animate-in">
      <div className="mx-auto max-w-md">
        <div className="card p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Prijava</h2>
            <p className="mt-1 text-sm text-slate-500">Dobrodošli nazad — ulogujte se da nastavite.</p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="vas@email.com"
                required
                className="input"
              />
            </div>

            <div>
              <label className="label">Lozinka</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Vaša lozinka"
                required
                className="input"
              />
            </div>

            <button type="submit" className="btn btn-primary w-full py-3 text-base">
              Prijavi se
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            Nemate nalog?{' '}
            <Link to="/register" className="font-semibold text-brand hover:text-brand-700">
              Registrujte se
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage