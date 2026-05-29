import { useState } from 'react'
import ProductCard from './ProductCard'

function ProductsPage({ products, onAddToCart }) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Sve')
  const [sortBy, setSortBy] = useState('default')

  const categories = ['Sve', ...new Set(products.map(p => p.category))]

  const filtered = products
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = selectedCategory === 'Sve' || p.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return 0
    })

  const featured = products.slice(0, 3)

  return (
    <div className="container-page animate-in">
      <section className="card mb-8 overflow-hidden">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-brand/15 via-brand/5 to-transparent" />
          <div className="relative px-6 py-10 sm:px-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">EShop</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
              Kupujte pametno. Brzo. Sigurno.
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Moderan webshop sa najboljim izborom proizvoda, jasnim cenama i brzim poručivanjem.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#products" className="btn btn-primary">
                Pregledaj proizvode
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => { setSearch(''); setSelectedCategory('Sve') }}
              >
                Resetuj filtere
              </button>
            </div>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mb-10">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Featured proizvodi</h2>
              <p className="mt-1 text-sm text-slate-500">Izdvajamo za vas</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(p => (
              <ProductCard key={`featured-${p.id}`} product={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        </section>
      )}

      <div id="products" className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Svi proizvodi</h2>
          <p className="mt-1 text-sm text-slate-500">
            {filtered.length} {filtered.length === 1 ? 'proizvod' : 'proizvoda'}
          </p>
        </div>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="Pretraži proizvode..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-10"
          />
        </div>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="input cursor-pointer sm:w-56"
        >
          <option value="default">Sortiraj</option>
          <option value="price-asc">Cena: niža → viša</option>
          <option value="price-desc">Cena: viša → niža</option>
          <option value="name">Naziv A-Z</option>
        </select>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map(cat => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={[
                'inline-flex items-center rounded-full px-3 py-1.5 text-xs font-extrabold tracking-wide transition',
                active
                  ? 'bg-brand text-white shadow-soft'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-brand/30 hover:bg-brand-50 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-900',
              ].join(' ')}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="card mx-auto max-w-2xl p-8 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-slate-100">Nema pronađenih proizvoda</p>
          <p className="mt-2 text-sm text-slate-500">Pokušaj da promeniš pretragu ili kategoriju.</p>
          <button
            onClick={() => { setSearch(''); setSelectedCategory('Sve') }}
            className="btn btn-outline mt-5"
          >
            Resetuj filtere
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductsPage