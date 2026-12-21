"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { waLink } from "@/lib/whatsapp"
import { Menu, X } from "lucide-react"

const navigation = [
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
]

interface NavigationProps {
  home?: boolean
  /**
   * "overlay" floats transparently over a dark video hero and turns solid on
   * scroll. "solid" is the regular in-flow header for pages without a hero.
   */
  variant?: "overlay" | "solid"
}

export function Navigation({ variant = "solid", home = false }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (variant !== "overlay") return
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [variant])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const dialog = menu.current
    const desktop = window.matchMedia("(min-width: 64rem)")
    const close = () => setMobileMenuOpen(false)
    dialog?.addEventListener("cancel", close)
    desktop.addEventListener("change", close)
    dialog?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      dialog?.removeEventListener("cancel", close)
      desktop.removeEventListener("change", close)
      dialog?.close()
      document.body.style.overflow = previous
      menuTrigger.current?.focus({ preventScroll: true })
    }
  }, [mobileMenuOpen])

  const transparent = variant === "overlay" && !scrolled

  const chatAction = transparent
    ? "h-11 rounded-full border border-white/60 bg-[#032A33]/40 px-5 font-semibold text-white hover:bg-[#032A33]/65"
    : "h-11 rounded-full border border-primary/40 bg-transparent px-5 font-semibold text-primary hover:bg-muted"
  const consultationAction = transparent
    ? "premium-action h-11 rounded-full bg-white px-6 text-sm font-bold text-[#005166] hover:bg-[#EAF4F6]"
    : "premium-action h-11 rounded-full px-6 text-sm font-bold"

  const headerClass = transparent
    ? "fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-transparent transition-colors duration-300"
    : variant === "overlay"
      ? "fixed inset-x-0 top-0 z-50 w-full border-b border-border/60 bg-background/94 shadow-[0_8px_30px_rgba(10,40,37,0.06)] backdrop-blur-xl transition-colors duration-300 supports-[backdrop-filter]:bg-background/86"
      : "sticky top-0 z-50 w-full border-b border-border/60 bg-background/94 backdrop-blur-xl supports-[backdrop-filter]:bg-background/86"

  return (
    <>
      <header className={`${headerClass} navigation-arrive`}>
        <div className={`hidden border-b py-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] sm:block ${transparent ? "border-white/10 text-white/85" : "border-border/50 text-muted-foreground"}`}>
          <div className="mx-auto flex max-w-[90rem] items-center justify-between px-6 sm:px-8 lg:px-12">
            <span>Independent financial advice · Founded in 2018</span>
            <span>Bryanston East, Johannesburg</span>
          </div>
        </div>
        <nav className="mx-auto flex max-w-[90rem] items-center justify-between px-6 py-3 sm:px-8 lg:px-12" aria-label="Global">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 block p-1.5" aria-label="Imvelo Wealth home">
              <span className={transparent ? "white-logo block" : "block"}>
                <Image
                  src="/imvelo-logo-transparent.png"
                  alt="Imvelo Wealth"
                  width={184}
                  height={69}
                  className="h-12 w-auto sm:h-14"
                  priority
                />
              </span>
            </Link>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 ${transparent ? "text-white" : "text-foreground"}`}
              ref={menuTrigger}
              aria-haspopup="dialog"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-9">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={
                  transparent
                    ? "nav-link text-sm font-semibold leading-6 text-white/95 transition-colors hover:text-white"
                    : "nav-link text-sm font-semibold leading-6 text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Button
              asChild
              className={home ? chatAction : consultationAction}
            >
              {home ? (
                <a href={waLink()} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-4" /> Chat on WhatsApp
                </a>
              ) : (
                <Link href="/consultation">Start a conversation</Link>
              )}
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <dialog
          ref={menu}
          aria-label="Main menu"
          className="mobile-menu-arrive fixed inset-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[#064654] px-6 py-6 text-white"
        >
          <div className="mx-auto flex min-h-[calc(100dvh-3rem)] max-w-lg flex-col">
            <div className="flex items-center justify-between border-b border-white/15 pb-6">
              <Link
                href="/"
                className="-m-1.5 block p-1.5"
                aria-label="Imvelo Wealth home"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="white-logo block">
                  <Image
                    src="/imvelo-logo-transparent.png"
                    alt="Imvelo Wealth"
                    width={184}
                    height={69}
                    className="h-14 w-auto"
                  />
                </span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-full border border-white/20 p-2.5 text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between pt-10">
              <div className="space-y-1">
                {navigation.map((item, index) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="mobile-menu-item-arrive block border-b border-white/15 py-5 text-3xl font-medium leading-tight tracking-[-0.03em] text-white transition-colors hover:text-[#8FD3DD]"
                    style={{ animationDelay: `${80 + index * 55}ms` }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="mobile-menu-item-arrive pt-10" style={{ animationDelay: "320ms" }}>
                <Button asChild size="lg" className="h-auto min-h-12 w-full whitespace-normal rounded-full bg-white text-center font-bold text-[#005166] hover:bg-[#EAF4F6]">
                  <Link href={home ? "/consultation#request" : "/consultation"} onClick={() => setMobileMenuOpen(false)}>
                    {home ? "Request a consultation" : "Start a conversation"}
                  </Link>
                </Button>
                {home && (
                  <a href={waLink()} target="_blank" rel="noreferrer" className="mt-3 flex min-h-11 items-center justify-center gap-2 text-sm font-semibold">
                    <WhatsAppIcon className="size-4" /> Chat on WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
