import { Link } from 'react-router-dom'
import type { Sweet } from '../../data'
import { formatBRL } from '../../utils/format'
import { RatingStars } from '../../components/RatingStars'
import { TagPill } from '../../components/TagPill'
import { Button } from '../../components/Button'
import { useCart } from '../cart/CartContext'
import { useFavorites } from '../favorites/FavoritesContext'
import { useToast } from '../../components/Toast'
import { sweetFallbackImageUrl } from '../../utils/images'

export function ProductCard({ sweet }: { sweet: Sweet }) {
  const { dispatch } = useCart()
  const favorites = useFavorites()
  const toast = useToast()

  const isFav = favorites.isFavorite(sweet.id)

  return (
    <div className="overflow-hidden rounded-2xl bg-surface shadow-soft-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="relative">
        <Link to={`/doces/${sweet.id}`} className="block focus-ring">
          <img
            src={sweet.imageUrl}
            alt={sweet.name}
            className="h-44 w-full object-cover"
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget
              if (img.dataset.fallbackApplied === '1') return
              img.dataset.fallbackApplied = '1'
              img.src = sweetFallbackImageUrl(sweet)
            }}
          />
        </Link>
        <button
          type="button"
          className="absolute right-3 top-3 rounded-2xl bg-surface/80 p-2 text-primary shadow-soft-sm backdrop-blur hover:bg-surface focus-ring"
          aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          onClick={() => {
            favorites.toggle(sweet.id)
            toast.push(isFav ? 'Removido dos favoritos' : 'Adicionado aos favoritos', 'success')
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} aria-hidden="true">
            <path
              d="M12 21s-7-4.35-7-10a4 4 0 017-2.65A4 4 0 0119 11c0 5.65-7 10-7 10z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {sweet.featured ? (
          <div className="absolute left-3 top-3">
            <TagPill tone="primary">Destaque</TagPill>
          </div>
        ) : null}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              to={`/doces/${sweet.id}`}
              className="line-clamp-2 text-sm font-extrabold tracking-tight hover:underline focus-ring rounded-lg px-1 -mx-1"
            >
              {sweet.name}
            </Link>
            <div className="mt-1 text-xs text-muted">{sweet.category}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-extrabold text-text">{formatBRL(sweet.priceCents)}</div>
            <div className="mt-1">
              <RatingStars rating={sweet.rating} />
            </div>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-muted">{sweet.description}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {sweet.tags.slice(0, 3).map((t) => (
            <TagPill key={t}>{t}</TagPill>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <Button
            variant="secondary"
            className="w-full"
            aria-label={`Adicionar ${sweet.name} ao carrinho`}
            onClick={() => {
              dispatch({ type: 'ADD', sweetId: sweet.id, quantity: 1 })
              toast.push('Adicionado ao carrinho', 'success')
            }}
          >
            Adicionar
          </Button>
        </div>
      </div>
    </div>
  )
}
