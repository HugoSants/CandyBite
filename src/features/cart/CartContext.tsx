/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { readLocalStorage, writeLocalStorage } from '../../utils/storage'
import type { CartAction, CartState } from './cartTypes'
import { cartReducer } from './cartReducer'

type CartContextValue = {
  state: CartState
  dispatch: React.Dispatch<CartAction>
}

const STORAGE_KEY = 'candybite:cart'

const CartContext = createContext<CartContextValue | null>(null)

const initialState: CartState = { items: [] }

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState,
    (s) => readLocalStorage<CartState>(STORAGE_KEY, s),
  )

  useEffect(() => {
    writeLocalStorage(STORAGE_KEY, state)
  }, [state])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>')
  return ctx
}
