import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"
import { CTASection } from "@/components/cta-section"
import { metadataForPath } from "@/lib/seo"

export const metadata = metadataForPath("/contact")

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navigation variant="overlay" />
      <main>
        <ContactHero />
        <div className="bg-[#EAF4F6] py-12 sm:py-16">
          <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
            <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              <ContactInfo />
              <ContactForm />
            </div>
          </div>
        </div>
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
