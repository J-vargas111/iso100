import { motion } from 'motion/react'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { whatsappLink } from '@/lib/whatsapp'

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappLink('¡Hola! Quiero información sobre la proteína ISO 100.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-5 bottom-24 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] text-ink-950 shadow-[0_12px_32px_-8px_rgba(37,211,102,0.6)] sm:bottom-6 sm:grid"
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" aria-hidden="true" />
      <WhatsAppIcon className="relative size-7" strokeWidth={2.2} />
    </motion.a>
  )
}
