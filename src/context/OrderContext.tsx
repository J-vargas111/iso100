import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import { siteConfig } from '@/config/site'
import { DEFAULT_SIZE_ID, flavors, sizes } from '@/data/product'
import type { Flavor, ProductSize } from '@/data/types'

interface OrderState {
  sizeId: string
  flavorId: string
  quantity: number
}

type OrderAction =
  | { type: 'setSize'; sizeId: string }
  | { type: 'setFlavor'; flavorId: string }
  | { type: 'increment' }
  | { type: 'decrement' }

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case 'setSize':
      return { ...state, sizeId: action.sizeId }
    case 'setFlavor':
      return { ...state, flavorId: action.flavorId }
    case 'increment':
      return { ...state, quantity: Math.min(state.quantity + 1, siteConfig.maxQuantity) }
    case 'decrement':
      return { ...state, quantity: Math.max(state.quantity - 1, 1) }
  }
}

interface OrderContextValue {
  size: ProductSize
  flavor: Flavor
  quantity: number
  /** Total en COP, o `null` si el tamaño aún no tiene precio. */
  total: number | null
  summary: string
  setSize: (sizeId: string) => void
  setFlavor: (flavorId: string) => void
  increment: () => void
  decrement: () => void
}

const OrderContext = createContext<OrderContextValue | null>(null)

const fallbackSize = sizes[0]!
const fallbackFlavor = flavors[0]!

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, {
    sizeId: DEFAULT_SIZE_ID,
    flavorId: fallbackFlavor.id,
    quantity: 1,
  })

  const value = useMemo<OrderContextValue>(() => {
    const size = sizes.find((s) => s.id === state.sizeId) ?? fallbackSize
    const flavor = flavors.find((f) => f.id === state.flavorId) ?? fallbackFlavor
    return {
      size,
      flavor,
      quantity: state.quantity,
      total: size.price === null ? null : size.price * state.quantity,
      summary: `${state.quantity} × ISO 100 ${size.label} · ${flavor.name}`,
      setSize: (sizeId) => dispatch({ type: 'setSize', sizeId }),
      setFlavor: (flavorId) => dispatch({ type: 'setFlavor', flavorId }),
      increment: () => dispatch({ type: 'increment' }),
      decrement: () => dispatch({ type: 'decrement' }),
    }
  }, [state])

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrder debe usarse dentro de <OrderProvider>')
  return ctx
}
