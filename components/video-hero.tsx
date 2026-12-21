import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ReactNode } from "react"
import { HeroFilm } from "@/components/hero-film"

const trustIndicators = [
  { value: "500+", label: "Clients" },
  { value: "30+", label: "Years of combined experience" },
  { value: "49944", label: "FSP licence" },
]

interface VideoHeroProps {
  page: "home" | "services" | "about" | "resources" | "contact" | "consultation"
  videoSrc: string
  mobileSrc?: string
  poster: string
  title: ReactNode
  description: ReactNode
  action: { label: string; href: string }
}

export function VideoHero({ page, videoSrc, mobileSrc, poster, title, description, action }: VideoHeroProps) {
  const showFacts = page === "home" || page === "about"
  const headingId = `${page}-heading`
  const isCall = action.href.startsWith("tel:")
  const height = page === "home" ? "xl:aspect-video xl:min-h-[704px]" : "lg:min-h-[clamp(38rem,76svh,54rem)]"

  return (
    <section aria-labelledby={headingId} className={`site-hero relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#032A33] pt-36 text-white sm:pt-48 lg:justify-center lg:pt-0 ${height}`}>
      <div className="hero-media absolute inset-0">
        <HeroFilm id={`${page}-hero-film`} videoSrc={videoSrc} mobileSrc={mobileSrc} poster={poster} />
      </div>
      <div aria-hidden="true" className="hero-media-shade pointer-events-none absolute inset-0" />
      <div className="hero-message pointer-events-none relative z-20 mx-auto w-full max-w-[90rem] px-6 text-center sm:px-8 lg:px-12 lg:pb-32 lg:pt-36 lg:text-left">
        <h1
          id={headingId}
          className="mx-auto max-w-[18ch] text-balance lg:mx-0 lg:max-w-[15ch] text-[clamp(1.875rem,9.45vw,3.75rem)] [overflow-wrap:anywhere] font-medium leading-[1.06] tracking-[-0.04em] lg:text-[clamp(3.125rem,4.45vw,5rem)]"
        >
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-balance text-base leading-relaxed text-white sm:text-xl lg:mx-0 lg:mt-6 lg:max-w-[29rem]">
          {description}
        </p>
        <Button
          size="lg"
          asChild
          className="group pointer-events-auto mt-6 h-auto min-h-13 max-w-full whitespace-normal rounded-full bg-white py-3 text-base font-semibold text-primary shadow-lg hover:bg-[#EAF4F6] focus-visible:ring-white motion-reduce:transition-none has-[>svg]:px-[min(6vw,1.5rem)] lg:mt-9"
        >
          <Link href={action.href}>
            {isCall && <Phone aria-hidden="true" className="size-5" />}
            {action.label}
            {!isCall && (
              <ArrowRight aria-hidden="true" className="ml-2 size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            )}
          </Link>
        </Button>
        {showFacts && (
          <dl className="hero-facts mx-auto mt-8 grid max-w-lg grid-cols-[1fr_1.65fr_1fr] gap-2 border-t border-white/25 pt-6 lg:mx-0 lg:mt-10 lg:max-w-[33rem] lg:grid-cols-[auto_auto_auto] lg:justify-between">
            {trustIndicators.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="order-last mt-1 text-balance text-xs font-medium leading-4 text-white/90 sm:text-sm">{item.label}</dt>
                <dd className="whitespace-nowrap text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-3xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
