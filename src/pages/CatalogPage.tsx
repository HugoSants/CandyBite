import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CATEGORIES, SWEETS, type SweetCategory } from '../data'
import { FiltersPanel, type CatalogFilters } from '../features/catalog/FiltersPanel'
import { ProductCard } from '../features/catalog/ProductCard'
import { LoadingSkeleton } from '../components/LoadingSkeleton'
import { EmptyState } from '../components/EmptyState'
import { Button } from '../components/Button'
import { getMinMaxPriceCents } from '../utils/catalog'
import { formatCount } from '../utils/text'

const initialBounds = getMinMaxPriceCents()

const initialFilters: CatalogFilters = {
  query: '',
  category: '',
  minPriceCents: initialBounds.min,
  maxPriceCents: initialBounds.max,
  selectedTags: [],
  sort: 'populares',
}

export function CatalogPage() {
  const [searchParams] = useSearchParams()
  const forcedCategoryParam = searchParams.get('categoria') ?? ''
  const forcedCategory: '' | SweetCategory = CATEGORIES.includes(
    forcedCategoryParam as SweetCategory,
  )
    ? (forcedCategoryParam as SweetCategory)
    : ''
  const forcedState = (searchParams.get('estado') ?? '').toLowerCase()

  const [filters, setFilters] = useState<CatalogFilters>(() => ({
    ...initialFilters,
    category: forcedCategory,
  }))

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [visibleCount, setVisibleCount] = useState(12)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilters((prev) => ({ ...prev, category: forcedCategory }))
  }, [forcedCategory])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true)
    setError(null)

    const t = window.setTimeout(() => {
      if (forcedState === 'erro') {
        setError('Ops! Não conseguimos carregar o catálogo agora. Tente novamente.')
        setLoading(false)
        return
      }
      setLoading(false)
    }, 600)

    return () => window.clearTimeout(t)
  }, [forcedState])

  const priceBounds = useMemo(() => getMinMaxPriceCents(), [])

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase()

    let list = SWEETS

    if (forcedState === 'vazio') list = []

    if (filters.category) list = list.filter((s) => s.category === filters.category)

    list = list.filter((s) => s.priceCents >= filters.minPriceCents && s.priceCents <= filters.maxPriceCents)

    if (filters.selectedTags.length) {
      list = list.filter((s) => filters.selectedTags.every((t) => s.tags.includes(t)))
    }

    if (q) {
      list = list.filter((s) => {
        const hay = `${s.name} ${s.tags.join(' ')}`.toLowerCase()
        return hay.includes(q)
      })
    }

    const score = (s: (typeof SWEETS)[number]) => (s.featured ? 10 : 0) + s.rating

    switch (filters.sort) {
      case 'menor-preco':
        list = [...list].sort((a, b) => a.priceCents - b.priceCents)
        break
      case 'maior-preco':
        list = [...list].sort((a, b) => b.priceCents - a.priceCents)
        break
      case 'populares':
      default:
        list = [...list].sort((a, b) => score(b) - score(a))
        break
    }

    return list
  }, [filters, forcedState])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const clear = () => {
    setFilters({ ...initialFilters, category: forcedCategory })
    setVisibleCount(12)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <FiltersPanel
          filters={filters}
          priceBounds={priceBounds}
          onChange={(patch) => {
            setFilters((prev) => ({ ...prev, ...patch }))
            setVisibleCount(12)
          }}
          onClear={clear}
        />

        <div className="mt-3 rounded-2xl bg-surface p-4 text-xs text-muted shadow-soft-sm">
          Dica: use <span className="font-semibold">?estado=erro</span> ou <span className="font-semibold">?estado=vazio</span> na URL
          para simular estados.
        </div>
      </aside>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Catálogo</h1>
            <p className="mt-1 text-sm text-muted">
              {loading
                ? 'Carregando o catálogo…'
                : formatCount(
                    filtered.length,
                    'item encontrado',
                    'itens encontrados',
                    'Nenhum item encontrado',
                  )}
            </p>
          </div>

          {error ? (
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Tentar novamente
            </Button>
          ) : null}
        </div>

        {loading ? <LoadingSkeleton rows={12} /> : null}

        {!loading && error ? (
          <EmptyState
            title="Algo deu errado"
            description={error}
            action={
              <Button variant="secondary" onClick={() => window.location.reload()}>
                Recarregar
              </Button>
            }
          />
        ) : null}

        {!loading && !error && filtered.length === 0 ? (
          <EmptyState
            title="Nenhum doce encontrado"
            description="Tente ajustar a busca, tags ou a faixa de preço."
            action={<Button variant="secondary" onClick={clear}>Limpar filtros</Button>}
          />
        ) : null}

        {!loading && !error && filtered.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((s) => (
                <ProductCard key={s.id} sweet={s} />
              ))}
            </div>

            {hasMore ? (
              <div className="flex justify-center">
                <Button variant="secondary" onClick={() => setVisibleCount((n) => n + 12)}>
                  Carregar mais
                </Button>
              </div>
            ) : null}
          </>
        ) : null}
      </section>
    </div>
  )
}
