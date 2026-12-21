import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { AboutStory } from "@/components/about-story"
import { TeamSection } from "@/components/team-section"
import { CTASection } from "@/components/cta-section"
import { metadataForPath } from "@/lib/seo"

export const metadata = metadataForPath("/about")

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navigation variant="overlay" />
      <main>
        <AboutHero />
        <TeamSection />
        <AboutStory />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
