import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hola, quiero cotizar con Ecoclima Chiloé.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-ink shadow-[0_10px_30px_-6px_rgba(67,152,110,0.9)] transition hover:scale-105 hover:bg-primary-hover sm:hidden"
    >
      <WhatsAppIcon width={28} height={28} />
    </a>
  );
}
