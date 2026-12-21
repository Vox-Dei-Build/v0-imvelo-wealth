import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services-hero"
import { ServicesGrid } from "@/components/services-grid"
import { ProcessSection } from "@/components/process-section"
import { CTASection } from "@/components/cta-section"
import { metadataForPath } from "@/lib/seo"

export const metadata = metadataForPath("/services")

export default function ServicesPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navigation variant="overlay" />
      <main>
        <ServicesHero />
        <ServicesGrid />
        <ProcessSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
