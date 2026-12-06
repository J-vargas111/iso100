import { Quote, Star } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { reviews } from '@/data/product'
import { cn } from '@/lib/utils'

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="border-y border-line bg-ink-900 py-24 lg:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow="Clientes reales" title={<span id="reviews-title">Lo que dicen de nosotros</span>} />
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={i}
              delay={i * 0.08}
              className={cn(
                'flex flex-col gap-5 rounded-3xl p-7',
                r.placeholder ? 'border-[1.5px] border-dashed border-line-strong text-fog-500' : 'border border-line bg-ink-850',
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-volt" role="img" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <Quote className="size-6 text-line-strong" aria-hidden="true" />
              </div>
              <p className="text-balance-pretty text-[17px]">{r.text}</p>
              <div className="mt-auto flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-ink-800 font-bold text-fog-300" aria-hidden="true">
                  {r.name.replace(/[[\]]/g, '').charAt(0)}
                </span>
                <div className="text-sm">
                  <p className="font-bold text-fog-300">{r.name} · {r.city}</p>
                  <p>Sabor: {r.flavor}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
