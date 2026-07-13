import Image from "next/image";
import { WhatsAppIcon } from "./WhatsAppIcon";

const LINKS = ["Novios", "Corte XV", "Colección", "La Casa"];

/**
 * Visual-only for now: routes (/novios, /agendar, wa.me link) land in
 * build-sequence steps 3 and 5. Keep non-interactive until then.
 */
export function SiteNav() {
  return (
    <div className="bg-onyx px-8 py-5 hidden md:flex items-center gap-10 sticky top-0 z-50">
      <Image src="/gy-primary.svg" alt="GY Suits" width={32} height={32} />
      <nav className="flex items-center gap-8 flex-1">
        {LINKS.map((link) => (
          <span
            key={link}
            className="font-jost font-light text-[10px] uppercase tracking-eyebrow text-bone/60 cursor-default transition-colors hover:text-bone"
          >
            {link}
          </span>
        ))}
      </nav>
      <div className="flex items-center gap-6">
        <button className="font-jost font-light text-[10px] uppercase tracking-eyebrow px-6 py-3 rounded-[2px] bg-bone text-onyx cursor-default hover:opacity-80 transition-opacity">
          Agendar
        </button>
        <span className="font-jost text-[10px] text-slate cursor-default">ES|EN</span>
        <WhatsAppIcon className="text-bone/50" />
      </div>
    </div>
  );
}

export function MobileBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-bone border-t hairline border-charcoal/30 px-4 py-3 flex gap-3">
      <button className="flex-1 font-jost font-light text-[10px] uppercase tracking-eyebrow text-onyx py-3.5 rounded-[2px] border hairline border-charcoal flex items-center justify-center gap-2 cursor-default">
        <WhatsAppIcon />
        WhatsApp
      </button>
      <button className="flex-1 font-jost font-light text-[10px] uppercase tracking-eyebrow text-bone py-3.5 rounded-[2px] bg-onyx cursor-default">
        Agenda tu cita
      </button>
    </div>
  );
}
