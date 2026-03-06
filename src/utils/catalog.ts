import { SWEETS } from '../data'

export const sweetsById = new Map(SWEETS.map((s) => [s.id, s] as const))

export const getSweetById = (id: string) => sweetsById.get(id)

export const getMinMaxPriceCents = () => {
  const prices = SWEETS.map((s) => s.priceCents)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  return { min, max }
}
