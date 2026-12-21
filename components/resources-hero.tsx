import { VideoHero } from "@/components/video-hero"

export function ResourcesHero() {
  return (
    <VideoHero
      page="resources"
      videoSrc="/videos/hero-sunlight-leaves.mp4"
      poster="/videos/hero-sunlight-leaves-poster.jpg"
      title={<>Financial planning <span className="block">guides</span></>}
      description="Read about South Africa’s two-pot retirement system, estate duty and investing offshore."
      action={{ label: "Browse guides", href: "#guides" }}
    />
  )
}
