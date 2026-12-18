"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled || open ? "glass-strong bg-bg/70" : "glass"
        }`}
      >
        <a href="#inicio" className="flex items-center gap-3" aria-label={`${site.name}, ir al inicio`}>
          <Image src="/logo.png" alt="" width={40} height={33} className="h-9 w-auto" priority />
          <span className="font-display text-base font-semibold tracking-tight">
            Ecoclima <span className="text-primary">Chiloé</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[15px] font-medium text-muted transition hover:text-text">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Hola, quiero cotizar con Ecoclima Chiloé.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[15px] font-semibold text-primary-ink transition hover:bg-primary-hover sm:inline-flex"
          >
            <WhatsAppIcon width={18} height={18} /> Cotizar por WhatsApp
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-movil" aria-label="Móvil" className="glass-strong mx-auto mt-2 max-w-6xl rounded-2xl bg-bg/90 p-3 lg:hidden">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-lg font-medium hover:bg-glass/20"
            >
              {n.label}
            </a>
          ))}
          <a
            href={whatsappLink("Hola, quiero cotizar con Ecoclima Chiloé.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-ink"
          >
            <WhatsAppIcon width={20} height={20} /> Cotizar por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
