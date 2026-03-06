import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layout/AppLayout'
import { HomePage } from '../pages/HomePage'
import { CatalogPage } from '../pages/CatalogPage'
import { SweetDetailsPage } from '../pages/SweetDetailsPage'
import { FavoritesPage } from '../pages/FavoritesPage'
import { CartPage } from '../pages/CartPage.tsx'
import { AboutPage } from '../pages/AboutPage.tsx'
import { ContactPage } from '../pages/ContactPage.tsx'
import { NotFoundPage } from '../pages/NotFoundPage.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'catalogo', element: <CatalogPage /> },
      { path: 'doces/:id', element: <SweetDetailsPage /> },
      { path: 'favoritos', element: <FavoritesPage /> },
      { path: 'carrinho', element: <CartPage /> },
      { path: 'sobre', element: <AboutPage /> },
      { path: 'contato', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
