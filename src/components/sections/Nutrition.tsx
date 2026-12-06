import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { howToUse, ingredients, nutritionFacts } from '@/data/product'
import type { NutritionFact } from '@/data/types'
import { useCountUp } from '@/hooks/useCountUp'
import { cn } from '@/lib/utils'

function FactCard({ fact }: { fact: NutritionFact }) {
  const { ref, display } = useCountUp<HTMLSpanElement>(fact.value, fact.decimals ?? 0)
  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-6 rounded-3xl p-6',
        fact.highlight ? 'bg-volt text-ink-950' : 'border border-line bg-ink-850',
      )}
    >
      <span className={cn('text-sm font-semibold', fact.highlight ? 'text-ink-950' : 'text-fog-300')}>{fact.label}</span>
      <span className={cn('font-display font-black leading-none whitespace-nowrap', fact.highlight ? 'text-5xl sm:text-6xl' : 'text-4xl sm:text-5xl')}>
        {fact.prefix}
        <span ref={ref}>{display}</span>
        {fact.suffix}
      </span>
    </div>
  )
}

export function Nutrition() {
  return (
    <section id="nutricion" className="py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-start">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Por cada servicio (1 scoop)"
            title="Los números hablan."
            description="Valores de referencia de la etiqueta en EE. UU. Pueden variar levemente según el sabor; revisa la etiqueta del producto que recibes."
          />
          <Reveal className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {nutritionFacts.map((f) => (
              <FactCard key={f.label} fact={f} />
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex flex-col gap-7 rounded-[2rem] bg-fog-100 p-8 text-ink-950 sm:p-10 lg:sticky lg:top-28">
          <h3 className="font-condensed text-4xl font-black uppercase">Cómo tomarla</h3>
          <ol className="flex flex-col gap-6">
            {howToUse.map((step, i) => (
              <li key={step.title} className="flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink-950 font-display text-lg font-black text-volt">
                  {i + 1}
                </span>
                <div>
                  <p className="text-lg font-bold">{step.title}</p>
                  <p className="text-[#4a4f5a]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="border-t border-[#d5d7d2] pt-5 text-sm text-[#4a4f5a]">
            <strong className="text-ink-950">Ingredientes principales:</strong> {ingredients}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
