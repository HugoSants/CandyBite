import { TagPill } from '../../components/TagPill'
import { CATEGORIES, TAGS, type SweetCategory, type SweetTag } from '../../data'

export type SortOption = 'populares' | 'menor-preco' | 'maior-preco'

export type CatalogFilters = {
  query: string
  category: '' | SweetCategory
  minPriceCents: number
  maxPriceCents: number
  selectedTags: SweetTag[]
  sort: SortOption
}

export function FiltersPanel({
  filters,
  priceBounds,
  onChange,
  onClear,
}: {
  filters: CatalogFilters
  priceBounds: { min: number; max: number }
  onChange: (patch: Partial<CatalogFilters>) => void
  onClear: () => void
}) {
  const toggleTag = (tag: SweetTag) => {
    const has = filters.selectedTags.includes(tag)
    onChange({
      selectedTags: has
        ? filters.selectedTags.filter((t) => t !== tag)
        : [...filters.selectedTags, tag],
    })
  }

  return (
    <div className="rounded-2xl bg-surface p-4 shadow-soft-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-extrabold">Filtros</h2>
          <p className="mt-1 text-xs text-muted">Encontre seu doce perfeito.</p>
        </div>
        <button
          type="button"
          className="rounded-xl px-3 py-2 text-xs font-semibold text-muted hover:bg-black/5 focus-ring dark:hover:bg-white/10"
          onClick={onClear}
          aria-label="Limpar filtros"
        >
          Limpar
        </button>
      </div>

      <div className="mt-4 grid gap-3">
        <label className="grid gap-1">
          <span className="text-xs font-semibold text-muted">Busca</span>
          <input
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Buscar por nome ou tag..."
            className="w-full rounded-xl border border-black/10 bg-background px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-secondary/20 dark:border-white/10"
            aria-label="Busca"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-1">
            <span className="text-xs font-semibold text-muted">Categoria</span>
            <select
              value={filters.category}
              onChange={(e) => onChange({ category: e.target.value as '' | SweetCategory })}
              className="w-full rounded-xl border border-black/10 bg-background px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-secondary/20 dark:border-white/10"
              aria-label="Categoria"
            >
              <option value="">Todas</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1">
            <span className="text-xs font-semibold text-muted">Ordenação</span>
            <select
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as SortOption })}
              className="w-full rounded-xl border border-black/10 bg-background px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-secondary/20 dark:border-white/10"
              aria-label="Ordenação"
            >
              <option value="populares">Mais populares</option>
              <option value="menor-preco">Menor preço</option>
              <option value="maior-preco">Maior preço</option>
            </select>
          </label>
        </div>

        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted">Faixa de preço</span>
            <span className="text-xs text-muted">
              {Math.round(filters.minPriceCents / 100)}–{Math.round(filters.maxPriceCents / 100)}
            </span>
          </div>

          <div className="grid gap-2">
            <input
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              value={filters.minPriceCents}
              onChange={(e) =>
                onChange({
                  minPriceCents: Math.min(Number(e.target.value), filters.maxPriceCents),
                })
              }
              aria-label="Preço mínimo"
            />
            <input
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              value={filters.maxPriceCents}
              onChange={(e) =>
                onChange({
                  maxPriceCents: Math.max(Number(e.target.value), filters.minPriceCents),
                })
              }
              aria-label="Preço máximo"
            />
          </div>
        </div>

        <div className="grid gap-2">
          <span className="text-xs font-semibold text-muted">Tags</span>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => {
              const active = filters.selectedTags.includes(t)
              return (
                <button
                  key={t}
                  type="button"
                  className="focus-ring rounded-full"
                  onClick={() => toggleTag(t)}
                  aria-label={active ? `Remover tag ${t}` : `Filtrar por tag ${t}`}
                >
                  <TagPill tone={active ? 'secondary' : 'neutral'}>{t}</TagPill>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
