import { ClientHeader } from "@/components/client/header"
import { ClientFooter } from "@/components/client/footer"
import { HeroSection } from "@/components/client/hero-section"
import { ServicesSection } from "@/components/client/services-section"
import { GroomersSection } from "@/components/client/groomers-section"
import { TestimonialsSection } from "@/components/client/testimonials-section"
import { CTASection } from "@/components/client/cta-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <ClientHeader />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <GroomersSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <ClientFooter />
    </div>
  )
}
