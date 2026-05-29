import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Navbar({ cartCount, onOpenCart, darkMode, onToggleDarkMode }) {
  const { user, logout } = useAuth()
  const [openAccount, setOpenAccount] = useState(false)
  const [openAdmin, setOpenAdmin] = useState(false)
  const [openMobile, setOpenMobile] = useState(false)
  const [bumpCart, setBumpCart] = useState(false)
  const accountRef = useRef(null)
  const adminRef = useRef(null)
  const prevCartCountRef = useRef(cartCount)

  useEffect(() => {
    function onDocClick(e) {
      if (accountRef.current && !accountRef.current.contains(e.target)) setOpenAccount(false)
      if (adminRef.current && !adminRef.current.contains(e.target)) setOpenAdmin(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  useEffect(() => {
    const prev = prevCartCountRef.current
    if (cartCount > prev) {
      setBumpCart(true)
      const t = setTimeout(() => setBumpCart(false), 280)
      prevCartCountRef.current = cartCount
      return () => clearTimeout(t)
    }
    prevCartCountRef.current = cartCount
  }, [cartCount])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-slate-900 no-underline">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-soft">
            🛒
          </span>
          <span className="text-lg font-extrabold tracking-tight">EShop</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setOpenMobile(v => !v)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 lg:hidden"
            aria-label="Otvori meni"
          >
            ☰
          </button>

          <Link to="/" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-block">
            Proizvodi
          </Link>
        {user && (
            <Link to="/orders" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-block">
              Narudžbine
            </Link>
        )}
        {user && user.role === 'Admin' && (
            <div className="relative hidden lg:block" ref={adminRef}>
              <button
                type="button"
                onClick={() => { setOpenAdmin(v => !v); setOpenAccount(false) }}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
                aria-haspopup="menu"
                aria-expanded={openAdmin}
              >
                Admin
                <span className={`text-xs transition ${openAdmin ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {openAdmin && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift">
                  <Link to="/admin" className="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    Admin proizvodi
                  </Link>
                  <Link to="/admin/orders" className="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    Admin narudžbine
                  </Link>
                </div>
              )}
            </div>
        )}
        {user ? (
          <>
              <div className="relative hidden md:block" ref={accountRef}>
                <button
                  type="button"
                  onClick={() => { setOpenAccount(v => !v); setOpenAdmin(false) }}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
                  aria-haspopup="menu"
                  aria-expanded={openAccount}
                >
                  Zdravo, <span className="text-slate-900">{user.fullName}</span>
                  <span className={`text-xs transition ${openAccount ? 'rotate-180' : ''}`}>▾</span>
                </button>

                {openAccount && (
                  <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift">
                    <div className="px-4 py-3">
                      <p className="text-xs font-semibold text-slate-500">Prijavljeni kao</p>
                      <p className="mt-0.5 truncate text-sm font-extrabold text-slate-900">{user.email}</p>
                    </div>
                    <div className="h-px bg-slate-100" />
                    <Link to="/profile" className="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      Moj profil
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="w-full px-4 py-3 text-left text-sm font-semibold text-rose-700 hover:bg-rose-50"
                    >
                      Odjavi se
                    </button>
                  </div>
                )}
              </div>
          </>
        ) : (
            <Link to="/login" className="btn btn-outline hidden sm:inline-flex">
              Prijava
            </Link>
        )}

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="btn btn-outline hidden sm:inline-flex"
            aria-label="Toggle dark mode"
          >
            {darkMode ? '🌙' : '☀️'}
          </button>

          <button type="button" onClick={onOpenCart} className="btn btn-primary">
            <span className="text-base leading-none">🛒</span>
            <span>Korpa</span>
            <span className={['rounded-lg bg-white/15 px-2 py-1 text-xs font-extrabold', bumpCart ? 'animate-bump' : ''].join(' ')}>
              {cartCount}
            </span>
          </button>
        </div>
      </nav>

      {openMobile && (
        <div className="border-t border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70 lg:hidden">
          <div className="container-page py-3">
            <div className="grid gap-2">
              <Link to="/" onClick={() => setOpenMobile(false)} className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
                Proizvodi
              </Link>
              {user && (
                <Link to="/orders" onClick={() => setOpenMobile(false)} className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
                  Narudžbine
                </Link>
              )}

              {user && user.role === 'Admin' && (
                <div className="rounded-2xl border border-slate-200 p-2 dark:border-slate-800">
                  <p className="px-3 pb-1 pt-2 text-xs font-extrabold text-slate-500">Admin</p>
                  <Link to="/admin" onClick={() => setOpenMobile(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
                    Admin proizvodi
                  </Link>
                  <Link to="/admin/orders" onClick={() => setOpenMobile(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
                    Admin narudžbine
                  </Link>
                </div>
              )}

              <button type="button" onClick={() => { onToggleDarkMode(); setOpenMobile(false) }} className="btn btn-outline w-full justify-between">
                <span>Dark mode</span>
                <span>{darkMode ? 'On' : 'Off'}</span>
              </button>

              {user ? (
                <>
                  <Link to="/profile" onClick={() => setOpenMobile(false)} className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
                    Moj profil
                  </Link>
                  <button type="button" onClick={() => { logout(); setOpenMobile(false) }} className="btn btn-danger w-full">
                    Odjavi se
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setOpenMobile(false)} className="btn btn-primary w-full">
                  Prijava
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar