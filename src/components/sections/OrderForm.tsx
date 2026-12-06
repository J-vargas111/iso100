import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Lock } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState, type InputHTMLAttributes } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { AnimatedText } from '@/components/ui/AnimatedPrice'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { useOrder } from '@/context/OrderContext'
import { cn, formatPriceOrPending } from '@/lib/utils'
import { buildOrderMessage, whatsappLink } from '@/lib/whatsapp'

const orderSchema = z.object({
  fullName: z.string().trim().min(3, 'Escribe tu nombre completo'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ''))
    .pipe(z.string().regex(/^(\+?57)?3\d{9}$/, 'Escribe un celular colombiano válido (ej: 300 123 4567)')),
  city: z.string().trim().min(2, 'Escribe tu ciudad'),
  department: z.string().trim().min(2, 'Escribe tu departamento'),
  address: z.string().trim().min(6, 'Escribe la dirección completa'),
  notes: z.string().trim().max(200).optional(),
})

type OrderFormInput = z.input<typeof orderSchema>
type OrderFormValues = z.output<typeof orderSchema>

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

function Field({ label, error, id, className, ...props }: FieldProps) {
  return (
    <label htmlFor={id} className={cn('flex flex-col gap-1.5 text-sm font-semibold', className)}>
      {label}
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'min-h-[52px] rounded-2xl border-[1.5px] bg-ink-850 px-4 text-base font-normal text-fog-100 transition-colors placeholder:text-[#7a7f8c] focus:border-volt focus:outline-none',
          error ? 'border-red-400' : 'border-line-strong',
        )}
        {...props}
      />
      {error && (
        <span id={`${id}-error`} className="text-[13px] font-medium text-red-300">
          {error}
        </span>
      )}
    </label>
  )
}

export function OrderForm() {
  const order = useOrder()
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormInput, unknown, OrderFormValues>({ resolver: zodResolver(orderSchema), mode: 'onTouched' })

  const onSubmit = (values: OrderFormValues) => {
    const message = buildOrderMessage({
      size: order.size,
      flavor: order.flavor,
      quantity: order.quantity,
      customer: values,
    })
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <section id="pedido" className="py-16 lg:py-24">
      <Container>
        <Reveal className="relative grid gap-10 overflow-hidden rounded-[2.5rem] bg-volt p-6 text-ink-950 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:p-16">
          <div className="pointer-events-none absolute -bottom-40 -left-40 size-[480px] rounded-full bg-white/30 blur-3xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-6">
            <h2 className="font-condensed text-[clamp(3rem,7vw,5.5rem)] font-black uppercase leading-[0.88]">
              Pídela hoy. Pagas cuando llegue.
            </h2>
            <p className="text-lg font-medium">Déjanos tus datos y te confirmamos el pedido por WhatsApp.</p>
            <div className="flex flex-col gap-1 rounded-3xl bg-ink-950/5 p-5 ring-1 ring-ink-950/10">
              <span className="text-sm font-bold">Tu pedido</span>
              <span className="font-semibold">{order.summary}</span>
              <AnimatedText value={formatPriceOrPending(order.total)} className="font-display text-5xl font-black" />
              <a href="#precios" className="mt-1 w-fit text-sm font-semibold underline underline-offset-4">
                Cambiar tamaño o sabor
              </a>
            </div>
          </div>

          <div className="relative rounded-[2rem] bg-ink-950 p-6 text-fog-100 sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-10 text-center"
                >
                  <CheckCircle2 className="size-16 text-volt" aria-hidden="true" />
                  <h3 className="font-condensed text-4xl font-black uppercase">¡Ya casi!</h3>
                  <p className="max-w-sm text-fog-300">
                    Se abrió WhatsApp con tu pedido listo. Solo dale <strong className="text-fog-100">Enviar</strong> y te
                    confirmamos en minutos.
                  </p>
                  <Button variant="outline" onClick={() => setSent(false)}>
                    Editar mis datos
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="flex flex-col gap-4"
                >
                  <Field id="fullName" label="Nombre completo" placeholder="Ej: Laura Gómez" autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
                  <Field id="phone" label="Celular / WhatsApp" placeholder="300 123 4567" type="tel" inputMode="tel" autoComplete="tel" error={errors.phone?.message} {...register('phone')} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="city" label="Ciudad" placeholder="Medellín" autoComplete="address-level2" error={errors.city?.message} {...register('city')} />
                    <Field id="department" label="Departamento" placeholder="Antioquia" autoComplete="address-level1" error={errors.department?.message} {...register('department')} />
                  </div>
                  <Field id="address" label="Dirección completa" placeholder="Calle, número, barrio, apto" autoComplete="street-address" error={errors.address?.message} {...register('address')} />
                  <Field id="notes" label="Notas para la entrega (opcional)" placeholder="Ej: dejar en portería" error={errors.notes?.message} {...register('notes')} />
                  <Button type="submit" size="lg" className="mt-2 w-full" disabled={isSubmitting}>
                    <WhatsAppIcon className="size-5" />
                    Confirmar pedido · pago contra entrega
                  </Button>
                  <p className="flex items-center justify-center gap-1.5 text-center text-xs text-fog-500">
                    <Lock className="size-3.5" aria-hidden="true" />
                    Tus datos solo se usan para gestionar tu envío.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
