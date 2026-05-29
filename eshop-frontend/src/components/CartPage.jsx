import { Link } from 'react-router-dom'

function CartPage({ cart, onUpdateQuantity, onRemove }) {
  return (
    <div className="container-page">
      <div className="card mx-auto max-w-2xl p-8 text-center animate-in">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Korpa</h2>
        <p className="mt-2 text-sm text-slate-500">
          Korpa se sada otvara kao drawer sa desne strane. Klikni na dugme <span className="font-semibold text-slate-700 dark:text-slate-200">Korpa</span> u navbaru.
        </p>
        <p className="mt-4 text-xs text-slate-400">
          (Ruta <code className="rounded bg-slate-100 px-2 py-1 text-slate-700 dark:bg-slate-900 dark:text-slate-200">/cart</code> je zadržana radi kompatibilnosti.)
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/" className="btn btn-primary">
            Nazad na proizvode
          </Link>
          <Link to="/checkout" className="btn btn-outline">
            Checkout
          </Link>
        </div>
        <p className="mt-6 text-xs text-slate-400">
          Stavki u korpi: <span className="font-extrabold text-brand">{cart.reduce((s, i) => s + i.quantity, 0)}</span>
        </p>
      </div>
    </div>
  )
}

export default CartPage