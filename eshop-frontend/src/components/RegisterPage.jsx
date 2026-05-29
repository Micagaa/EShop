import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

function RegisterPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState([])
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setErrors([])

    fetch('http://localhost:5291/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          if (data.errors) {
            const errorList = Object.values(data.errors).flat()
            setErrors(errorList)
          } else {
            setErrors([data.message || 'Greška pri registraciji'])
          }
          return
        }
        login(data.token, data.user)
        navigate('/')
      })
      .catch(() => setErrors(['Greška na serveru']))
  }

  return (
    <div className="container-page animate-in">
      <div className="mx-auto max-w-md">
        <div className="card p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Registracija</h2>
            <p className="mt-1 text-sm text-slate-500">Napravi nalog i kreni u kupovinu.</p>
          </div>

          {errors.length > 0 && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <p className="font-semibold">Proveri formu:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Ime i prezime</label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Petar Petrović"
                required
                className="input"
              />
            </div>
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
                placeholder="Min. 6 karaktera, 1 veliko slovo, 1 broj"
                required
                className="input"
              />
            </div>
            <button type="submit" className="btn btn-primary w-full py-3 text-base">
              Registruj se
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            Već imate nalog?{' '}
            <Link to="/login" className="font-semibold text-brand hover:text-brand-700">
              Prijavite se
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage