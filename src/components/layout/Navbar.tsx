import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { useScrollPast } from '@/hooks/useScrollPast'
import { cn } from '@/lib/utils'
import { Logo } from './Logo'

const links = [
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#nutricion', label: 'Nutrición' },
  { href: '#comparativa', label: 'Comparativa' },
  { href: '#precios', label: 'Precios' },
  { href: '#faq', label: 'Preguntas' },
]

export function Navbar() {
  const scrolled = useScrollPast(40)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled ? 'border-b border-line bg-ink-950/80 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] text-fog-300 transition hover:text-volt">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="#pedido" className="hidden sm:inline-flex">
            Pedir ahora
          </ButtonLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menú móvil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-line bg-ink-950 lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="flex min-h-12 items-center font-condensed text-3xl font-black uppercase"
                >
                  {l.label}
                </motion.a>
              ))}
              <ButtonLink href="#pedido" size="lg" className="mt-4" onClick={() => setOpen(false)}>
                Pedir ahora
              </ButtonLink>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
