import { Banknote, MessageCircle, ShieldCheck, Truck } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { siteConfig } from '@/config/site'

const items = [
  { icon: Truck, title: 'Envío gratis', text: `A todo el país en ${siteConfig.shipping.mainCities}` },
  { icon: Banknote, title: 'Pagas al recibir', text: 'Contra entrega en efectivo' },
  { icon: ShieldCheck, title: 'Original y sellado', text: `Registro ${siteConfig.invimaRegistry}` },
  { icon: MessageCircle, title: 'Asesoría por WhatsApp', text: 'Te ayudamos a elegir sabor y tamaño' },
]

export function TrustBar() {
  return (
    <section aria-label="Garantías" className="mt-12">
      <Container className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.06} className="flex items-center gap-4 bg-ink-900 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-volt-deep text-volt">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-bold">{title}</p>
              <p className="text-sm text-fog-500">{text}</p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
