import Image from "next/image";
import { nav, footer } from "@/lib/content";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt="" width={48} height={40} className="h-10 w-auto" />
          <div>
            <p className="font-display font-semibold">{site.name}</p>
            <p className="text-sm text-muted">{footer.tagline}</p>
          </div>
        </div>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-text">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="glass grid h-11 w-11 place-items-center rounded-full"><FacebookIcon /></a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="glass grid h-11 w-11 place-items-center rounded-full"><InstagramIcon /></a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-sm text-muted">© 2026 {site.name}. Todos los derechos reservados.</p>
    </footer>
  );
}
