import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="[overflow-wrap:anywhere] bg-[#EAF4F6] py-10 sm:py-16">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start gap-7 border-t border-primary/20 pt-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.035em] text-primary sm:text-4xl">
              Would you like to speak to an adviser?
            </h2>
            <p className="mt-3 leading-7 text-[#455E65]">
              Tell us what you’d like to discuss and when you’re available. We’ll confirm a time on WhatsApp.
            </p>
          </div>
          <Button size="lg" asChild className="group h-auto min-h-13 max-w-full whitespace-normal rounded-full py-3 text-base font-semibold">
            <Link href="/consultation#request">
              Request a consultation
              <ArrowRight aria-hidden="true" className="ml-2 size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
