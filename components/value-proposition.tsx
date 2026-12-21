import Image from "next/image"
import { FileText, ShieldCheck, Users } from "lucide-react"

const features = [
  {
    name: "Your family",
    description: "Work out how to cover school fees or support a parent while saving for your own retirement.",
    icon: Users,
  },
  {
    name: "Your income",
    description: "See how a break from work or a change in earnings could affect your monthly budget.",
    icon: ShieldCheck,
  },
  {
    name: "Your estate",
    description: "Check that your will and beneficiary nominations reflect who you want to provide for.",
    icon: FileText,
  },
]

export function ValueProposition() {
  return (
    <section className="[overflow-wrap:anywhere] overflow-hidden bg-[#EAF4F6] py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-24">
          <div data-aos="fade-up">
            <h2 className="max-w-xl text-4xl font-medium leading-[1.1] tracking-[-0.035em] text-[#005166] sm:text-5xl">
              When could you afford to retire?
            </h2>
            <p className="mt-8 max-w-xl text-base leading-8 text-[#455E65] sm:text-lg">
              We look at what you spend each month, what you’ve saved and who relies on your income.
              Then we can show you what retiring a few years earlier or later could mean for your family.
            </p>
          </div>

          <figure className="relative" data-aos="fade-up" data-aos-delay="120">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] bg-[#B8D0D5] shadow-[0_24px_70px_rgba(0,81,102,0.18)]">
              <Image
                src="/videos/hero-generations-poster.jpg"
                alt="A family spending time together at sunset"
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
            </div>
          </figure>
        </div>

        <div className="mt-20 grid border-y border-[#BCD5DA] md:grid-cols-3" data-aos="fade-up">
          {features.map((feature, index) => (
            <article
              key={feature.name}
              className={`py-9 md:px-9 ${index > 0 ? "border-t border-[#BCD5DA] md:border-l md:border-t-0" : ""}`}
            >
              <feature.icon className="h-6 w-6 text-[#307283]" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[#005166]">{feature.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[#536A70]">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
