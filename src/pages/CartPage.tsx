import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SWEETS } from '../data'
import { useCart } from '../features/cart/CartContext'
import { formatBRL } from '../utils/format'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { buildWhatsAppLink, buildWhatsAppMessage } from '../utils/whatsapp'
import { useToast } from '../components/Toast'
import { sweetFallbackImageUrl } from '../utils/images'

const DELIVERY_FEE_CENTS = 990

export function CartPage() {
  const { state, dispatch } = useCart()
  const toast = useToast()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const lines = useMemo(() => {
    return state.items
      .map((item) => {
        const sweet = SWEETS.find((s) => s.id === item.sweetId)
        if (!sweet) return null
        return {
          sweet,
          quantity: item.quantity,
          lineTotalCents: item.quantity * sweet.priceCents,
        }
      })
      .filter(Boolean)
  }, [state.items])

  const subtotalCents = lines.reduce((sum, l) => sum + (l ? l.lineTotalCents : 0), 0)
  const totalCents = subtotalCents + (lines.length ? DELIVERY_FEE_CENTS : 0)

  if (lines.length === 0) {
    return (
      <EmptyState
        title="Seu carrinho está vazio"
        description="Adicione alguns doces e volte aqui para finalizar."
        action={
          <Link to="/catalogo">
            <Button variant="secondary">Ir ao catálogo</Button>
          </Link>
        }
      />
    )
  }

  const message = buildWhatsAppMessage(
    lines.map((l) => ({ sweet: l!.sweet, quantity: l!.quantity })),
    totalCents,
  )
  const waLink = buildWhatsAppLink(message)

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Carrinho</h1>
            <p className="mt-1 text-sm text-muted">Revise itens e quantidades</p>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              const ok = window.confirm('Deseja limpar o carrinho?')
              if (!ok) return
              dispatch({ type: 'CLEAR' })
              toast.push('Carrinho limpo', 'warning')
            }}
          >
            Limpar carrinho
          </Button>
        </div>

        <div className="space-y-3">
          {lines.map((l) => {
            if (!l) return null
            return (
              <div key={l.sweet.id} className="rounded-2xl bg-surface p-4 shadow-soft-sm">
                <div className="flex gap-4">
                  <img
                    src={l.sweet.imageUrl}
                    alt={l.sweet.name}
                    className="h-20 w-20 rounded-2xl object-cover"
                    onError={(e) => {
                      const img = e.currentTarget
                      if (img.dataset.fallbackApplied === '1') return
                      img.dataset.fallbackApplied = '1'
                      img.src = sweetFallbackImageUrl(l.sweet)
                    }}
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          to={`/doces/${l.sweet.id}`}
                          className="text-sm font-extrabold hover:underline focus-ring rounded-lg px-1 -mx-1"
                        >
                          {l.sweet.name}
                        </Link>
                        <div className="mt-1 text-xs text-muted">{formatBRL(l.sweet.priceCents)} • unidade</div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remover ${l.sweet.name} do carrinho`}
                        className="rounded-xl px-3 py-2 text-xs font-semibold text-muted hover:bg-black/5 focus-ring dark:hover:bg-white/10"
                        onClick={() => {
                          dispatch({ type: 'REMOVE', sweetId: l.sweet.id })
                          toast.push('Item removido', 'warning')
                        }}
                      >
                        Remover
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 rounded-2xl bg-background p-1">
                        <button
                          type="button"
                          className="h-9 w-9 rounded-xl hover:bg-black/5 focus-ring dark:hover:bg-white/10"
                          aria-label="Diminuir quantidade"
                          disabled={l.quantity <= 1}
                          onClick={() =>
                            dispatch({ type: 'SET_QTY', sweetId: l.sweet.id, quantity: l.quantity - 1 })
                          }
                        >
                          −
                        </button>
                        <span className="min-w-10 text-center text-sm font-bold">{l.quantity}</span>
                        <button
                          type="button"
                          className="h-9 w-9 rounded-xl hover:bg-black/5 focus-ring dark:hover:bg-white/10"
                          aria-label="Aumentar quantidade"
                          disabled={l.quantity >= 99}
                          onClick={() =>
                            dispatch({ type: 'SET_QTY', sweetId: l.sweet.id, quantity: l.quantity + 1 })
                          }
                        >
                          +
                        </button>
                      </div>

                      <div className="text-sm font-extrabold">{formatBRL(l.lineTotalCents)}</div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-surface p-5 shadow-soft-sm">
          <h2 className="text-sm font-extrabold">Resumo</h2>

          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted">Subtotal</span>
              <span className="font-semibold">{formatBRL(subtotalCents)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Taxa de entrega (mock)</span>
              <span className="font-semibold">{formatBRL(DELIVERY_FEE_CENTS)}</span>
            </div>
            <div className="mt-3 border-t border-black/10 pt-3 dark:border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-extrabold">Total</span>
                <span className="text-lg font-extrabold">{formatBRL(totalCents)}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-2">
            <Button variant="primary" onClick={() => setCheckoutOpen(true)}>
              Finalizar pedido
            </Button>
            <Link to="/catalogo" className="inline-flex">
              <Button variant="ghost" className="w-full">
                Adicionar mais itens
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      <Modal
        open={checkoutOpen}
        title="Resumo do pedido"
        onClose={() => setCheckoutOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setCheckoutOpen(false)}>
              Voltar
            </Button>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex"
              aria-label="Enviar pedido no WhatsApp"
            >
              <Button
                variant="secondary"
                onClick={() => {
                  toast.push('Abrindo WhatsApp...', 'success')
                }}
              >
                Enviar no WhatsApp
              </Button>
            </a>
          </>
        }
      >
        <div className="space-y-3 text-sm">
          <p className="text-muted">
            Este app não envia pedidos de verdade. O botão abaixo apenas abre uma mensagem pronta no
            WhatsApp.
          </p>

          <div className="rounded-2xl bg-background p-4">
            <pre className="whitespace-pre-wrap font-sans text-sm text-text">{message}</pre>
          </div>
        </div>
      </Modal>
    </div>
  )
}
