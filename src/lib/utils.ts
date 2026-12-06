import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

/** 599900 → "$ 599.900" */
export function formatCOP(value: number): string {
  return copFormatter.format(value).replace(/ /g, ' ')
}

export function formatPriceOrPending(value: number | null): string {
  return value === null ? '[PRECIO]' : formatCOP(value)
}

/** Precio por servicio redondeado a la centena. */
export function pricePerServing(price: number | null, servings: number): string | null {
  if (price === null) return null
  return formatCOP(Math.round(price / servings / 100) * 100)
}
