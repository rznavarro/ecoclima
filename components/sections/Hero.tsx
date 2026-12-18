import AuroraBeam from "@/components/effects/AuroraBeam";
import SmokeType from "@/components/effects/SmokeType";
import SpeedCounter from "@/components/effects/SpeedCounter";
import { WhatsAppIcon, PhoneIcon } from "@/components/ui/Icons";
import { hero } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-16 pt-32 sm:px-8">
      <AuroraBeam className="-z-20" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-bg/85 via-bg/45 to-transparent lg:from-bg/70 lg:via-bg/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div className="mx-auto w-full max-w-6xl">
        <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-frio">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          {hero.eyebrow}
        </p>

        <SmokeType
          text={hero.title}
          highlight={hero.highlight}
          className="max-w-4xl text-[2.5rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
        />

        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{hero.lead}</p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink("Hola, quiero cotizar calefacción o aire acondicionado.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-primary px-7 text-lg font-semibold text-primary-ink shadow-[0_10px_40px_-10px_rgba(67,152,110,0.8)] transition hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            <WhatsAppIcon width={22} height={22} /> {hero.ctaPrimary}
          </a>
          <a
            href={site.phoneHref}
            className="glass inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl px-7 text-lg font-semibold transition hover:bg-glass/25"
          >
            <PhoneIcon width={20} height={20} /> {hero.ctaSecondary} {site.phoneDisplay}
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {hero.trust.map((t) => (
            <div key={t.label} className="glass rounded-2xl p-4 sm:p-5">
              <dt className="sr-only">{t.label}</dt>
              <dd className="font-display text-3xl font-bold sm:text-4xl">
                {"to" in t && t.to !== undefined ? (
                  <SpeedCounter to={t.to} prefix={t.prefix} />
                ) : (
                  <span>{"text" in t ? t.text : ""}</span>
                )}
                <span className="mt-1 block font-sans text-sm font-medium text-muted">{t.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
