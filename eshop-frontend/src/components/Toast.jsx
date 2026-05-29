import { useEffect } from 'react'

function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => onClose?.(), 2200)
    return () => clearTimeout(t)
  }, [message, onClose])

  if (!message) return null

  return (
    <div className="fixed bottom-4 right-4 z-[60] animate-in">
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-lift dark:border-slate-800 dark:bg-slate-900">
        <span className="text-brand">{message}</span>
      </div>
    </div>
  )
}

export default Toast

