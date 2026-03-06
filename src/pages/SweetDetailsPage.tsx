import { Link, useParams } from 'react-router-dom'
import { SWEETS } from '../data'
import { getSweetById } from '../utils/catalog'
import { formatBRL, formatMinutes } from '../utils/format'
import { TagPill } from '../components/TagPill'
import { RatingStars } from '../components/RatingStars'
import { Button } from '../components/Button'
import { useCart } from '../features/cart/CartContext'
import { useFavorites } from '../features/favorites/FavoritesContext'
import { useToast } from '../components/Toast'
import { ProductCard } from '../features/catalog/ProductCard'
import { sweetFallbackImageUrl } from '../utils/images'

export function SweetDetailsPage() {
  const { id } = useParams()
  const sweet = id ? getSweetById(id) : undefined

  const { dispatch } = useCart()
  const favorites = useFavorites()
  const toast = useToast()

  if (!sweet) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-extrabold">Doce não encontrado</h1>
        <p className="text-muted">Talvez ele tenha saído do cardápio. :)</p>
        <Link to="/catalogo" className="inline-flex">
          <Button variant="secondary">Voltar ao catálogo</Button>
        </Link>
      </div>
    )
  }

  const isFav = favorites.isFavorite(sweet.id)

  const related = SWEETS.filter(
    (s) =>
      s.id !== sweet.id &&
      (s.category === sweet.category || s.tags.some((t) => sweet.tags.includes(t)))
  )
    .slice(0, 8)

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-surface shadow-soft">
          <img
            src={sweet.imageUrl}
            alt={sweet.name}
            className="h-[360px] w-full object-cover"
            onError={(e) => {
              const img = e.currentTarget
              if (img.dataset.fallbackApplied === '1') return
              img.dataset.fallbackApplied = '1'
              img.src = sweetFallbackImageUrl(sweet)
            }}
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">{sweet.name}</h1>
              <p className="mt-1 text-sm text-muted">{sweet.category}</p>
            </div>
            <button
              type="button"
              className="rounded-2xl bg-surface px-3 py-2 text-primary shadow-soft-sm hover:brightness-95 focus-ring"
              aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              onClick={() => {
                favorites.toggle(sweet.id)
                toast.push(isFav ? 'Removido dos favoritos' : 'Adicionado aos favoritos', 'success')
              }}
            >
              <span className="mr-2" aria-hidden="true">
                {isFav ? '♥' : '♡'}
              </span>
              Favorito
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-2xl font-extrabold text-text">{formatBRL(sweet.priceCents)}</div>
            <div className="rounded-xl bg-black/5 px-3 py-2 text-sm text-muted dark:bg-white/10">
              Preparo: <span className="font-semibold text-text">{formatMinutes(sweet.prepTimeMin)}</span>
            </div>
            <RatingStars rating={sweet.rating} />
          </div>

          <p className="text-muted">{sweet.description}</p>

          <div className="flex flex-wrap gap-2">
            {sweet.tags.map((t) => (
              <TagPill key={t} tone={t === 'vegano' || t === 'sem lactose' ? 'secondary' : 'neutral'}>
                {t}
              </TagPill>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              onClick={() => {
                dispatch({ type: 'ADD', sweetId: sweet.id, quantity: 1 })
                toast.push('Adicionado ao carrinho', 'success')
              }}
            >
              Adicionar ao carrinho
            </Button>
            <Link to="/catalogo">
              <Button variant="ghost">Continuar comprando</Button>
            </Link>
          </div>

          <div className="rounded-2xl bg-surface p-5 shadow-soft-sm">
            <h2 className="text-sm font-extrabold">Ingredientes (mock)</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {sweet.ingredients.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-extrabold">Você também pode gostar</h2>
          <p className="mt-1 text-sm text-muted">Sugestões relacionadas por categoria e tags.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {related.map((s) => (
            <ProductCard key={s.id} sweet={s} />
          ))}
        </div>
      </section>
    </div>
  )
}
