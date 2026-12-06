import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { StickyOrderBar } from '@/components/layout/StickyOrderBar'
import { Benefits } from '@/components/sections/Benefits'
import { Comparison } from '@/components/sections/Comparison'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { Nutrition } from '@/components/sections/Nutrition'
import { OrderBuilder } from '@/components/sections/OrderBuilder'
import { OrderForm } from '@/components/sections/OrderForm'
import { Reviews } from '@/components/sections/Reviews'
import { TrustBar } from '@/components/sections/TrustBar'
import { OrderProvider } from '@/context/OrderContext'

export default function App() {
  return (
    <OrderProvider>
      <div className="bg-grain">
        <AnnouncementBar />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <TrustBar />
          <Benefits />
          <Nutrition />
          <Comparison />
          <OrderBuilder />
          <Reviews />
          <Faq />
          <OrderForm />
        </main>
        <Footer />
        <StickyOrderBar />
        <FloatingWhatsApp />
      </div>
    </OrderProvider>
  )
}
