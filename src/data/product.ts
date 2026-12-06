import { Droplets, Gauge, Leaf, Zap } from 'lucide-react'
import { siteConfig } from '@/config/site'
import type { Benefit, Faq, Flavor, NutritionFact, ProductSize, Review } from './types'

/**
 * Precios de referencia (mercado colombiano, dic. 2026).
 * Ajusta según el costo del proveedor y el margen que definan.
 */
export const sizes: ProductSize[] = [
  {
    id: '1_3lb',
    label: '1.3 lb',
    description: 'Ideal para probar',
    price: 259_900,
    servings: 20,
    servingsLabel: '~20 servicios',
  },
  {
    id: '3lb',
    label: '3 lb',
    description: 'Para un mes de entreno',
    price: null,
    servings: 45,
    servingsLabel: '~43 a 48 servicios',
  },
  {
    id: '5lb',
    label: '5 lb',
    description: 'Mejor precio por servicio',
    price: 599_900,
    servings: 73,
    servingsLabel: '~71 a 76 servicios',
    badge: 'Más vendido',
  },
]

export const DEFAULT_SIZE_ID = '5lb'

/** Confirma con el proveedor cuáles sabores tiene en inventario. */
export const flavors: Flavor[] = [
  { id: 'gourmet-chocolate', name: 'Gourmet Chocolate', swatch: '#5a3420' },
  { id: 'gourmet-vanilla', name: 'Gourmet Vanilla', swatch: '#f1e3c2' },
  { id: 'fudge-brownie', name: 'Fudge Brownie', swatch: '#3b2216' },
  { id: 'cookies-cream', name: 'Cookies & Cream', swatch: '#cfc8bd' },
  { id: 'birthday-cake', name: 'Birthday Cake', swatch: '#f6b8d1' },
  { id: 'strawberry', name: 'Strawberry', swatch: '#e2525f' },
  { id: 'fruity-pebbles', name: 'Fruity Pebbles', swatch: '#f29b38' },
  { id: 'cocoa-pebbles', name: 'Cocoa Pebbles', swatch: '#6b3d24' },
]

/** Valores por servicio según la etiqueta de EE. UU.; varían levemente por sabor. */
export const nutritionFacts: NutritionFact[] = [
  { value: 25, suffix: ' g', label: 'Proteína', highlight: true },
  { value: 5.5, decimals: 1, suffix: ' g', label: 'BCAA' },
  { value: 2.6, decimals: 1, suffix: ' g', label: 'Leucina' },
  { value: 110, suffix: '', label: 'Calorías (aprox.)' },
  { value: 1, prefix: '<', suffix: ' g', label: 'Azúcar' },
  { value: 0.5, decimals: 1, prefix: '<', suffix: ' g', label: 'Lactosa' },
]

export const benefits: Benefit[] = [
  {
    icon: Zap,
    title: 'Absorción rápida',
    description: 'La proteína hidrolizada viene dividida en péptidos más pequeños, así llega más rápido a tus músculos después de entrenar.',
  },
  {
    icon: Gauge,
    title: 'Más proteína, menos relleno',
    description: '25 g de proteína en un servicio de unos 30 g. Prácticamente sin grasa ni carbohidratos.',
  },
  {
    icon: Leaf,
    title: 'Suave para tu estómago',
    description: 'Menos de 0,5 g de lactosa por servicio. Una buena opción si la whey normal te cae pesada.',
  },
  {
    icon: Droplets,
    title: 'Se mezcla en segundos',
    description: 'Se disuelve por completo, incluso con vaso y cuchara. Sin grumos y con buen sabor.',
  },
]

export const comparison = {
  columns: ['ISO 100 (aislada + hidrolizada)', 'Whey concentrada común'],
  rows: [
    { label: 'Pureza de la proteína', iso: 'Muy alta', other: 'Media' },
    { label: 'Lactosa', iso: 'Menos de 0,5 g', other: 'Mayor' },
    { label: 'Grasa y carbohidratos', iso: 'Mínimos', other: 'Moderados' },
    { label: 'Velocidad de absorción', iso: 'Muy rápida', other: 'Rápida' },
    { label: 'Testeada contra sustancias prohibidas', iso: 'Sí (Informed Choice)', other: 'Depende de la marca' },
  ],
}

export const howToUse = [
  { title: 'Un scoop (~30 g)', description: 'Usa la medida que viene dentro del tarro.' },
  { title: '120 a 240 ml de líquido', description: 'Agua, leche o bebida vegetal, a tu gusto.' },
  { title: 'Agita 15 segundos', description: 'Tómala después de entrenar o cuando necesites proteína en el día.' },
]

export const ingredients =
  'Proteína de suero aislada hidrolizada, proteína de suero aislada, saborizantes naturales y artificiales, sal, lecitina de soya, sucralosa y stevia. Contiene leche y soya.'

export const faqs: Faq[] = [
  {
    question: '¿El producto es original?',
    answer: 'Sí. Lo recibes sellado de fábrica, con su lote y registro sanitario. Si al recibirlo el sello está roto, no lo pagas.',
  },
  {
    question: '¿Cómo funciona el pago contra entrega?',
    answer: 'Haces tu pedido, te confirmamos por WhatsApp y pagas en efectivo a la transportadora cuando el producto llega a tu puerta.',
  },
  {
    question: '¿Cuánto tarda el envío?',
    answer: `${siteConfig.shipping.mainCities} en ciudades principales y ${siteConfig.shipping.otherTowns} en municipios. Te compartimos la guía para que hagas seguimiento.`,
  },
  {
    question: '¿Sirve si soy intolerante a la lactosa?',
    answer: 'Tiene menos de 0,5 g de lactosa por servicio, así que muchas personas con sensibilidad la toleran bien. Si tienes una intolerancia diagnosticada, consulta primero con tu médico.',
  },
  {
    question: '¿Cuándo debo tomarla?',
    answer: 'Lo más común es después de entrenar, pero puedes tomarla en cualquier momento del día para completar tu consumo de proteína.',
  },
  {
    question: '¿Cuál es la diferencia con una whey normal?',
    answer: 'Una whey concentrada tiene más grasa, carbohidratos y lactosa. ISO 100 es aislada (más pura) e hidrolizada (se absorbe más rápido).',
  },
]

/** Reemplaza por reseñas reales de clientes (con su permiso) y quita `placeholder`. */
export const reviews: Review[] = [
  { name: '[Nombre]', city: '[Ciudad]', flavor: '[Sabor]', text: '[Reseña real de un cliente: qué sabor compró y qué tal le fue]', placeholder: true },
  { name: '[Nombre]', city: '[Ciudad]', flavor: '[Sabor]', text: '[Reseña real o captura de un chat de WhatsApp con su permiso]', placeholder: true },
  { name: '[Nombre]', city: '[Ciudad]', flavor: '[Sabor]', text: '[Comentario de un cliente que ya repitió compra]', placeholder: true },
]

export const marqueeItems = [
  '25 g de proteína',
  'Aislada + hidrolizada',
  'Menos de 1 g de azúcar',
  'Sin gluten',
  'Informed Choice',
  'Pago contra entrega',
  'Envío gratis',
]
