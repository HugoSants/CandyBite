import { NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../../features/cart/CartContext'
import { useFavorites } from '../../features/favorites/FavoritesContext'
import { useTheme } from '../providers/ThemeProvider'

const linkBase =
  'rounded-xl px-3 py-2 text-sm font-semibold transition focus-ring hover:bg-black/5 dark:hover:bg-white/10'

const linkActive = 'bg-black/5 dark:bg-white/10'

function Badge({ value }: { value: number }) {
  if (value <= 0) return null
  return (
    <span className="ml-2 inline-flex min-w-6 items-center justify-center rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-white">
      {value}
    </span>
  )
}

export function AppLayout() {
  const { state } = useCart()
  const { ids } = useFavorites()
  const { theme, toggle } = useTheme()

  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const favCount = ids.length

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-background/80 backdrop-blur dark:border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2 rounded-xl px-2 py-1 focus-ring">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-white shadow-soft-sm">
              <span aria-hidden="true">🍬</span>
            </span>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight">CandyBIte</div>
              <div className="text-xs text-muted">doces & confeitaria</div>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
            <NavLink to="/" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}>
              Início
            </NavLink>
            <NavLink
              to="/catalogo"
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}
            >
              Catálogo
            </NavLink>
            <NavLink
              to="/favoritos"
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}
            >
              Favoritos
              <Badge value={favCount} />
            </NavLink>
            <NavLink
              to="/carrinho"
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}
            >
              Carrinho
              <Badge value={cartCount} />
            </NavLink>
            <NavLink
              to="/sobre"
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}
            >
              Sobre
            </NavLink>
            <NavLink
              to="/contato"
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}
            >
              Contato
            </NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <NavLink
              to="/catalogo"
              className="hidden rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-white shadow-soft-sm transition hover:brightness-95 focus-ring sm:inline-flex"
            >
              Ver doces
            </NavLink>

            <button
              type="button"
              onClick={toggle}
              className="rounded-xl p-2 text-muted hover:bg-black/5 focus-ring dark:hover:bg-white/10"
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme === 'dark' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.364-7.364-1.414 1.414M8.05 17.95l-1.414 1.414M19.95 15.95l-1.414-1.414M7.464 7.464 6.05 6.05"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-3 md:hidden">
          <div className="grid grid-cols-3 gap-2">
            <NavLink to="/catalogo" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}>
              Catálogo
            </NavLink>
            <NavLink
              to="/favoritos"
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}
            >
              Favoritos
              <Badge value={favCount} />
            </NavLink>
            <NavLink
              to="/carrinho"
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`.trim()}
            >
              Carrinho
              <Badge value={cartCount} />
            </NavLink>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-black/10 py-10 dark:border-white/10">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          <div>
            <div className="text-sm font-extrabold">CandyBIte</div>
            <p className="mt-2 text-sm text-muted">
              Doces artesanais com carinho — do nosso forno para sua casa.
            </p>
          </div>
          <div>
            <div className="text-sm font-bold">Atalhos</div>
            <div className="mt-2 grid gap-2 text-sm">
              <NavLink to="/catalogo" className="text-muted hover:text-text focus-ring rounded-lg w-fit px-2 py-1">
                Catálogo
              </NavLink>
              <NavLink to="/sobre" className="text-muted hover:text-text focus-ring rounded-lg w-fit px-2 py-1">
                Sobre
              </NavLink>
              <NavLink to="/contato" className="text-muted hover:text-text focus-ring rounded-lg w-fit px-2 py-1">
                Contato
              </NavLink>
            </div>
          </div>
          <div>
            <div className="text-sm font-bold">Horário</div>
            <p className="mt-2 text-sm text-muted">
              Seg–Sáb: 10h–20h • Dom: 12h–18h
              <br />
              Entregas com taxa fixa simulada.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
