import { Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  onIncrement: () => void
  onDecrement: () => void
  className?: string
}

export function QuantityStepper({ value, onIncrement, onDecrement, className }: QuantityStepperProps) {
  const btn =
    'grid size-11 place-items-center rounded-full border-[1.5px] border-line-strong text-fog-100 transition hover:border-volt hover:text-volt disabled:opacity-40 disabled:hover:border-line-strong disabled:hover:text-fog-100'
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <button type="button" className={btn} onClick={onDecrement} disabled={value <= 1} aria-label="Quitar una unidad">
        <Minus className="size-4" strokeWidth={2.5} />
      </button>
      <div className="relative h-8 w-8 overflow-hidden text-center" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 font-display text-2xl font-black leading-8"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <button
        type="button"
        className={btn}
        onClick={onIncrement}
        disabled={value >= siteConfig.maxQuantity}
        aria-label="Agregar una unidad"
      >
        <Plus className="size-4" strokeWidth={2.5} />
      </button>
    </div>
  )
}
