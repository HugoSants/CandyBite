/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { readLocalStorage, writeLocalStorage } from '../../utils/storage'

type FavoritesState = {
  ids: string[]
}

type FavoritesContextValue = {
  ids: string[]
  isFavorite: (id: string) => boolean
  toggle: (id: string) => void
  clear: () => void
}

const STORAGE_KEY = 'candybite:favorites'

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FavoritesState>(() =>
    readLocalStorage<FavoritesState>(STORAGE_KEY, { ids: [] }),
  )

  useEffect(() => {
    writeLocalStorage(STORAGE_KEY, state)
  }, [state])

  const value = useMemo<FavoritesContextValue>(() => {
    const ids = state.ids
    const set = new Set(ids)

    return {
      ids,
      isFavorite: (id) => set.has(id),
      toggle: (id) => {
        setState((prev) => {
          const exists = prev.ids.includes(id)
          return { ids: exists ? prev.ids.filter((x) => x !== id) : [id, ...prev.ids] }
        })
      },
      clear: () => setState({ ids: [] }),
    }
  }, [state.ids])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites deve ser usado dentro de <FavoritesProvider>')
  return ctx
}
