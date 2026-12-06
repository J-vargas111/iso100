import { Asterisk } from 'lucide-react'
import { marqueeItems } from '@/data/product'

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="overflow-hidden py-6">
      <div className="relative -rotate-1 border-y border-ink-950 bg-volt py-4 text-ink-950">
        <p className="sr-only">{marqueeItems.join(' · ')}</p>
        <div className="flex w-max animate-marquee gap-8 hover:[animation-play-state:paused]" aria-hidden="true">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-8 font-condensed text-3xl font-black whitespace-nowrap uppercase sm:text-4xl">
              {item}
              <Asterisk className="size-7" strokeWidth={3} />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
