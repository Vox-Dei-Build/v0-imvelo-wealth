"use client"

import { useMemo, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, CalendarDays, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { waLink } from "@/lib/whatsapp"

const topics = [
  "Build a complete financial plan",
  "Review investments and savings",
  "Plan for retirement",
  "Protect my family and estate",
  "Plan for my business or employees",
  "I am not sure yet",
]

const lifeStages = [
  "Growing my career",
  "Building a family",
  "Established professional",
  "Approaching retirement",
  "Already retired",
  "Business owner or employer",
]

const timeWindows = ["Morning · 09:00–12:00", "Afternoon · 12:00–17:00", "No time preference"]

const stepCopy = [
  {
    title: "What would you like help with?",
    description: "Choose one topic. You’ll review and send your request in WhatsApp.",
  },
  {
    title: "Which best describes you?",
    description: "Choose the option that fits your situation best.",
  },
  {
    title: "What’s your first name?",
    description: "You can also add a question for your adviser.",
  },
  {
    title: "When would suit you best?",
    description: "Choose a time of day. You can add a date if you have one in mind.",
  },
]

function ChoiceGrid({
  options,
  value,
  onChange,
}: {
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 sm:gap-3" role="radiogroup" aria-labelledby="request-question">
      {options.map((option) => {
        const selected = value === option
        return (
          <label
            key={option}
            className={`relative flex min-h-12 cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold leading-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2 sm:min-h-16 ${
              selected
                ? "border-[#005166] bg-[#005166] text-white shadow-lg"
                : "border-[#C8DDE1] bg-[#F7FAFB] text-[#455E65] hover:border-[#307283]/50 hover:bg-white"
            }`}
          >
            <input
              type="radio"
              name="consultation-choice"
              value={option}
              checked={selected}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            <span>{option}</span>
            <span
              className={`ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                selected ? "border-[#8FD3DD] bg-[#8FD3DD] text-[#005166]" : "border-[#B9D2D7]"
              }`}
              aria-hidden="true"
            >
              {selected ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
            </span>
          </label>
        )
      })}
    </div>
  )
}

export function ConsultationForm() {
  const [step, setStep] = useState(0)
  const question = useRef<HTMLHeadingElement>(null)
  const [topic, setTopic] = useState("")
  const [lifeStage, setLifeStage] = useState("")
  const [name, setName] = useState("")
  const [note, setNote] = useState("")
  const [timeWindow, setTimeWindow] = useState("")
  const [preferredDate, setPreferredDate] = useState("")

  function goToStep(next: number) {
    setStep(next)
    requestAnimationFrame(() => {
      question.current?.focus({ preventScroll: true })
      question.current?.closest("section")?.scrollIntoView({ block: "start" })
    })
  }

  const minimumDate = useMemo(() => {
    const today = new Date()
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
    return localDate.toISOString().split("T")[0]
  }, [])

  const message = useMemo(
    () =>
      [
        `Hi Imvelo Wealth 👋 My name is ${name.trim()}.`,
        `I would like help with: ${topic}.`,
        `Where I am in life: ${lifeStage}.`,
        note.trim() ? `What is on my mind: ${note.trim()}` : null,
        `Preferred consultation date: ${preferredDate || "Any suitable weekday"}.`,
        `Preferred time: ${timeWindow}.`,
        "Please let me know what appointment time is available.",
      ]
        .filter(Boolean)
        .join("\n"),
    [lifeStage, name, note, preferredDate, timeWindow, topic],
  )

  const canContinue = [Boolean(topic), Boolean(lifeStage), Boolean(name.trim()), Boolean(timeWindow)][step]
  const progress = ((step + 1) / stepCopy.length) * 100
  const current = stepCopy[step]

  return (
    <section id="request" tabIndex={-1} className="min-w-0 scroll-mt-24 overflow-hidden [overflow-wrap:anywhere] rounded-[2rem] sm:scroll-mt-36 bg-white shadow-[0_24px_80px_rgba(0,81,102,0.13)] ring-1 ring-[#CFDFE2]">
      <div className="h-1.5 bg-[#D9E7EA]" aria-hidden="true">
        <div className="h-full bg-[#36859A] transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>

      <div className="p-5 sm:p-8 lg:p-10">
        <p className="section-kicker text-[#307283]">Step {step + 1} of {stepCopy.length}</p>

        <div key={`step-copy-${step}`} className="form-step-enter mt-5">
          <h2 ref={question} id="request-question" tabIndex={-1} className="mt-3 text-3xl font-medium leading-[1.15] tracking-[-0.035em] text-[#005166] sm:text-4xl">{current.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#536A70]">{current.description}</p>
        </div>

        <div key={`step-form-${step}`} className="form-step-enter mt-5">
          {step === 0 ? <ChoiceGrid options={topics} value={topic} onChange={setTopic} /> : null}
          {step === 1 ? <ChoiceGrid options={lifeStages} value={lifeStage} onChange={setLifeStage} /> : null}
          {step === 2 ? (
            <div className="space-y-7">
              <div className="space-y-3">
                <Label htmlFor="consultation-name" className="text-sm font-bold text-[#005166]">Your first name *</Label>
                <Input
                  id="consultation-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Naledi"
                  autoComplete="given-name"
                  className="h-14 rounded-xl border-[#C8DDE1] bg-[#F7FAFB] px-4 text-base"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="consultation-note" className="text-sm font-bold text-[#005166]">A short note (optional)</Label>
                <Textarea
                  id="consultation-note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="e.g. I recently changed jobs and need to decide what to do with my pension…"
                  rows={4}
                  className="rounded-xl border-[#C8DDE1] bg-[#F7FAFB] p-4 text-base"
                />
              </div>
            </div>
          ) : null}
          {step === 3 ? (
            <div className="space-y-7">
              <div className="space-y-3">
                <Label htmlFor="consultation-date" className="text-sm font-bold text-[#005166]">
                  Preferred date <span className="font-medium text-[#536A70]">(optional)</span>
                </Label>
                <Input
                  id="consultation-date"
                  type="date"
                  min={minimumDate}
                  value={preferredDate}
                  onChange={(event) => setPreferredDate(event.target.value)}
                  className="h-14 rounded-xl border-[#C8DDE1] bg-[#F7FAFB] px-4 text-base"
                />
              </div>
              <ChoiceGrid options={timeWindows} value={timeWindow} onChange={setTimeWindow} />
              {timeWindow ? (
                <div className="flex gap-4 rounded-2xl bg-[#EAF4F6] p-5 text-sm leading-7 text-[#455E65]">
                  <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#307283]" aria-hidden="true" />
                  <p>
                    Review the message and send it in WhatsApp. Your appointment is confirmed when we agree on a time.
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="mt-5 flex flex-col-reverse gap-3 border-t border-[#D3E3E6] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          {step > 0 && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => goToStep(step - 1)}
              className="min-h-11 rounded-full px-5 text-[#455E65]"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          )}

          {step < stepCopy.length - 1 ? (
            <Button
              type="button"
              onClick={() => goToStep(step + 1)}
              disabled={!canContinue}
              className="h-auto min-h-12 max-w-full whitespace-normal rounded-full px-7 font-bold sm:ml-auto"
            >
              Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              asChild={canContinue}
              disabled={!canContinue}
              className="h-auto min-h-12 w-full max-w-full whitespace-normal rounded-full bg-[#25D366] px-4 font-bold text-[#073844] hover:bg-[#20bd5b] sm:w-auto"
            >
              {canContinue ? (
                <a href={waLink(message)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="mr-2 h-5 w-5" />
                  Review in WhatsApp
                </a>
              ) : (
                <span className="flex items-center">
                  <WhatsAppIcon className="mr-2 h-5 w-5" />
                  Review in WhatsApp
                </span>
              )}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
