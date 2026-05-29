import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'

function CartDrawer({ open, onClose, cart, onUpdateQuantity, onRemove }) {
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])
  const [removingId, setRemovingId] = useState(null)

  function handleRemove(id) {
    setRemovingId(id)
    setTimeout(() => {
      onRemove(id)
      setRemovingId(null)
    }, 180)
  }

  return (
    <>
      <div
        className={[
          'fixed inset-0 z-[70] transition',
          open ? 'pointer-events-auto bg-slate-900/30 opacity-100' : 'pointer-events-none bg-transparent opacity-0',
        ].join(' ')}
        onClick={onClose}
      />

      <aside
        className={[
          'fixed right-0 top-0 z-[80] h-full w-full max-w-md border-l border-slate-200 bg-white shadow-lift transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950',
          open ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
        aria-hidden={!open}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <div>
            <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Korpa</p>
            <p className="text-xs text-slate-500">{cart.length} stavki</p>
          </div>
          <button onClick={onClose} className="btn btn-outline">
            Zatvori
          </button>
        </div>

        <div className="h-[calc(100%-4rem)] overflow-auto px-5 pb-5">
          {cart.length === 0 ? (
            <div className="card p-6 text-center">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Korpa je prazna.</p>
              <Link to="/" onClick={onClose} className="btn btn-primary mt-4">
                Pogledaj proizvode
              </Link>
            </div>
          ) : (
            <>
              <div className="grid gap-3">
                {cart.map(item => (
                  <div
                    key={item.id}
                    className={[
                      'card p-4 transition-opacity',
                      removingId === item.id ? 'opacity-0' : 'opacity-100',
                    ].join(' ')}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-slate-900 dark:text-slate-100">{item.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.price.toFixed(2)} €</p>
                      </div>

                      <button onClick={() => handleRemove(item.id)} className="btn btn-danger">
                        Ukloni
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1 shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                          aria-label="Smanji količinu"
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center text-sm font-extrabold text-slate-900 dark:text-slate-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                          aria-label="Povećaj količinu"
                        >
                          +
                        </button>
                      </div>

                      <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {(item.price * item.quantity).toFixed(2)} €
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card mt-4 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Ukupno</span>
                  <span className="text-xl font-extrabold tracking-tight text-brand">{total.toFixed(2)} €</span>
                </div>
              </div>

              <Link to="/checkout" onClick={onClose} className="btn btn-primary mt-4 w-full py-3 text-base">
                Nastavi na plaćanje →
              </Link>
            </>
          )}
        </div>
      </aside>
    </>
  )
}

export default CartDrawer

