import { VideoHero } from "@/components/video-hero"

export function ContactHero() {
  return (
    <VideoHero
      page="contact"
      videoSrc="/videos/hero-client-conversation.mp4"
      poster="/videos/hero-client-conversation-poster.jpg"
      title="Contact Imvelo Wealth"
      description="Our Johannesburg office is open Monday to Friday, 09:00 to 17:00."
      action={{ label: "Call 010 109 5097", href: "tel:+27101095097" }}
    />
  )
}
