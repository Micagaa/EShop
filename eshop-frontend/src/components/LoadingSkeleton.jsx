function LoadingSkeleton() {
  return (
    <div className="container-page animate-in">
      <div className="card overflow-hidden">
        <div className="h-44 bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
        <div className="p-6">
          <div className="h-7 w-72 rounded-lg bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
          <div className="mt-3 h-4 w-96 max-w-full rounded-lg bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card overflow-hidden">
                <div className="aspect-[4/3] bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
                <div className="p-5">
                  <div className="h-4 w-20 rounded-lg bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
                  <div className="mt-3 h-5 w-44 rounded-lg bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
                  <div className="mt-2 h-4 w-full rounded-lg bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
                  <div className="mt-2 h-4 w-5/6 rounded-lg bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
                  <div className="mt-5 h-10 w-full rounded-xl bg-slate-200/70 dark:bg-slate-800/60 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingSkeleton

