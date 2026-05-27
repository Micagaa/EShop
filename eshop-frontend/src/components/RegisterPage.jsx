import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

function RegisterPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    fetch('http://localhost:5291/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.message || 'Greška pri registraciji')
          return
        }
        login(data.token, data.user)
        navigate('/')
      })
      .catch(() => setError('Greška na serveru'))
  }

  const inputStyle = {
    width: '100%', padding: '12px', border: '1px solid #ddd',
    borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box'
  }

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '20px' }}>
      <h2>Registracija</h2>
      {error && (
        <p style={{ color: '#ff4444', backgroundColor: '#ffe0e0', padding: '10px', borderRadius: '6px' }}>
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '12px' }}>
          <label style={{ fontSize: '13px', color: '#666' }}>Ime i prezime</label>
          <input
            type="text"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            placeholder="Petar Petrović"
            required
            style={inputStyle}
          />
        </div>
        <div style={{ marginBottom: '12px' }}>
          <label style={{ fontSize: '13px', color: '#666' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="vas@email.com"
            required
            style={inputStyle}
          />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '13px', color: '#666' }}>Lozinka</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Minimum 6 karaktera"
            required
            style={inputStyle}
          />
        </div>
        <button type="submit" style={{
          width: '100%', padding: '12px', backgroundColor: '#2a9d8f',
          color: 'white', border: 'none', borderRadius: '6px',
          fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'
        }}>
          Registruj se
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '16px', color: '#666' }}>
        Već imate nalog? <Link to="/login" style={{ color: '#2a9d8f' }}>Prijavite se</Link>
      </p>
    </div>
  )
}

export default RegisterPage