import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Calendar, Clock } from "lucide-react"

const resources = [
  {
    slug: "two-pot-retirement-system",
    category: "Retirement Planning",
    title: "The Two-Pot System Explained: What Every South African Needs to Know",
    summary: "What can you withdraw now, and what stays in your fund until retirement?",
    readTime: "9 min read",
    date: "March 2025",
    image: "/resources/two-pot-retirement.jpg",
    imageAlt: "A retired couple reviewing a document together",
    featured: true,
  },
  {
    slug: "estate-duty-guide",
    category: "Estate Planning",
    title: "Estate Duty in South Africa: A Plain-Language Guide",
    summary: "How estate duty and capital gains tax can affect what you leave your family.",
    readTime: "11 min read",
    date: "February 2025",
    image: "/resources/estate-duty.jpg",
    imageAlt: "A family standing together outside their home",
    featured: false,
  },
  {
    slug: "offshore-allowances-south-africa",
    category: "Tax Planning",
    title: "Offshore Allowances for South Africans",
    summary: "Which allowances apply when you invest offshore, and what paperwork do you need?",
    readTime: "8 min read",
    date: "January 2025",
    image: "/resources/offshore-allowances.jpg",
    imageAlt: "An aerial view of the Cape Town coastline",
    featured: false,
  },
  {
    slug: "regulation-28-retirement-portfolio",
    category: "Investment Strategy",
    title: "Understanding Regulation 28",
    summary: "How the rules affect where your retirement fund can invest your savings.",
    readTime: "7 min read",
    date: "December 2024",
    image: "/resources/regulation-28.jpg",
    imageAlt: "A team reviewing investment charts and financial data",
    featured: false,
  },
  {
    slug: "trusts-south-africa",
    category: "Family Wealth",
    title: "Trusts in South Africa: When They Make Sense",
    summary: "What to weigh up before setting up a family trust.",
    readTime: "10 min read",
    date: "November 2024",
    image: "/resources/trusts-south-africa.jpg",
    imageAlt: "Four generations of a family spending time together",
    featured: false,
  },
  {
    slug: "emergency-fund-alternatives",
    category: "Financial Planning",
    title: "Why Your Emergency Fund Should Not Be in a Savings Account",
    summary: "Compare how quickly you can access your money and what you could earn in interest.",
    readTime: "6 min read",
    date: "October 2024",
    image: "/resources/emergency-fund.jpg",
    imageAlt: "A couple reviewing their household budget together",
    featured: false,
  },
]

function ArticleMeta({ date, readTime, light = false }: { date: string; readTime: string; light?: boolean }) {
  const colour = light ? "text-white/80" : "text-[#536A70]"

  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold ${colour}`}>
      <span className="flex items-center gap-1.5">
        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
        {date}
      </span>
      <span className="flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {readTime}
      </span>
    </div>
  )
}

export function ResourcesGrid() {
  const featuredResource = resources.find((resource) => resource.featured)
  const otherResources = resources.filter((resource) => !resource.featured)

  return (
    <section id="guides" tabIndex={-1} className="hero-target bg-[#F7FAFB] py-12 [overflow-wrap:anywhere] sm:py-16">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        {featuredResource ? (
          <article className="grid overflow-hidden rounded-[2rem] bg-[#005166] shadow-[0_24px_75px_rgba(0,81,102,0.16)] lg:grid-cols-[1.08fr_0.92fr]" data-aos="fade-up">
            <div className="relative aspect-video overflow-hidden lg:aspect-auto lg:min-h-full">
              <Image
                src={featuredResource.image}
                alt={featuredResource.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 54vw"
                quality={90}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#005166]/8" aria-hidden="true" />
            </div>
            <div className="flex min-w-0 flex-col justify-center p-6 text-white sm:p-10 lg:p-12">
              <p className="section-kicker text-[#8FD3DD]">Featured guide · {featuredResource.category}</p>
              <h2 className="mt-3 text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl">
                <Link href={`/resources/${featuredResource.slug}`} className="transition-colors hover:text-[#8FD3DD]">
                  {featuredResource.title}
                </Link>
              </h2>
              <p className="mt-4 text-base leading-7 text-white/85">{featuredResource.summary}</p>
              <div className="mt-4">
                <ArticleMeta date={featuredResource.date} readTime={featuredResource.readTime} light />
              </div>
              <Link
                href={`/resources/${featuredResource.slug}`}
                className="group mt-4 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-white"
              >
                Read the guide
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </article>
        ) : null}

        <div className="mt-12" data-aos="fade-up">
          <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#005166] sm:text-4xl">More guides</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherResources.map((resource, index) => (
              <article
                key={resource.slug}
                className="group flex overflow-hidden rounded-[1.6rem] border border-[#C8DDE1] bg-white shadow-[0_16px_48px_rgba(0,81,102,0.06)] transition-transform duration-500 hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 80}
              >
                <Link href={`/resources/${resource.slug}`} className="flex w-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#D5E6E9]">
                    <Image
                      src={resource.image}
                      alt={resource.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      quality={88}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#032A33]/30 to-transparent" aria-hidden="true" />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#307283]">{resource.category}</p>
                    <h3 className="mt-3 text-2xl font-medium leading-tight tracking-[-0.03em] text-[#005166]">{resource.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-[#536A70]">{resource.summary}</p>
                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#D5E4E7] pt-5">
                      <ArticleMeta date={resource.date} readTime={resource.readTime} />
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-[#307283] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
