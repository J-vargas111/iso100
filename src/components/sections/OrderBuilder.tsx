import { ArrowRight, Check } from 'lucide-react'
import { motion } from 'motion/react'
import { AnimatedText } from '@/components/ui/AnimatedPrice'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useOrder } from '@/context/OrderContext'
import { flavors, sizes } from '@/data/product'
import { cn, formatPriceOrPending, pricePerServing } from '@/lib/utils'

export function OrderBuilder() {
  const { size, flavor, quantity, total, summary, setSize, setFlavor, increment, decrement } = useOrder()

  return (
    <section id="precios" className="py-24 lg:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow="Arma tu pedido" title="Elige tamaño y sabor" align="center" />

        {/* Tamaños */}
        <fieldset>
          <legend className="sr-only">Tamaño</legend>
          <div className="grid gap-4 md:grid-cols-3">
            {sizes.map((s, i) => {
              const selected = s.id === size.id
              const perServing = pricePerServing(s.price, s.servings)
              return (
                <Reveal key={s.id} delay={i * 0.06}>
                  <button
                    type="button"
                    onClick={() => setSize(s.id)}
                    aria-pressed={selected}
                    className={cn(
                      'relative flex h-full w-full flex-col items-start gap-1 rounded-3xl border-2 p-6 text-left md:p-7 transition-colors',
                      selected ? 'border-volt bg-volt-deep' : 'border-line bg-ink-900 hover:border-line-strong',
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="size-check"
                        className="absolute top-6 right-6 grid size-7 place-items-center rounded-full bg-volt text-ink-950"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      >
                        <Check className="size-4" strokeWidth={3.2} aria-hidden="true" />
                      </motion.span>
                    )}
                    {s.badge && (
                      <span className="mb-2 rounded-full bg-volt px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-ink-950">
                        {s.badge}
                      </span>
                    )}
                    <span className="font-display text-4xl font-black">{s.label}</span>
                    <span className="text-[15px] text-fog-300">{s.description}</span>
                    <span className="text-sm text-fog-500">{s.servingsLabel}</span>
                    <span className="mt-3 font-display text-3xl font-black md:mt-5">{formatPriceOrPending(s.price)}</span>
                    <span className="text-sm text-fog-500">
                      {perServing ? `≈ ${perServing} por servicio` : 'Precio por confirmar con el proveedor'}
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </fieldset>

        {/* Sabores */}
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-4 font-semibold">
            Sabor: <span className="text-volt">{flavor.name}</span>
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {flavors.map((f) => {
              const selected = f.id === flavor.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFlavor(f.id)}
                  aria-pressed={selected}
                  className={cn(
                    'relative flex min-h-11 items-center gap-2.5 rounded-full border-[1.5px] px-4 text-[15px] font-semibold transition-colors',
                    selected ? 'border-volt text-ink-950' : 'border-line-strong text-fog-100 hover:border-fog-500',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="flavor-pill"
                      className="absolute inset-0 rounded-full bg-volt"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className="relative size-4 rounded-full ring-2 ring-black/20"
                    style={{ backgroundColor: f.swatch }}
                    aria-hidden="true"
                  />
                  <span className="relative">{f.name}</span>
                </button>
              )
            })}
          </div>
          <p className="text-sm text-fog-500">Disponibilidad de sabores sujeta al inventario del proveedor.</p>
        </fieldset>

        {/* Resumen */}
        <Reveal className="flex flex-col gap-6 rounded-3xl border border-line bg-ink-900 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-fog-300">Cantidad</span>
            <QuantityStepper value={quantity} onIncrement={increment} onDecrement={decrement} />
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex flex-col sm:items-end">
              <span className="text-sm text-fog-500">Total · {summary}</span>
              <AnimatedText value={formatPriceOrPending(total)} className="font-display text-4xl font-black text-volt" />
            </div>
            <ButtonLink href="#pedido" size="lg">
              Continuar con mi pedido
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
