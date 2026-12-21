"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Settings2, X } from "lucide-react"

type CookieChoice = {
  analytics: boolean
  marketing: boolean
}

const STORAGE_KEY = "imvelo-cookie-preferences"

export function CookieConsent() {
  const preferenceButton = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState<boolean | null>(null)
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const [choice, setChoice] = useState<CookieChoice>({ analytics: false, marketing: false })

  useEffect(() => {
    setVisible(!window.localStorage.getItem(STORAGE_KEY))
  }, [])

  function save(nextChoice: CookieChoice) {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...nextChoice,
        necessary: true,
        savedAt: new Date().toISOString(),
      })
    )
    setChoice(nextChoice)
    setVisible(false)
    setPreferencesOpen(false)
  }

  if (visible === false) return null

  return (
    <aside
      hidden={visible === null}
      aria-label="Cookie choices"
      className="cookie-notice fixed inset-x-0 bottom-0 z-[70] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && preferencesOpen) {
          setPreferencesOpen(false)
          preferenceButton.current?.focus()
        }
      }}
    >
      <div className={`mx-auto max-w-[54rem] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-[#F7FAFB] px-4 pb-3 shadow-2xl [overflow-wrap:anywhere] sm:px-5 sm:py-3 ${preferencesOpen ? "max-h-[75dvh]" : "max-h-[42dvh]"}`}>
        <div className="grid items-center gap-x-5 gap-y-2 md:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center justify-between">
              <button
                type="button"
                ref={preferenceButton}
                aria-expanded={preferencesOpen}
                aria-controls="cookie-options"
                onClick={() => setPreferencesOpen(!preferencesOpen)}
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
              >
                <Settings2 className="size-4" /> Cookie preferences
              </button>
              <button
                type="button"
                onClick={() => save({ analytics: false, marketing: false })}
                className="-mr-2 flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
                aria-label="Close cookie notice"
              >
                <X className="size-4" />
              </button>
            </div>
            <p className="text-sm leading-5 text-muted-foreground">
              Analytics and marketing are optional.
            </p>
          </div>
          <div id="cookie-options" hidden={!preferencesOpen} className="space-y-2 py-2 md:col-span-2">
            {(["analytics", "marketing"] as const).map((key) => (
              <label key={key} className="flex items-center gap-3 rounded-lg border p-3 text-sm">
                <Checkbox
                  checked={choice[key]}
                  onCheckedChange={(checked) => setChoice({ ...choice, [key]: checked === true })}
                />
                <span>
                  {key === "analytics" ? "Analytics to understand how visitors use the site" : "Marketing for advertising campaigns"}
                </span>
              </label>
            ))}
          </div>
          <div className="cookie-actions grid grid-cols-2 gap-2 md:col-start-2 md:row-start-1">
            <Button variant="outline" className="h-auto min-h-11 whitespace-normal rounded-full px-2 sm:px-5" onClick={() => save({ analytics: false, marketing: false })}>
              Essential only
            </Button>
            <Button variant="outline" className="h-auto min-h-11 whitespace-normal rounded-full px-2 sm:px-5" onClick={() => save(preferencesOpen ? choice : { analytics: true, marketing: true })}>
              {preferencesOpen ? "Save choices" : "Accept all"}
            </Button>
          </div>
        </div>
      </div>
    </aside>
  )
}
