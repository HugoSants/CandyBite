import type { CartAction, CartState } from './cartTypes'

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD': {
      const quantityToAdd = action.quantity ?? 1
      const existing = state.items.find((i) => i.sweetId === action.sweetId)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.sweetId === action.sweetId
              ? { ...i, quantity: i.quantity + quantityToAdd }
              : i,
          ),
        }
      }
      return { items: [...state.items, { sweetId: action.sweetId, quantity: quantityToAdd }] }
    }
    case 'REMOVE': {
      return { items: state.items.filter((i) => i.sweetId !== action.sweetId) }
    }
    case 'SET_QTY': {
      const qty = Math.max(1, Math.min(99, action.quantity))
      return {
        items: state.items.map((i) => (i.sweetId === action.sweetId ? { ...i, quantity: qty } : i)),
      }
    }
    case 'CLEAR': {
      return { items: [] }
    }
    default:
      return state
  }
}
