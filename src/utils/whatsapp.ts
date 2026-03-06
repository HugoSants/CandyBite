import type { Sweet } from '../data'
import { formatBRL } from './format'

export type WhatsAppOrderItem = {
  sweet: Sweet
  quantity: number
}

export const buildWhatsAppMessage = (items: WhatsAppOrderItem[], totalCents: number) => {
  const lines: string[] = []
  lines.push('Olá! Quero fazer um pedido na CandyBIte 🍬')
  lines.push('')
  lines.push('Itens:')

  for (const item of items) {
    const lineTotal = item.quantity * item.sweet.priceCents
    lines.push(
      `- ${item.quantity}x ${item.sweet.name} (${formatBRL(lineTotal)})`,
    )
  }

  lines.push('')
  lines.push(`Total: ${formatBRL(totalCents)}`)
  lines.push('')
  lines.push('Pode me ajudar com o pagamento e o endereço de entrega?')

  return lines.join('\n')
}

export const buildWhatsAppLink = (message: string) => {
  const text = encodeURIComponent(message)
  return `https://wa.me/?text=${text}`
}
