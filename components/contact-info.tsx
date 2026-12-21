import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { waLink } from "@/lib/whatsapp"

const details = [
  { label: "Phone", value: "010 109 5097", href: "tel:+27101095097", icon: Phone },
  { label: "Email", value: "info@imvelowealth.co.za", href: "mailto:info@imvelowealth.co.za", icon: Mail },
  { label: "WhatsApp", value: "Chat on WhatsApp", href: waLink(), icon: WhatsAppIcon },
]

export function ContactInfo() {
  return (
    <aside className="min-w-0 [overflow-wrap:anywhere] lg:sticky lg:top-36">
      <h2 className="sr-only">Contact details</h2>
      <div className="overflow-hidden rounded-[2rem] bg-[#005166] text-white">
        <div className="flex items-start gap-4 border-b border-white/15 p-5 sm:p-6">
          <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#8FD3DD]" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">Office</p>
            <p className="mt-2 text-sm font-semibold leading-6">
              Aluwani House, EPPF Office Park
              <br />
              24 Georgian Crescent East
              <br />
              Bryanston East, Johannesburg, 2152
            </p>
          </div>
        </div>

        {details.map((detail) => (
          <a key={detail.label} href={detail.href} className="flex items-start gap-4 border-b border-white/15 p-5 transition-colors hover:bg-white/8 sm:p-6">
            <detail.icon className="mt-1 h-5 w-5 shrink-0 text-[#8FD3DD]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">{detail.label}</p>
              <p className="mt-1 font-semibold underline decoration-white/45 underline-offset-4">{detail.value}</p>
            </div>
          </a>
        ))}

        <div className="flex items-start gap-4 p-5 sm:p-6">
          <Clock className="mt-1 h-5 w-5 shrink-0 text-[#8FD3DD]" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">Office hours</p>
            <p className="mt-2 text-sm font-semibold">Monday–Friday · 09:00–17:00</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
