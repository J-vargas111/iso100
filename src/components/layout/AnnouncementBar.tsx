import { BadgeCheck, Banknote, Truck } from 'lucide-react'

const items = [
  { icon: Truck, text: 'Envío gratis a toda Colombia' },
  { icon: Banknote, text: 'Pago contra entrega' },
  { icon: BadgeCheck, text: 'Producto 100% original y sellado' },
]

export function AnnouncementBar() {
  return (
    <div className="bg-volt text-ink-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-1 px-4 py-2 text-xs font-semibold sm:text-sm">
        {items.map(({ icon: Icon, text }, i) => (
          <span key={text} className={i === 2 ? 'hidden items-center gap-1.5 sm:flex' : 'flex items-center gap-1.5'}>
            <Icon className="size-4" strokeWidth={2.2} aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
