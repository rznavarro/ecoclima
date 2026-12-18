"use client";

import { useState } from "react";
import AuroraBeam from "@/components/effects/AuroraBeam";
import VaporType from "@/components/effects/VaporType";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { contact } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

const field =
  "min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-text placeholder:text-muted/70 focus:border-primary";

export default function Contacto() {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const nombre = String(d.get("nombre") || "").trim();
    const telefono = String(d.get("telefono") || "").trim();
    if (!nombre || !telefono) {
      setError("Completa tu nombre y teléfono para que podamos responderte.");
      return;
    }
    setError("");
    const msg = [
      "Hola, quiero una cotización con Ecoclima Chiloé.",
      `Nombre: ${nombre}`,
      `Teléfono: ${telefono}`,
      `Comuna: ${String(d.get("comuna") || "").trim() || "—"}`,
      `Servicio: ${String(d.get("servicio") || "")}`,
      `Mensaje: ${String(d.get("mensaje") || "").trim() || "—"}`,
    ].join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contacto" className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <AuroraBeam intensity={0.45} className="-z-10" />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <VaporType text={contact.title} className="text-4xl font-bold leading-tight sm:text-6xl" />
          <p className="mt-5 max-w-lg text-lg text-muted">{contact.text}</p>
          <a
            href={whatsappLink("Hola, quiero cotizar con Ecoclima Chiloé.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-14 items-center gap-2.5 rounded-2xl bg-primary px-7 text-lg font-semibold text-primary-ink shadow-[0_10px_40px_-10px_rgba(67,152,110,0.8)] transition hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            <WhatsAppIcon width={22} height={22} /> {contact.cta}
          </a>
          <ul className="mt-10 space-y-4 text-lg">
            <li className="flex items-start gap-3">
              <PinIcon className="mt-1 shrink-0 text-primary-hover" />
              <span>
                {site.address}{" "}
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-semibold text-frio underline-offset-4 hover:underline">
                  Cómo llegar
                </a>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="shrink-0 text-primary-hover" />
              <a href={site.phoneHref} className="hover:underline">{site.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-3">
              <MailIcon className="shrink-0 text-primary-hover" />
              <a href={`mailto:${site.email}`} className="break-all hover:underline">{site.email}</a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="glass-strong rounded-3xl bg-bg/50 p-6 sm:p-8" noValidate>
          <h3 className="mb-6 text-2xl font-semibold">Pide tu cotización</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-muted">Nombre *</span>
              <input name="nombre" autoComplete="name" required className={field} placeholder="Tu nombre" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-muted">Teléfono *</span>
              <input name="telefono" type="tel" autoComplete="tel" inputMode="tel" required className={field} placeholder="+56 9 ..." />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-muted">Comuna</span>
              <input name="comuna" className={field} placeholder="Ancud, Castro, Quellón..." />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-muted">Servicio</span>
              <select name="servicio" className={field} defaultValue={contact.serviceOptions[0]}>
                {contact.serviceOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-sm font-medium text-muted">Mensaje</span>
            <textarea name="mensaje" rows={4} className={`${field} py-3`} placeholder="Cuéntanos qué espacio quieres climatizar" />
          </label>
          {error && (
            <p role="alert" className="mt-4 text-calido">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-primary px-6 text-lg font-semibold text-primary-ink transition hover:bg-primary-hover"
          >
            <WhatsAppIcon width={22} height={22} /> Enviar por WhatsApp
          </button>
          <p className="mt-3 text-center text-sm text-muted">Se abrirá WhatsApp con tu mensaje listo para enviar.</p>
        </form>
      </div>
    </section>
  );
}
