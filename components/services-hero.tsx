import { VideoHero } from "@/components/video-hero"

export function ServicesHero() {
  return (
    <VideoHero
      page="services"
      videoSrc="/videos/hero-advice.mp4"
      poster="/videos/hero-advice-poster.jpg"
      title={<>Financial planning <span className="block">services</span></>}
      description="Plan for retirement, decide what to leave your family or choose benefits for your employees."
      action={{ label: "View all six services", href: "#services" }}
    />
  )
}
