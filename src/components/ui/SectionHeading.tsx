import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', className }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex max-w-3xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <span className="text-sm font-bold uppercase tracking-[0.16em] text-volt">{eyebrow}</span>
      <h2 className="font-condensed text-[clamp(2.6rem,5.5vw,4.5rem)] font-black uppercase leading-[0.92]">{title}</h2>
      {description && <p className="text-balance-pretty text-lg text-fog-300">{description}</p>}
    </Reveal>
  )
}
