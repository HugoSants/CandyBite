import { useId, useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { useToast } from '../components/Toast'

type FormState = {
  name: string
  email: string
  message: string
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactPage() {
  const toast = useToast()
  const baseId = useId()
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState<{ [K in keyof FormState]?: boolean }>({})

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) e.name = 'Informe seu nome.'
    if (!form.email.trim()) e.email = 'Informe seu e-mail.'
    else if (!emailRegex.test(form.email)) e.email = 'E-mail inválido.'
    if (!form.message.trim()) e.message = 'Escreva uma mensagem.'
    else if (form.message.trim().length < 10) e.message = 'Mensagem muito curta.'
    return e
  }, [form])

  const canSubmit = Object.keys(errors).length === 0

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (!canSubmit) return

    toast.push('Mensagem enviada (simulação). Obrigado!', 'success')
    setForm({ name: '', email: '', message: '' })
    setTouched({})
  }

  const showError = (k: keyof FormState) => touched[k] && errors[k]

  const nameId = `${baseId}-name`
  const emailId = `${baseId}-email`
  const messageId = `${baseId}-message`

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section>
        <h1 className="text-2xl font-extrabold">Contato</h1>
        <p className="mt-2 text-sm text-muted">
          Fale com a gente — este formulário é apenas demonstrativo (não envia de verdade).
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="grid gap-1">
            <span className="text-xs font-semibold text-muted">Nome</span>
            <input
              id={nameId}
              name="name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              onBlur={() => setTouched((p) => ({ ...p, name: true }))}
              className="w-full rounded-xl border border-black/10 bg-surface px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-secondary/20 dark:border-white/10"
              aria-label="Nome"
              aria-invalid={Boolean(showError('name'))}
              aria-describedby={showError('name') ? `${nameId}-error` : undefined}
              autoComplete="name"
            />
            {showError('name') ? (
              <span id={`${nameId}-error`} className="text-xs text-red-600">
                {errors.name}
              </span>
            ) : null}
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-semibold text-muted">E-mail</span>
            <input
              id={emailId}
              name="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              onBlur={() => setTouched((p) => ({ ...p, email: true }))}
              className="w-full rounded-xl border border-black/10 bg-surface px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-secondary/20 dark:border-white/10"
              aria-label="E-mail"
              aria-invalid={Boolean(showError('email'))}
              aria-describedby={showError('email') ? `${emailId}-error` : undefined}
              inputMode="email"
              autoComplete="email"
            />
            {showError('email') ? (
              <span id={`${emailId}-error`} className="text-xs text-red-600">
                {errors.email}
              </span>
            ) : null}
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-semibold text-muted">Mensagem</span>
            <textarea
              id={messageId}
              name="message"
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              onBlur={() => setTouched((p) => ({ ...p, message: true }))}
              className="min-h-32 w-full resize-y rounded-xl border border-black/10 bg-surface px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-secondary/20 dark:border-white/10"
              aria-label="Mensagem"
              aria-invalid={Boolean(showError('message'))}
              aria-describedby={showError('message') ? `${messageId}-error` : undefined}
            />
            {showError('message') ? (
              <span id={`${messageId}-error`} className="text-xs text-red-600">
                {errors.message}
              </span>
            ) : null}
          </label>

          <div className="flex flex-wrap gap-2">
            <Button type="submit" variant="primary" disabled={!canSubmit}>
              Enviar
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setForm({ name: '', email: '', message: '' })
                setTouched({})
              }}
            >
              Limpar
            </Button>
          </div>
        </form>
      </section>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-surface p-5 shadow-soft-sm">
          <h2 className="text-sm font-extrabold">Atendimento</h2>
          <p className="mt-2 text-sm text-muted">
            Resposta em até <span className="font-semibold text-text">2 horas</span> (fictício).
          </p>
          <div className="mt-4 grid gap-2 text-sm">
            <div className="rounded-xl bg-background p-3">
              <div className="text-xs font-semibold text-muted">E-mail</div>
              <div className="font-semibold">contato@candybite.com</div>
            </div>
            <div className="rounded-xl bg-background p-3">
              <div className="text-xs font-semibold text-muted">WhatsApp</div>
              <div className="font-semibold">(11) 99999-9999</div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
