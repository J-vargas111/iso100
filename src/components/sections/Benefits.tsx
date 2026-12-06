import { motion } from 'motion/react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { benefits } from '@/data/product'

export function Benefits() {
  return (
    <section id="beneficios" className="py-24 lg:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Por qué ISO 100"
          title={
            <>
              No es otra whey más. Es aislada <span className="text-volt">e</span> hidrolizada.
            </>
          }
          description="Pasa por un proceso de filtración de varias etapas que retira el exceso de grasa, carbohidratos, azúcar y lactosa. Luego se hidroliza: la proteína se divide en péptidos más pequeños para que tu cuerpo la digiera y absorba más rápido."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-line bg-ink-850 p-7 transition-colors hover:border-volt/50"
              >
                <div className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-volt/0 blur-3xl transition-colors duration-500 group-hover:bg-volt/15" aria-hidden="true" />
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-volt text-ink-950">
                    <Icon className="size-6" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="font-display text-4xl font-black text-line-strong">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-fog-500">{description}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
