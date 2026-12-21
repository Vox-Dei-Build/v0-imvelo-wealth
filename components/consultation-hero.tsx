import { VideoHero } from "@/components/video-hero"

export function ConsultationHero() {
  return (
    <VideoHero
      page="consultation"
      videoSrc="/videos/hero-client-conversation.mp4"
      poster="/videos/hero-client-conversation-poster.jpg"
      title="Request a consultation"
      description="Answer four questions, then review and send your request in WhatsApp. We’ll reply to arrange a time."
      action={{ label: "Start your request", href: "#request" }}
    />
  )
}
