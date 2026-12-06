/**
 * Configuración general del sitio.
 * Todo lo que tenga [CORCHETES] es un dato pendiente por completar.
 */
export const siteConfig = {
  brand: '[TU MARCA]',
  /** Número de WhatsApp con indicativo y sin "+" ni espacios. Ej: 573001234567 */
  whatsappNumber: '57XXXXXXXXXX',
  invimaRegistry: '[INVIMA RSA-XXXX]',
  shipping: {
    mainCities: '[X a Y] días hábiles',
    otherTowns: '[X a Y] días hábiles',
  },
  social: {
    instagram: '#',
    tiktok: '#',
  },
  /** Máximo de unidades por pedido en el configurador. */
  maxQuantity: 10,
} as const
