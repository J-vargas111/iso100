import { siteConfig } from '@/config/site'
import { formatCOP } from './utils'
import type { Flavor, ProductSize } from '@/data/types'

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export interface OrderCustomer {
  fullName: string
  phone: string
  city: string
  department: string
  address: string
  notes?: string
}

export function buildOrderMessage(params: {
  size: ProductSize
  flavor: Flavor
  quantity: number
  customer: OrderCustomer
}): string {
  const { size, flavor, quantity, customer } = params
  const total = size.price === null ? 'por confirmar' : formatCOP(size.price * quantity)

  const lines = [
    '¡Hola! Quiero hacer un pedido (pago contra entrega):',
    '',
    `• ${quantity} × ISO 100 ${size.label} – ${flavor.name}`,
    `• Total: ${total}`,
    '',
    `Nombre: ${customer.fullName}`,
    `Celular: ${customer.phone}`,
    `Ciudad: ${customer.city} (${customer.department})`,
    `Dirección: ${customer.address}`,
  ]
  if (customer.notes?.trim()) lines.push(`Notas: ${customer.notes.trim()}`)
  return lines.join('\n')
}
