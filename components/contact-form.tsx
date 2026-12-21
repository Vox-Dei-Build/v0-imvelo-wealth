"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" })

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const subject = encodeURIComponent("Website enquiry")
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone || "Not provided"}`,
        "",
        formData.message,
      ].join("\n"),
    )

    window.location.href = `mailto:info@imvelowealth.co.za?subject=${subject}&body=${body}`
  }

  return (
    <section id="email" className="min-w-0 scroll-mt-36 overflow-hidden rounded-[2rem] [overflow-wrap:anywhere] bg-white shadow-[0_24px_80px_rgba(0,81,102,0.13)] ring-1 ring-[#CFDFE2]">
      <div className="h-1.5 bg-[#36859A]" aria-hidden="true" />
      <div className="p-5 sm:p-8 lg:p-10">
        <h2 className="text-3xl font-medium leading-tight tracking-[-0.035em] text-primary sm:text-4xl">
          Email the team
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#536A70]">
          You’ll review and send the message in your email app.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-3">
              <Label htmlFor="contact-name" className="font-bold text-[#005166]">Your name *</Label>
              <Input
                id="contact-name"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                autoComplete="name"
                required
                className="h-14 rounded-xl border-[#C8DDE1] bg-[#F7FAFB] px-4 text-base"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="contact-email" className="font-bold text-[#005166]">Email *</Label>
              <Input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                autoComplete="email"
                required
                className="h-14 rounded-xl border-[#C8DDE1] bg-[#F7FAFB] px-4 text-base"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="contact-phone" className="font-bold text-[#005166]">Phone number (optional)</Label>
            <Input
              id="contact-phone"
              type="tel"
              value={formData.phone}
              onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
              autoComplete="tel"
              placeholder="+27"
              className="h-14 rounded-xl border-[#C8DDE1] bg-[#F7FAFB] px-4 text-base"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="contact-message" className="font-bold text-[#005166]">Message *</Label>
            <Textarea
              id="contact-message"
              value={formData.message}
              onChange={(event) => setFormData({ ...formData, message: event.target.value })}
              required
              rows={4}
              placeholder="Tell us briefly what you would like help with."
              className="rounded-xl border-[#C8DDE1] bg-[#F7FAFB] p-4 text-base"
            />
          </div>

          <Button type="submit" size="lg" className="group h-auto min-h-13 w-full whitespace-normal rounded-full bg-[#005166] font-bold text-white hover:bg-[#307283] sm:w-auto sm:px-8">
            Prepare email
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </form>
      </div>
    </section>
  )
}
