import Image from "next/image"

const clients = [
  "Professionals saving for the future",
  "Families planning for their children",
  "People preparing for retirement or already retired",
  "Employers and business owners",
]

export function AboutStory() {
  return (
    <section className="bg-white py-12 [overflow-wrap:anywhere] sm:py-16">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-[2rem] bg-[#EAF4F6] lg:grid-cols-[0.82fr_1.18fr]" data-aos="fade-up">
          <figure className="relative flex min-h-48 items-end overflow-hidden sm:min-h-56 lg:min-h-full">
            <Image
              src="/videos/hero-sunlight-leaves-poster.jpg"
              alt="Sunlight moving through green leaves"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#032A33]/90 via-[#032A33]/60 to-transparent" aria-hidden="true" />
            <figcaption className="relative p-6 text-white sm:p-10">
              <p className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Imvelo</p>
              <p className="mt-2 text-lg">For us, the isiXhosa name means “to bring forth”.</p>
            </figcaption>
          </figure>

          <div className="p-6 sm:p-10 lg:p-12">
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.035em] text-[#005166] sm:text-4xl">
              Why we started Imvelo
            </h2>
            <p className="mt-5 leading-7 text-[#536A70]">
              We started Imvelo in 2018 to help people understand their financial choices. How much can you put away for
              your children’s education? What income will you need when you retire?
            </p>
            <p className="mt-4 leading-7 text-[#536A70]">
              We explain your options, put our advice in writing and review your plan with you as your circumstances change.
            </p>
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-[2rem] bg-[#005166]" data-aos="fade-up">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative aspect-video lg:aspect-auto lg:min-h-full">
              <Image
                src="/videos/hero-generations-poster.jpg"
                alt="A family spending time together at sunset"
                fill
                sizes="(max-width: 1024px) 100vw, 54vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#005166]/10" aria-hidden="true" />
            </div>
            <div className="flex flex-col justify-center p-6 text-white sm:p-10 lg:p-12">
              <h2 className="text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl">
                Who we advise
              </h2>
              <ul className="mt-5 divide-y divide-white/20">
                {clients.map((client) => (
                  <li key={client} className="py-3 text-base text-white/90">
                    {client}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
