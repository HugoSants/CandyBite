/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

export type ToastItem = {
  id: string
  message: string
  tone?: 'success' | 'warning' | 'neutral'
}

type ToastContextValue = {
  push: (message: string, tone?: ToastItem['tone']) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const genId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const timersRef = useRef<Map<string, number>>(new Map())

  const dismiss = useCallback((id: string) => {
    const t = timersRef.current.get(id)
    if (t) window.clearTimeout(t)
    timersRef.current.delete(id)
    setItems((prev) => prev.filter((x) => x.id !== id))
  }, [])

  const push = useCallback((message: string, tone: ToastItem['tone'] = 'neutral') => {
    const id = genId()
    setItems((prev) => [...prev, { id, message, tone }])
    const t = window.setTimeout(() => dismiss(id), 2600)
    timersRef.current.set(id, t)
  }, [dismiss])

  const value = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-50 flex w-[min(92vw,360px)] flex-col gap-2"
        aria-live="polite"
        aria-relevant="additions"
        aria-atomic="true"
      >
        {items.map((t) => (
          <div
            key={t.id}
            role={t.tone === 'warning' ? 'alert' : 'status'}
            className={[
              'flex items-start justify-between gap-3 rounded-2xl border bg-surface px-4 py-3 text-sm shadow-soft-sm',
              t.tone === 'success' ? 'border-success/30' : '',
              t.tone === 'warning' ? 'border-warning/30' : '',
              t.tone === 'neutral' ? 'border-black/10 dark:border-white/10' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="flex-1">{t.message}</div>
            <button
              type="button"
              className="-mr-1 rounded-xl px-2 py-1 text-muted hover:bg-black/5 focus-ring dark:hover:bg-white/10"
              aria-label="Fechar aviso"
              onClick={() => dismiss(t.id)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast deve ser usado dentro de <ToastProvider>')
  return ctx
}
