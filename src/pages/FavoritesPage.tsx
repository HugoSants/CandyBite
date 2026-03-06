import { Link } from 'react-router-dom'
import { SWEETS } from '../data'
import { useFavorites } from '../features/favorites/FavoritesContext'
import { EmptyState } from '../components/EmptyState'
import { Button } from '../components/Button'
import { ProductCard } from '../features/catalog/ProductCard'
import { formatCount } from '../utils/text'

export function FavoritesPage() {
  const favorites = useFavorites()

  const list = SWEETS.filter((s) => favorites.isFavorite(s.id))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Favoritos</h1>
          <p className="mt-1 text-sm text-muted">
            {formatCount(list.length, 'doce salvo', 'doces salvos', 'Nenhum doce salvo')}
          </p>
        </div>

        {favorites.ids.length ? (
          <Button variant="ghost" onClick={() => favorites.clear()}>
            Limpar favoritos
          </Button>
        ) : null}
      </div>

      {list.length === 0 ? (
        <EmptyState
          title="Nenhum favorito ainda"
          description="Clique no coração para salvar seus doces preferidos."
          action={
            <Link to="/catalogo">
              <Button variant="secondary">Explorar catálogo</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((s) => (
            <ProductCard key={s.id} sweet={s} />
          ))}
        </div>
      )}
    </div>
  )
}
