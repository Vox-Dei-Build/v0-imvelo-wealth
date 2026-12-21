const steps = [
  {
    id: "01",
    name: "Your priorities",
    description: "We ask about your income, commitments and the people who depend on you.",
  },
  {
    id: "02",
    name: "Your options",
    description: "We compare ways to reach your goals and explain the costs and risks of each one.",
  },
  {
    id: "03",
    name: "Putting the plan in place",
    description: "You choose what to do. We help with the paperwork and follow up with providers.",
  },
  {
    id: "04",
    name: "Keeping it current",
    description: "We review your plan with you as your work, family or business changes.",
  },
]

export function ProcessSection() {
  return (
    <section className="[overflow-wrap:anywhere] bg-[#005166] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.78fr_1.42fr] lg:gap-24">
          <div data-aos="fade-up">
            <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-5xl">
              How we work with you
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-white/85">
              We agree on the work and what it will cost before we start.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {steps.map((step, index) => (
              <div key={step.name} className="border-t border-white/18 pt-6" data-aos="fade-up" data-aos-delay={index * 80}>
                <div className="font-serif text-4xl text-[#8FD3DD]">{step.id}</div>
                <h3 className="mt-7 text-2xl font-medium tracking-[-0.025em] text-white">{step.name}</h3>
                <p className="mt-4 text-sm leading-7 text-white/85">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
