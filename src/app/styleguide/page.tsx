"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Bodoni_Moda } from "next/font/google";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
  variable: "--bodoni",
});

/* ── Scroll-triggered fade + rise ────────────────────────── */
function FadeRise({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? {} : { opacity: 0, y: 24 }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/* ── Section label + hairline ────────────────────────────── */
function SectionLabel({ children }: { children: string }) {
  return (
    <FadeRise className="mb-8">
      <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate">
        {children}
      </p>
      <div className="mt-3 border-t hairline border-charcoal/30" />
    </FadeRise>
  );
}

/* ── Sub-label inside a section ─────────────────────────── */
function SubLabel({ children }: { children: string }) {
  return (
    <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate mb-5">
      {children}
    </p>
  );
}

/* ── Color palette ───────────────────────────────────────── */
const palette = [
  { name: "onyx",     hex: "#141414", bg: "bg-onyx",     fg: "text-bone", note: "Fondos hero · texto sobre hueso · CTA fill" },
  { name: "bone",     hex: "#F5F2EC", bg: "bg-bone",     fg: "text-onyx", note: "Lectura · texto sobre ónix · CTA fill", ring: true },
  { name: "cognac",   hex: "#7A4E2E", bg: "bg-cognac",   fg: "text-bone", note: "Acento Vaquero — exclusivo" },
  { name: "charcoal", hex: "#3A3A38", bg: "bg-charcoal", fg: "text-bone", note: "Divisores · texto secundario" },
  { name: "slate",    hex: "#5F5E59", bg: "bg-slate",    fg: "text-bone", note: "UI apagada · captions · eyebrows" },
];

/* ── Spec sheet ──────────────────────────────────────────── */
const specs = [
  { label: "COORDINACIÓN",    value: "Paleta completa para todo el cortejo" },
  { label: "SASTRERÍA",       value: "Incluida en el look del novio" },
  { label: "PRUEBA",          value: "Sin prisa, con cita" },
  { label: "PRESS",           value: "Para toda la comitiva, antes del evento" },
  { label: "DÍA DEL EVENTO",  value: "Kit de emergencia listo" },
  { label: "SEGUIMIENTO",     value: "Actualizaciones por WhatsApp" },
  { label: "GARANTÍA",        value: "Listo para tu fecha, o es gratis" },
];

/* ── WhatsApp icon ───────────────────────────────────────── */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.555 4.126 1.529 5.858L0 24l6.335-1.654C8.024 23.411 9.974 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.883 0-3.647-.49-5.17-1.348l-.371-.218-3.762.987.999-3.663-.24-.387C2.521 15.73 2 13.928 2 12 2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

/* ── CTA row specimen ────────────────────────────────────── */
function CTARow({ dark }: { dark?: boolean }) {
  const btn = "font-jost font-light text-[10px] uppercase tracking-eyebrow px-8 py-3.5 rounded-[2px] transition-opacity hover:opacity-75 cursor-default";
  return (
    <div className={`flex flex-wrap gap-4 items-center p-10 ${dark ? "bg-onyx" : "bg-bone border hairline border-charcoal/20"}`}>
      <button className={`${btn} ${dark ? "bg-bone text-onyx" : "bg-onyx text-bone"}`}>
        Agendar
      </button>
      <button className={`${btn} ${dark ? "text-bone border hairline border-bone/40" : "text-onyx border hairline border-charcoal/40"}`}>
        Ver Colección
      </button>
      <button className={`${btn} flex items-center gap-2 ${dark ? "text-bone border hairline border-bone/40" : "text-onyx border hairline border-charcoal/40"}`}>
        <WhatsAppIcon />
        WhatsApp
      </button>
      <p className="font-questrial text-[10px] text-slate ml-auto">
        {dark ? "Sobre ónix" : "Sobre hueso"}
      </p>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────── */
export default function StyleguidePage() {
  const reduce = useReducedMotion();

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 24 },
    visible: reduce ? {} : { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <main className="min-h-screen bg-bone">

      {/* ── Top bar ── */}
      <div className="bg-onyx px-8 py-5 flex items-center justify-between sticky top-0 z-50">
        <Image src="/gy-primary.svg" alt="GY Suits" width={40} height={40} priority />
        <p className="font-jost font-light text-[10px] uppercase tracking-eyebrow text-slate">
          Design System · v1
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-8 pb-40">

        {/* ── Hero ── */}
        <FadeRise delay={0.1}>
          <div className="py-24 border-b hairline border-charcoal/20">
            <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate mb-6">
              Identidad visual · Laredo, TX
            </p>
            <h1 className="font-jost font-light text-8xl text-onyx leading-display tracking-wide">
              GY Suits
            </h1>
            <p className="font-fraunces italic text-2xl text-charcoal mt-5 leading-body">
              Nosotros te dejamos listo.
            </p>
          </div>
        </FadeRise>

        {/* ── Logos ── */}
        <section className="py-20">
          <SectionLabel>Logos &amp; Marca</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FadeRise delay={0.05}>
              <div className="bg-onyx flex flex-col items-center justify-center py-16 rounded-[2px] gap-5">
                <Image src="/gy-primary.svg" alt="GY primary" width={72} height={72} />
                <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate">
                  gy-primary.svg — sobre ónix
                </p>
              </div>
            </FadeRise>
            <FadeRise delay={0.15}>
              <div className="bg-bone border hairline border-charcoal/20 flex flex-col items-center justify-center py-16 rounded-[2px] gap-5">
                <Image src="/gy-on-bone.svg" alt="GY on bone" width={72} height={72} />
                <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate">
                  gy-on-bone.svg — sobre hueso
                </p>
              </div>
            </FadeRise>
          </div>
        </section>

        {/* ── Palette ── */}
        <section className="py-20 border-t hairline border-charcoal/15">
          <SectionLabel>Paleta de color — sin dorado</SectionLabel>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-5 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            {palette.map((c) => (
              <motion.div key={c.name} variants={item}>
                <div className={`h-28 rounded-[2px] ${c.bg} ${c.ring ? "border hairline border-charcoal/30" : ""}`} />
                <div className="mt-3 space-y-0.5">
                  <p className="font-questrial text-sm text-onyx">{c.name}</p>
                  <p className="font-questrial text-xs text-slate">{c.hex}</p>
                  <p className="font-questrial text-[10px] text-slate leading-snug">{c.note}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ── Typography ── */}
        <section className="py-20 border-t hairline border-charcoal/15">
          <SectionLabel>Tipografía</SectionLabel>
          <div className="space-y-16">

            {/* Jost Display */}
            <FadeRise>
              <SubLabel>Jost 300 — Display</SubLabel>
              <p className="font-jost font-light text-8xl text-onyx leading-display tracking-wide">
                El Cortejo
              </p>
              <p className="font-jost font-light text-5xl text-onyx leading-display tracking-wide mt-3">
                La Corte XV
              </p>
              <p className="font-jost font-light text-2xl text-charcoal leading-display mt-3 tracking-wide">
                Clásico · Signature · Legado · Vaquero
              </p>
              <p className="font-questrial text-[10px] text-slate mt-4">
                Peso 300. Tamaños grandes. Tracking generoso. line-height 1.1.
              </p>
            </FadeRise>

            <div className="border-t hairline border-charcoal/15" />

            {/* Jost Nav / Labels */}
            <FadeRise>
              <SubLabel>Jost 400 — Nav · Labels · CTA</SubLabel>
              <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate">
                Novios · Corte XV · Colección · La Casa
              </p>
              <p className="font-jost text-[10px] uppercase tracking-eyebrow text-onyx mt-4">
                Agendar · Ver Colección · WhatsApp
              </p>
              <p className="font-questrial text-[10px] text-slate mt-4">
                Peso 400. Siempre uppercase. Tracking .22em. Nunca bold.
              </p>
            </FadeRise>

            <div className="border-t hairline border-charcoal/15" />

            {/* Editorial comparison */}
            <FadeRise>
              <SubLabel>Contraste editorial — elige</SubLabel>
              <div className={`grid grid-cols-2 ${bodoniModa.variable}`}>

                {/* Opción A — Fraunces */}
                <div className="pr-10 border-r hairline border-charcoal/25">
                  <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate mb-6">
                    Opción A — Fraunces
                  </p>
                  <p
                    className="italic text-6xl text-onyx leading-display"
                    style={{ fontFamily: "var(--fraunces)" }}
                  >
                    El Cortejo
                  </p>
                  <p
                    className="italic text-2xl text-charcoal leading-body mt-4"
                    style={{ fontFamily: "var(--fraunces)" }}
                  >
                    Nosotros te dejamos listo.
                  </p>
                </div>

                {/* Opción B — Bodoni Moda */}
                <div className="pl-10">
                  <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate mb-6">
                    Opción B — Bodoni Moda
                  </p>
                  <p
                    className="italic text-6xl text-onyx leading-display"
                    style={{ fontFamily: "var(--bodoni)" }}
                  >
                    El Cortejo
                  </p>
                  <p
                    className="italic text-2xl text-charcoal leading-body mt-4"
                    style={{ fontFamily: "var(--bodoni)" }}
                  >
                    Nosotros te dejamos listo.
                  </p>
                </div>

              </div>
            </FadeRise>

            <div className="border-t hairline border-charcoal/15" />

            {/* Questrial body */}
            <FadeRise>
              <SubLabel>Questrial — Cuerpo · Textos pequeños</SubLabel>
              <p className="font-questrial text-base text-onyx leading-body max-w-prose">
                En GY Suits entendemos que el día de tu boda, o el de los quince,
                todo tiene que estar perfecto. Llevamos años vistiendo novios,
                chambelanes y cortejos en Laredo y el Valle del Río Grande.
              </p>
              <p className="font-questrial text-sm text-slate leading-body mt-3">
                Texto secundario · captions · notas de apoyo.
              </p>
              <p className="font-questrial text-[10px] text-slate mt-4">
                Peso 400 único. Para todo el cuerpo de lectura.
              </p>
            </FadeRise>

          </div>
        </section>

        {/* ── CTAs ── */}
        <section className="py-20 border-t hairline border-charcoal/15">
          <SectionLabel>CTAs &amp; Botones</SectionLabel>
          <div className="space-y-4">
            <FadeRise><CTARow /></FadeRise>
            <FadeRise delay={0.1}><CTARow dark /></FadeRise>
            <FadeRise delay={0.2}>
              <p className="font-questrial text-[10px] text-slate mt-2 leading-body">
                Primario: sólido invertido según contexto.
                Secundario: contorno hairline 0.5px.
                Nunca dorado. Jost 300 uppercase tracking .22em, radius 2px.
              </p>
            </FadeRise>
          </div>
        </section>

        {/* ── Especificaciones ── */}
        <section className="py-20 border-t hairline border-charcoal/15">
          <SectionLabel>Especificaciones</SectionLabel>
          <FadeRise>
            <div>
              {specs.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-[200px_1fr] py-5 items-baseline ${
                    i > 0 ? "border-t border-charcoal/20" : ""
                  }`}
                >
                  <p
                    className="font-jost text-[10px] text-slate"
                    style={{ letterSpacing: "0.24em" }}
                  >
                    {row.label}
                  </p>
                  <p className="font-questrial text-sm text-onyx leading-body">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </FadeRise>
        </section>

        {/* ── UI Elements ── */}
        <section className="py-20 border-t hairline border-charcoal/15">
          <SectionLabel>Elementos UI</SectionLabel>
          <div className="space-y-14">

            {/* Hairlines */}
            <FadeRise>
              <SubLabel>Hairlines</SubLabel>
              <div className="space-y-5">
                <div>
                  <div className="border-t hairline border-charcoal" />
                  <p className="font-questrial text-[10px] text-slate mt-2">0.5px · divisores principales</p>
                </div>
                <div>
                  <div className="border-t border-charcoal" />
                  <p className="font-questrial text-[10px] text-slate mt-2">1px · hairline máximo permitido</p>
                </div>
              </div>
            </FadeRise>

            {/* Nav desktop */}
            <FadeRise delay={0.1}>
              <SubLabel>Nav desktop</SubLabel>
              <div className="bg-onyx px-6 py-4 flex items-center gap-8 rounded-[2px]">
                <Image src="/gy-primary.svg" alt="GY" width={28} height={28} />
                <nav className="flex items-center gap-6 flex-1">
                  {["Novios", "Corte XV", "Colección", "La Casa"].map((link) => (
                    <span
                      key={link}
                      className="font-jost font-light text-[10px] uppercase tracking-eyebrow text-bone/60 cursor-default transition-colors hover:text-bone"
                    >
                      {link}
                    </span>
                  ))}
                </nav>
                <div className="flex items-center gap-5">
                  <button className="font-jost font-light text-[10px] uppercase tracking-eyebrow px-5 py-2.5 rounded-[2px] bg-bone text-onyx hover:opacity-80 transition-opacity">
                    Agendar
                  </button>
                  <span className="font-jost text-[10px] text-slate">ES|EN</span>
                  <WhatsAppIcon className="text-bone/50" />
                </div>
              </div>
            </FadeRise>

            {/* Mobile bar */}
            <FadeRise delay={0.2}>
              <SubLabel>Barra inferior mobile</SubLabel>
              <div className="max-w-sm">
                <div className="bg-bone border-t hairline border-charcoal/30 px-4 py-3 flex gap-3 rounded-b-[2px]">
                  <button className="flex-1 font-jost font-light text-[10px] uppercase tracking-eyebrow text-onyx py-3.5 rounded-[2px] border hairline border-charcoal flex items-center justify-center gap-2">
                    <WhatsAppIcon />
                    WhatsApp
                  </button>
                  <button className="flex-1 font-jost font-light text-[10px] uppercase tracking-eyebrow text-bone py-3.5 rounded-[2px] bg-onyx">
                    Agenda tu cita
                  </button>
                </div>
              </div>
              <p className="font-questrial text-[10px] text-slate mt-3">
                Siempre visible. izq contorno · der sólido.
              </p>
            </FadeRise>

          </div>
        </section>

        {/* ── Movimiento ── */}
        <section className="py-20 border-t hairline border-charcoal/15">
          <SectionLabel>Movimiento</SectionLabel>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            {[
              { label: "Entrada",     body: "opacity 0 → 1 · y 24 → 0px" },
              { label: "Duración",    body: "0.6s ease-out · tempo cinematográfico" },
              { label: "Escalonado",  body: "120ms entre elementos · prefers-reduced-motion respetado" },
            ].map((card) => (
              <motion.div
                key={card.label}
                variants={item}
                className="border hairline border-charcoal/25 p-8 rounded-[2px]"
              >
                <p className="font-jost font-light text-2xl text-onyx leading-display">{card.label}</p>
                <p className="font-questrial text-xs text-slate mt-3 leading-body">{card.body}</p>
              </motion.div>
            ))}
          </motion.div>
          <FadeRise delay={0.4} className="mt-8">
            <p className="font-questrial text-[10px] text-slate leading-body">
              Framer Motion · whileInView · once: true · margin -60px.
              Sin bounce. Sin parallax. Nada de urgencia visual.
            </p>
          </FadeRise>
        </section>

      </div>
    </main>
  );
}
