import type { LucideIcon } from 'lucide-react'

export interface ProductSize {
  id: string
  label: string
  description: string
  /** Precio en COP. `null` = pendiente de confirmar con el proveedor. */
  price: number | null
  servings: number
  servingsLabel: string
  badge?: string
}

export interface Flavor {
  id: string
  name: string
  /** Color de la muestra en el selector. */
  swatch: string
}

export interface NutritionFact {
  value: number
  decimals?: number
  prefix?: string
  suffix: string
  label: string
  highlight?: boolean
}

export interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

export interface Faq {
  question: string
  answer: string
}

export interface Review {
  name: string
  city: string
  text: string
  flavor: string
  /** Marca de reseña de ejemplo que se debe reemplazar por una real. */
  placeholder?: boolean
}
