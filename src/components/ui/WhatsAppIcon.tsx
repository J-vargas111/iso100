import type { SVGProps } from 'react'

/** Ícono genérico de chat (lucide no incluye logos de marcas). */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" />
      <path d="M9 9.5c.3 1.6 1.9 3.6 3.9 4.6l1.2-1.1 2 .9c-.2 1-1 1.7-2 1.6-3-.3-5.8-3.2-6-6 0-1 .6-1.8 1.6-2l.9 2z" />
    </svg>
  )
}
