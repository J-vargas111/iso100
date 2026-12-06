import { ArrowRight, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import productImg from '@/assets/iso100-5lb-chocolate.webp'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { sizes } from '@/data/product'
import { formatPriceOrPending } from '@/lib/utils'
import { whatsappLink } from '@/lib/whatsapp'

const tags = ['Proteína aislada hidrolizada', 'Sin gluten', 'Testeada por Informed Choice']
const heroSize = sizes.find((s) => s.id === '5lb') ?? sizes[0]!

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.4])

  return (
    <section ref={ref} id="top" className="relative overflow-hidden">
      {/* Fondo: brillo + cuadrícula */}
      <motion.div
        style={{ scale: glowScale }}
        className="pointer-events-none absolute top-[-10%] right-[-10%] size-[720px] rounded-full bg-volt/15 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        aria-hidden="true"
      />

      <Container className="relative grid items-center gap-14 pt-10 pb-20 lg:grid-cols-[1.1fr_1fr] lg:pt-16 lg:pb-28">
        <div className="flex flex-col gap-7">
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="flex flex-wrap gap-2"
          >
            {tags.map((t) => (
              <motion.li
                key={t}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                className="rounded-full border border-line-strong px-3.5 py-1.5 text-[13px] text-fog-300"
              >
                {t}
              </motion.li>
            ))}
          </motion.ul>

          <h1 className="font-condensed text-[clamp(3.4rem,9vw,7.5rem)] font-black uppercase leading-[0.86] tracking-tight">
            {['ISO 100.', 'Proteína pura.', 'Resultados reales.'].map((line, i) => (
              <span key={line} className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-1">
                <motion.span
                  className={i === 1 ? 'block text-volt' : 'block'}
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="max-w-xl text-balance-pretty text-lg text-fog-300 sm:text-xl"
          >
            La proteína aislada e hidrolizada de Dymatize: 25 g de proteína por servicio, menos de 1 g de azúcar y
            absorción rápida para recuperarte mejor después de entrenar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
          >
            <span className="font-display text-5xl font-black">{formatPriceOrPending(heroSize.price)}</span>
            <span className="text-[15px] text-fog-500">
              {heroSize.label} · {heroSize.servingsLabel}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <ButtonLink href="#precios" size="lg">
              Comprar con pago contra entrega
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
            </ButtonLink>
            <ButtonLink href={whatsappLink('¡Hola! Quiero información sobre la proteína ISO 100.')} target="_blank" rel="noreferrer" variant="outline" size="lg">
              <WhatsAppIcon className="size-5" />
              Escríbenos por WhatsApp
            </ButtonLink>
          </motion.div>

          <p className="flex items-center gap-2 text-sm text-fog-500">
            <ShieldCheck className="size-4 text-volt" aria-hidden="true" />
            Si el sello llega roto, no pagas. Así de simple.
          </p>
        </div>

        {/* Producto */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="relative overflow-hidden rounded-[2.25rem] bg-white px-10 pt-14 pb-28 shadow-[0_40px_120px_-30px_rgba(212,255,58,0.35)]">
            <span className="absolute top-5 right-5 rounded-full bg-ink-950 px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-volt">
              {heroSize.label} · 71 servicios
            </span>
            <motion.img
              src={productImg}
              alt="Tarro de Dymatize ISO 100 Hydrolyzed sabor Gourmet Chocolate de 5 libras"
              style={{ y: imgY }}
              className="mx-auto w-full max-w-[400px] animate-float mix-blend-multiply"
              width={1200}
              height={1200}
              fetchPriority="high"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6, ease }}
            className="absolute bottom-6 left-5 rounded-2xl border border-line-strong bg-ink-950 px-5 py-4"
          >
            <span className="block font-display text-4xl font-black leading-none text-volt">&lt;1 g</span>
            <span className="text-[13px] font-semibold">de azúcar</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.05, duration: 0.6, ease }}
            className="absolute right-5 bottom-6 rounded-2xl bg-volt px-5 py-4 text-ink-950"
          >
            <span className="block font-display text-4xl font-black leading-none">25 g</span>
            <span className="text-[13px] font-semibold">proteína por servicio</span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
