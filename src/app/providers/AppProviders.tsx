import { CartProvider } from '../../features/cart/CartContext'
import { FavoritesProvider } from '../../features/favorites/FavoritesContext'
import { ToastProvider } from '../../components/Toast'
import { ThemeProvider } from './ThemeProvider'

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <FavoritesProvider>
          <CartProvider>{children}</CartProvider>
        </FavoritesProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
