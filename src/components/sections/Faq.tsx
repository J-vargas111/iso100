import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faqs } from '@/data/product'
import { cn } from '@/lib/utils'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" className="py-24 lg:py-32">
      <Container className="flex max-w-4xl flex-col gap-12">
        <SectionHeading eyebrow="Resolvemos tus dudas" title="Preguntas frecuentes" align="center" />
        <Reveal className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            const panelId = `${baseId}-panel-${i}`
            return (
              <div
                key={f.question}
                className={cn('overflow-hidden rounded-2xl border transition-colors', isOpen ? 'border-volt/40 bg-ink-850' : 'border-line bg-ink-900')}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-6 py-5 text-left text-[17px] font-semibold"
                  >
                    {f.question}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className={cn('grid size-9 shrink-0 place-items-center rounded-full', isOpen ? 'bg-volt text-ink-950' : 'bg-ink-800 text-volt')}
                    >
                      <Plus className="size-5" strokeWidth={2.5} aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="text-balance-pretty px-6 pb-6 text-fog-300">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Reveal>
      </Container>
    </section>
  )
}
