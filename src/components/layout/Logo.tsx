import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn('font-display text-2xl font-black tracking-tight [font-stretch:112%]', className)}>
      {siteConfig.brand}
      <span className="text-volt">.</span>
    </a>
  )
}
