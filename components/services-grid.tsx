import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Briefcase, FileText, GraduationCap, PiggyBank, RefreshCw, Users } from "lucide-react"

const serviceGroups = [
  {
    title: "For you and your family",
    image: "/imagery/services-family.jpg",
    imageAlt: "A mother spending time with her children at home",
    dark: false,
    services: [
      {
        title: "Financial Planning",
        description: "Bring your savings, investments and insurance into one plan.",
        icon: PiggyBank,
        href: "/services/financial-planning",
      },
      {
        title: "Estate Planning",
        description: "Review your will and plan how your estate will cover its costs.",
        icon: FileText,
        href: "/services/estate-planning",
      },
      {
        title: "Retirement Benefit Counselling",
        description: "Compare your retirement fund options when you change jobs or retire.",
        icon: RefreshCw,
        href: "/services/retirement-counselling",
      },
    ],
  },
  {
    title: "For your business and employees",
    image: "/imagery/services-business.jpg",
    imageAlt: "Three women discussing plans together",
    dark: true,
    services: [
      {
        title: "Employee Benefits",
        description: "Choose retirement benefits and group cover for your employees.",
        icon: Users,
        href: "/services/employee-benefits",
      },
      {
        title: "Financial Coaching",
        description: "Help your team manage debt, draw up a budget and save.",
        icon: GraduationCap,
        href: "/services/financial-coaching",
      },
      {
        title: "Business Assurance",
        description: "Plan for the loss of a business partner or key employee.",
        icon: Briefcase,
        href: "/services/business-assurance",
      },
    ],
  },
]

export function ServicesGrid() {
  return (
    <section id="services" tabIndex={-1} className="hero-target bg-[#F7FAFB] py-12 [overflow-wrap:anywhere] sm:py-16">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          {serviceGroups.map((group, index) => (
            <article
              key={group.title}
              className={`overflow-hidden rounded-[2rem] shadow-[0_12px_32px_rgba(0,81,102,0.08)] ${
                group.dark ? "bg-[#005166] text-white" : "border border-[#C8DDE1] bg-white text-[#005166]"
              }`}
              data-aos="fade-up"
              data-aos-delay={index * 120}
            >
              <div className="relative flex min-h-40 items-end overflow-hidden sm:min-h-52">
                <Image
                  src={group.image}
                  alt={group.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={90}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#032A33]/95 via-[#032A33]/55 to-transparent" aria-hidden="true" />
                <h2 className="relative p-5 text-2xl font-medium leading-tight tracking-[-0.035em] text-white sm:p-6 sm:text-3xl">
                  {group.title}
                </h2>
              </div>

              <div>
                {group.services.map((service) => (
                  <Link
                    key={service.title}
                    href={service.href}
                    className={`group flex items-start gap-3 border-b p-5 transition-colors last:border-b-0 sm:gap-4 sm:p-6 ${
                      group.dark
                        ? "border-white/15 hover:bg-white/8"
                        : "border-[#C8DDE1] hover:bg-[#EAF4F6]"
                    }`}
                  >
                    <span
                      className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full sm:flex ${
                        group.dark ? "bg-white/10 text-[#8FD3DD]" : "bg-[#EAF4F6] text-[#307283]"
                      }`}
                    >
                      <service.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold tracking-[-0.02em]">{service.title}</span>
                      <span className={`mt-1 block text-sm leading-6 ${group.dark ? "text-white/85" : "text-[#536A70]"}`}>
                        {service.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`mt-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                        group.dark ? "text-[#8FD3DD]" : "text-[#307283]"
                      }`}
                    />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
