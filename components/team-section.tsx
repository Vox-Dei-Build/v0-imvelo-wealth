import Image from "next/image"

// Per client direction: leadership only — the wider team is acknowledged in
// text without photos. Designations sit after the name (e.g. "…, CFP®").
const leadership = [
  {
    name: "Siba Njoba, CFP®",
    role: "Co-founder · Director & Wealth Manager",
    bio: "Siba advises clients making their first investment or preparing to hand over a business.",
    image: "/team/siba-njoba-enhanced-v2.jpg",
  },
  {
    name: "Palesa Tlholoe, CFP®",
    role: "Co-founder · Director & Wealth Manager",
    bio: "Palesa starts by asking families what they need today and what they want to plan for together.",
    image: "/team/palesa-tlholoe.jpeg",
  },
]

export function TeamSection() {
  return (
    <section id="founders" tabIndex={-1} className="hero-target bg-[#F7FAFB] py-12 [overflow-wrap:anywhere] sm:py-16">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        <h2 className="text-center text-3xl font-medium tracking-[-0.035em] text-[#005166] sm:text-4xl" data-aos="fade-up">
          Our founders
        </h2>
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2">
          {leadership.map((person, index) => (
            <article
              key={person.name}
              className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_12px_32px_rgba(0,81,102,0.08)]"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="relative aspect-square overflow-hidden bg-[#D4E2E5]">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  quality={95}
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#005166] sm:text-3xl">{person.name}</h3>
                <p className="mt-2 text-sm font-medium text-[#307283]">{person.role}</p>
                <p className="mt-3 text-sm leading-7 text-[#536A70] sm:text-base">{person.bio}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-[#536A70] sm:text-base" data-aos="fade-up">
          Siba and Palesa work with a team of advisers, paraplanners, client service staff and compliance specialists.
        </p>
      </div>
    </section>
  )
}
