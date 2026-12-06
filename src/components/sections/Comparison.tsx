import { Check, Minus } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { comparison } from '@/data/product'

export function Comparison() {
  return (
    <section id="comparativa" className="border-y border-line bg-ink-900 py-24 lg:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow="Comparativa" title="ISO 100 vs. whey común" align="center" />
        <Reveal className="mx-auto w-full max-w-4xl overflow-x-auto rounded-3xl border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <caption className="sr-only">Comparación entre ISO 100 y una whey concentrada común</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="p-5 text-sm font-semibold text-fog-500">Característica</th>
                <th scope="col" className="bg-volt-deep p-5 text-sm font-extrabold text-volt">{comparison.columns[0]}</th>
                <th scope="col" className="p-5 text-sm font-semibold text-fog-300">{comparison.columns[1]}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-b-0">
                  <th scope="row" className="p-5 font-semibold">{row.label}</th>
                  <td className="bg-volt-deep p-5">
                    <span className="flex items-center gap-2.5 font-semibold text-fog-100">
                      <Check className="size-5 shrink-0 text-volt" strokeWidth={3} aria-hidden="true" />
                      {row.iso}
                    </span>
                  </td>
                  <td className="p-5">
                    <span className="flex items-center gap-2.5 text-fog-500">
                      <Minus className="size-5 shrink-0" aria-hidden="true" />
                      {row.other}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </section>
  )
}
