import { AnimatePresence, motion } from 'motion/react'
import { ButtonLink } from '@/components/ui/Button'
import { AnimatedText } from '@/components/ui/AnimatedPrice'
import { useOrder } from '@/context/OrderContext'
import { useScrollPast } from '@/hooks/useScrollPast'
import { formatPriceOrPending } from '@/lib/utils'

/** Barra inferior en móvil con el resumen del pedido; aparece tras pasar el hero. */
export function StickyOrderBar() {
  const visible = useScrollPast(720)
  const { total, size, flavor, quantity } = useOrder()

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink-950/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs text-fog-500">
                {quantity} × {size.label} · {flavor.name}
              </p>
              <AnimatedText value={formatPriceOrPending(total)} className="font-display text-xl font-black text-volt" />
            </div>
            <ButtonLink href="#pedido" className="shrink-0">
              Pedir ahora
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
