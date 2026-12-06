import { Container } from '@/components/ui/Container'
import { siteConfig } from '@/config/site'
import { whatsappLink } from '@/lib/whatsapp'
import { Logo } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line pb-28 sm:pb-10">
      <Container className="flex flex-col gap-6 pt-12 text-sm text-fog-500">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Logo className="text-fog-100" />
          <nav aria-label="Redes y políticas" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={siteConfig.social.instagram} className="text-fog-300 hover:text-volt">Instagram</a>
            <a href={siteConfig.social.tiktok} className="text-fog-300 hover:text-volt">TikTok</a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="text-fog-300 hover:text-volt">WhatsApp</a>
            <a href="#" className="text-fog-300 hover:text-volt">Políticas de envío y devoluciones</a>
          </nav>
        </div>
        <p className="max-w-4xl text-balance-pretty">
          Este producto es un suplemento dietario, no es un medicamento y no suple una alimentación equilibrada.
          Consulte a su médico o nutricionista si está embarazada, lactando o tiene alguna condición de salud.
          Registro sanitario: {siteConfig.invimaRegistry}.
        </p>
        <p className="max-w-4xl text-balance-pretty">
          Dymatize® e ISO100® son marcas registradas de Dymatize Enterprises, LLC. {siteConfig.brand} es un
          distribuidor independiente y no está afiliado a Dymatize.
        </p>
        <p>© {year} {siteConfig.brand}. Todos los derechos reservados.</p>
      </Container>
    </footer>
  )
}
