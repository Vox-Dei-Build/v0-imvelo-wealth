import { VideoHero } from "@/components/video-hero"

export function HeroSection() {
  return (
    <VideoHero
      page="home"
      videoSrc="/videos/hero-travel-freedom-no-safari-1080p.mp4"
      mobileSrc="/videos/hero-travel-freedom-no-safari-720p.mp4"
      poster="/videos/hero-travel-freedom-no-safari-poster.jpg"
      title={<>Grow, protect and <span className="block">pass on your wealth.</span></>}
      description="Financial planning for South&nbsp;African professionals, families and business owners."
      action={{ label: "Request a consultation", href: "/consultation#request" }}
    />
  )
}
