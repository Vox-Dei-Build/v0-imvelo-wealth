import { VideoHero } from "@/components/video-hero"

export function AboutHero() {
  return (
    <VideoHero
      page="about"
      videoSrc="/videos/hero-family-life.mp4"
      poster="/videos/hero-family-life-poster.jpg"
      title="About Imvelo Wealth"
      description="Our founders, Siba Njoba and Palesa Tlholoe, are Certified Financial Planners based in Johannesburg."
      action={{ label: "Meet the founders", href: "#founders" }}
    />
  )
}
