import Image from "next/image"
import { Phone } from "lucide-react"

export function ConsultationProcess() {
  return (
    <aside className="min-w-0 overflow-hidden rounded-[2rem] bg-primary text-white [overflow-wrap:anywhere] lg:sticky lg:top-36">
      <div className="relative hidden aspect-[16/9] lg:block">
        <Image
          src="/imagery/consultation-team.jpg"
          alt=""
          fill
          sizes="34vw"
          className="object-cover"
        />
      </div>
      <div className="p-6 sm:p-8">
        <h2 className="text-2xl font-medium leading-tight tracking-[-0.03em]">Prefer to call?</h2>
        <p className="mt-3 leading-6 text-white/90">We’re available Monday to Friday, 09:00 to 17:00.</p>
        <a href="tel:+27101095097" className="mt-3 inline-flex min-h-11 items-center gap-3 font-semibold underline underline-offset-4">
          <Phone className="size-5 shrink-0" aria-hidden="true" /> 010 109 5097
        </a>
      </div>
    </aside>
  )
}
