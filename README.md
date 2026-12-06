# Landing ISO 100 · React + TypeScript + Tailwind

Landing page de ventas para la proteína **Dymatize ISO 100** con pedido por WhatsApp y pago contra entrega.

**Stack:** Vite 7 · React 19 · TypeScript (strict) · Tailwind CSS v4 · Motion (animaciones) · React Hook Form + Zod (formulario) · Lucide (íconos)

## Empezar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # compila a /dist (incluye chequeo de tipos)
npm run preview    # sirve /dist localmente
```

Requiere Node 20.19 o superior.

## Subir a Vercel

**Con GitHub (recomendado):**
1. Sube este proyecto a un repositorio.
2. En vercel.com → *Add New → Project* → importa el repo.
3. Vercel detecta Vite solo: Build Command `npm run build`, Output Directory `dist`.
4. *Deploy*. Cada `git push` vuelve a publicar.

**Sin GitHub:**
```bash
npm i -g vercel
vercel          # preview
vercel --prod   # producción
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Marca, WhatsApp, INVIMA, tiempos de envío, redes | `src/config/site.ts` |
| Tamaños y precios, sabores, nutrición, beneficios, comparativa, FAQ, reseñas | `src/data/product.ts` |
| Colores y tipografías (tokens de Tailwind) | `src/index.css` → bloque `@theme` |
| Foto del producto | `src/assets/iso100-5lb-chocolate.webp` |
| Mensaje de WhatsApp del pedido | `src/lib/whatsapp.ts` |

Busca `[` en el proyecto para encontrar todos los datos pendientes (`[TU MARCA]`, `[INVIMA RSA-XXXX]`, `[PRECIO]`, reseñas, etc.).

## Estructura

```
src/
├── assets/                 Imágenes
├── components/
│   ├── layout/             Navbar, Footer, barra superior, barra fija móvil, botón de WhatsApp
│   ├── sections/           Hero, Marquee, TrustBar, Benefits, Nutrition, Comparison,
│   │                       OrderBuilder, Reviews, Faq, OrderForm
│   └── ui/                 Button, Container, Reveal, SectionHeading, QuantityStepper…
├── config/site.ts          Configuración general
├── context/OrderContext    Estado del pedido (tamaño, sabor, cantidad) compartido
├── data/                   Contenido y tipos
├── hooks/                  useScrollPast, useCountUp
└── lib/                    Formato COP, links y mensaje de WhatsApp
```

## Cómo funciona el pedido

El cliente elige tamaño, sabor y cantidad (el estado vive en `OrderContext`, así el hero, el configurador, el formulario y la barra fija móvil muestran lo mismo). El formulario valida con Zod (celular colombiano, dirección, etc.) y abre WhatsApp con el pedido ya redactado. No se guarda nada en servidores.

## Siguientes pasos sugeridos

- Pixel de Meta / Google Analytics para medir las campañas de marketing.
- Guardar los pedidos en una hoja de cálculo o base de datos (por ejemplo, con una función serverless de Vercel).
- Foto por sabor que cambie al seleccionarlo.

---

Este producto es un suplemento dietario. Dymatize® e ISO100® son marcas registradas de Dymatize Enterprises, LLC; este sitio es de un distribuidor independiente.
