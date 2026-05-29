function ProductCard({ product, onAddToCart }) {
  const imageSrc =
    product?.imageUrl ||
    `https://picsum.photos/seed/eshop-${product?.id ?? 'product'}/400/300`
  const inStock = (product?.stock ?? 0) > 0
  const rating = 4.5

  return (
    <div className="group card card-hover overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={imageSrc}
          alt={product?.name ?? 'Proizvod'}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.02]"
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/400x300?text=EShop'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="badge badge-brand">{product.category}</span>
          {!inStock && (
            <span className="inline-flex items-center rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-extrabold text-white">
              Nema na stanju
            </span>
          )}
        </div>

        <button
          type="button"
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow-soft transition hover:bg-white hover:scale-[1.03] active:scale-[0.98] dark:bg-slate-950/70 dark:text-slate-200"
          aria-label="Dodaj u wishlist"
        >
          ♥
        </button>
      </div>

      <div className="p-5">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 text-amber-400">
              <span aria-hidden>★</span>
              <span aria-hidden>★</span>
              <span aria-hidden>★</span>
              <span aria-hidden>★</span>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden>★</span>
              <span className="ml-2 text-xs font-extrabold text-slate-600 dark:text-slate-300">
                {rating} / 5
              </span>
            </div>
            <span className="badge hidden sm:inline-flex">{inStock ? 'Dostupno' : 'Rasprodato'}</span>
          </div>

        <h3 className="mt-3 line-clamp-2 text-base font-extrabold tracking-tight text-slate-900">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-slate-600">
          {product.description}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-500">Cena</p>
            <p className="text-2xl font-extrabold tracking-tight text-brand">
              {product.price.toFixed(2)} €
            </p>
          </div>
        </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={!inStock}
            className={['btn mt-4 w-full', inStock ? 'btn-primary' : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'].join(' ')}
          >
            {inStock ? 'Dodaj u korpu' : 'Nema na stanju'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard