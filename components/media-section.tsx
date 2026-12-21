import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, Youtube, Radio, ExternalLink } from "lucide-react"

const mediaAppearances = [
  {
    type: "Podcast",
    icon: Radio,
    platform: "Power Talk · Power FM",
    title: "Money Mondays: Are you a victim of Lifestyle Inflation?",
    description: "Why a pay rise can disappear into everyday spending, and how to keep some of it for savings.",
    href: "https://omny.fm/shows/power-lunch/money-mondays-are-you-a-victim-of-lifestyle-inflat",
    speaker: "Palesa Tlholoe, CFP®",
  },
  {
    type: "Podcast",
    icon: Radio,
    platform: "Power Talk · Power FM",
    title: "How to Break the Cycle of Living from Hand to Mouth",
    description: "How to make room in your budget when your salary barely lasts until payday.",
    href: "https://omny.fm/shows/power-lunch/how-to-break-the-cycle-of-living-from-hand-to-mout",
    speaker: "Palesa Tlholoe, CFP®",
  },
  {
    type: "Podcast",
    icon: Mic,
    platform: "Power Podcasts",
    title: "What is a Financial Cleanse?",
    description: "How to review your accounts and spot spending habits you’d like to change.",
    href: "https://omny.fm/shows/power-podcasts/personal-finance-palesa-tlholoe-co-founder-of-imve",
    speaker: "Palesa Tlholoe, CFP®",
  },
  {
    type: "Podcast",
    icon: Radio,
    platform: "Power Talk Archive",
    title: "How Freelancers and Self-Employed People Can Budget Better",
    description: "Planning for regular bills when your income changes from month to month.",
    href: "https://omny.fm/shows/powertalk-archive/how-freelancers-and-self-employed-people-can-budge?in_playlist=powertalk-archive!the-best-of-power-talk",
    speaker: "Palesa Tlholoe, CFP®",
  },
  {
    type: "Video",
    icon: Youtube,
    platform: "YouTube",
    title: "Investing in 2021: Masterclass by Imvelo Wealth",
    description: "An introduction to unit trusts, exchange-traded funds and investing offshore.",
    href: "https://www.youtube.com/watch?v=GAcNTK5Qals",
    speaker: "Palesa Tlholoe & Siba Njoba",
  },
  {
    type: "Video",
    icon: Youtube,
    platform: "YouTube",
    title: "Financial Management with Siba Njoba",
    description: "How to weigh up investment risks as you build your savings.",
    href: "https://www.youtube.com/watch?v=1tScSMEcq7U",
    speaker: "Siba Njoba & Palesa Tlholoe",
  },
]

const typeColour: Record<string, string> = {
  Podcast: "bg-accent/10 text-[#276175] border-accent/20",
  Video: "bg-primary/10 text-primary border-primary/20",
}

export function MediaSection() {
  return (
    <section className="border-t border-border/40 bg-muted/20 py-12 [overflow-wrap:anywhere] sm:py-16">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#005166] sm:text-4xl" data-aos="fade-up">
          Podcasts and videos
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mediaAppearances.map((item, index) => {
            const Icon = item.icon
            return (
              <Card
                key={item.title}
                className="min-w-0 gap-3 border-border/70"
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 80}
              >
                <CardHeader>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <Badge className={`text-xs border ${typeColour[item.type]}`}>
                      <Icon className="h-3 w-3 mr-1" />
                      {item.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{item.platform}</span>
                  </div>
                  <CardTitle className="text-balance text-lg font-semibold leading-snug text-[#005166]">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4">
                  <p className="text-sm text-muted-foreground text-pretty flex-1">{item.description}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/40 pt-2">
                    <span className="text-xs text-muted-foreground">{item.speaker}</span>
                    <Button variant="ghost" size="sm" className="-mr-2 min-h-11 text-primary hover:text-primary/80" asChild>
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.type === "Video" ? "Watch" : "Listen"}
                        <span className="sr-only"> {item.title}</span>
                        <ExternalLink className="ml-1.5 h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-8 text-center" data-aos="fade-up">
          <p className="text-sm text-muted-foreground mb-4">
            Follow Imvelo Wealth
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href="https://www.linkedin.com/company/imvelo-wealth-solutions/?viewAsMember=true" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://www.facebook.com/ImveloWealth/" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://www.instagram.com/imvelowealth/" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://x.com/ImveloWealth" target="_blank" rel="noopener noreferrer">
                X / Twitter
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://www.tiktok.com/search?q=imvelowealth&t=1779221171365" target="_blank" rel="noopener noreferrer">
                TikTok
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
