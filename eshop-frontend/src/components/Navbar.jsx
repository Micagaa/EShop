import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar({ cartCount }) {
  const { user, logout } = useAuth()

  return (
    <nav style={{
      backgroundColor: '#2a9d8f',
      padding: '16px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: 'white',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
        <h2 style={{ margin: 0 }}>🛒 EShop</h2>
      </Link>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>Proizvodi</Link>
        {user && user.role === 'Admin' && (
          <Link to="/admin" style={{ textDecoration: 'none', color: 'white' }}>Admin</Link>
        )}
        {user ? (
          <>
            <span>Zdravo, {user.fullName}</span>
            <span onClick={logout} style={{
              cursor: 'pointer', backgroundColor: 'rgba(255,255,255,0.2)',
              padding: '6px 14px', borderRadius: '6px'
            }}>Odjavi se</span>
          </>
        ) : (
          <Link to="/login" style={{ textDecoration: 'none', color: 'white' }}>Prijava</Link>
        )}
        <Link to="/cart" style={{ textDecoration: 'none' }}>
          <span style={{
            backgroundColor: 'white', color: '#2a9d8f',
            padding: '8px 16px', borderRadius: '6px', fontWeight: 'bold'
          }}>
            🛒 Korpa ({cartCount})
          </span>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar