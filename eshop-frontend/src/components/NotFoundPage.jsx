import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="container-page animate-in">
      <div className="card mx-auto mt-10 max-w-xl p-8 text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-2xl font-extrabold text-brand">
          404
        </div>
        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Stranica nije pronađena</h2>
        <p className="mt-2 text-sm text-slate-500">
          Stranica koju tražiš ne postoji ili je premeštena.
        </p>
        <Link to="/" className="btn btn-primary mt-6">
          Nazad na početnu
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage