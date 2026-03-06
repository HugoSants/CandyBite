import { Link } from 'react-router-dom'
import { CATEGORIES, SWEETS } from '../data'
import { ProductCard } from '../features/catalog/ProductCard'
import { TagPill } from '../components/TagPill'
import { Button } from '../components/Button'
import { sweetFallbackImageUrl } from '../utils/images'

export function HomePage() {
  const featured = SWEETS.filter((s) => s.featured).slice(0, 8)

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-[28px] bg-surface shadow-soft">
        <div className="grid gap-8 p-6 md:grid-cols-2 md:items-center md:p-10">
          <div>
            <TagPill tone="primary">Entrega rápida • Doces artesanais</TagPill>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
              Um docinho para adoçar seu dia.
            </h1>
            <p className="mt-3 text-base text-muted">
              Escolha no catálogo, favorite seus preferidos e finalize seu pedido com um clique no
              WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/catalogo">
                <Button variant="primary">Explorar catálogo</Button>
              </Link>
              <Link to="/sobre">
                <Button variant="ghost">Conhecer a confeitaria</Button>
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <TagPill>Pastel & moderno</TagPill>
              <TagPill>Favoritos</TagPill>
              <TagPill>Checkout no WhatsApp</TagPill>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-primary/20 via-secondary/10 to-warning/10 blur-2xl" />
            <div className="relative grid gap-3 sm:grid-cols-2">
              {featured.slice(0, 4).map((s) => (
                <Link
                  key={s.id}
                  to={`/doces/${s.id}`}
                  className="group overflow-hidden rounded-2xl bg-background shadow-soft-sm focus-ring"
                >
                  <img
                    src={s.imageUrl}
                    alt={s.name}
                    className="h-36 w-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget
                      if (img.dataset.fallbackApplied === '1') return
                      img.dataset.fallbackApplied = '1'
                      img.src = sweetFallbackImageUrl(s)
                    }}
                  />

                  <div className="p-3">
                    <div className="line-clamp-1 text-sm font-extrabold group-hover:underline">
                      {s.name}
                    </div>
                    <div className="mt-1 line-clamp-1 text-xs text-muted">{s.category}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold">Categorias</h2>
            <p className="mt-1 text-sm text-muted">Navegue por tipo e encontre seu próximo favorito.</p>
          </div>
          <Link to="/catalogo" className="text-sm font-semibold text-secondary hover:underline focus-ring rounded-lg px-2 py-1">
            Ver tudo
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to={`/catalogo?categoria=${encodeURIComponent(c)}`}
              className="rounded-2xl bg-surface p-4 shadow-soft-sm transition hover:-translate-y-0.5 hover:shadow-soft focus-ring"
            >
              <div className="text-sm font-extrabold">{c}</div>
              <div className="mt-1 text-xs text-muted">Ver opções</div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold">Destaques da semana</h2>
            <p className="mt-1 text-sm text-muted">Os queridinhos que mais saem por aqui.</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.slice(0, 8).map((s) => (
            <ProductCard key={s.id} sweet={s} />
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Link to="/catalogo">
            <Button variant="secondary">Ir para o catálogo</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
