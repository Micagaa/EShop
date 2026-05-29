function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white/70 py-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
      <div className="container-page flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold">
          © {new Date().getFullYear()} EShop. Sva prava zadržana.
        </p>
        <div className="flex flex-wrap gap-4">
          <a className="font-semibold hover:text-slate-900 dark:hover:text-white" href="#">
            Uslovi korišćenja
          </a>
          <a className="font-semibold hover:text-slate-900 dark:hover:text-white" href="#">
            Privatnost
          </a>
          <a className="font-semibold hover:text-slate-900 dark:hover:text-white" href="#">
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

