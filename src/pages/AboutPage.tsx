import { TagPill } from '../components/TagPill'

export function AboutPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold">Sobre a CandyBIte</h1>
        <p className="mt-2 text-muted">
          Somos uma confeitaria fictícia criada para demonstrar um frontend moderno com React +
          Tailwind.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-surface p-5 shadow-soft-sm">
          <h2 className="text-sm font-extrabold">Nossa proposta</h2>
          <p className="mt-2 text-sm text-muted">
            Doces artesanais, com visual caprichado e ingredientes selecionados — entregues com
            rapidez.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <TagPill tone="primary">Artesanal</TagPill>
            <TagPill tone="secondary">Pastel & moderno</TagPill>
            <TagPill>Feito com carinho</TagPill>
          </div>
        </div>

        <div className="rounded-2xl bg-surface p-5 shadow-soft-sm">
          <h2 className="text-sm font-extrabold">Valores</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
            <li>Qualidade e consistência</li>
            <li>Transparência (tudo mockado, sem backend)</li>
            <li>Acessibilidade e boa experiência</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-surface p-5 shadow-soft-sm">
          <h2 className="text-sm font-extrabold">Como funciona</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted">
            <li>Você escolhe no catálogo</li>
            <li>Adiciona no carrinho e finaliza</li>
            <li>O pedido abre no WhatsApp</li>
          </ol>
        </div>
      </section>

      <section className="rounded-3xl bg-gradient-to-tr from-primary/15 via-secondary/10 to-warning/10 p-6 shadow-soft-sm">
        <h2 className="text-lg font-extrabold">Entrega & pagamento</h2>
        <p className="mt-2 text-sm text-muted">
          Neste MVP, a taxa de entrega é fixa e o pedido é enviado via link do WhatsApp.
        </p>
      </section>
    </div>
  )
}
