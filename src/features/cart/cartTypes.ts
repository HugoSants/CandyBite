export type CartItem = {
  sweetId: string
  quantity: number
}

export type CartState = {
  items: CartItem[]
}

export type CartAction =
  | { type: 'ADD'; sweetId: string; quantity?: number }
  | { type: 'REMOVE'; sweetId: string }
  | { type: 'SET_QTY'; sweetId: string; quantity: number }
  | { type: 'CLEAR' }
