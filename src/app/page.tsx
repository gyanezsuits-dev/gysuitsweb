"use client";

import Image from "next/image";
import { motion, useReducedMotion, FadeRise, staggerContainer, staggerItem } from "@/components/motion";
import { SiteNav, MobileBar } from "@/components/SiteNav";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";

function SectionLabel({ children }: { children: string }) {
  return (
    <FadeRise className="mb-8">
      <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate">{children}</p>
      <div className="mt-3 border-t hairline border-charcoal/30" />
    </FadeRise>
  );
}

const puertas = [
  { eyebrow: "Bodas", title: "Novios", desc: "El Cortejo — el novio y su comitiva completa." },
  { eyebrow: "XV Años", title: "Corte XV", desc: "La Corte XV — chambelanes listos para la corte." },
  { eyebrow: "Estilos", title: "Colección", desc: "Clásico · Signature · Legado · Vaquero." },
  { eyebrow: "Nosotros", title: "La Casa", desc: "GY · La Novia · N27 Studio · House of Cortez." },
];

const specs = [
  { label: "COORDINACIÓN", value: "Paleta completa para todo el cortejo" },
  { label: "SASTRERÍA", value: "Incluida en el look del novio" },
  { label: "PRUEBA", value: "Sin prisa, con cita" },
  { label: "PRESS", value: "Para toda la comitiva, antes del evento" },
  { label: "DÍA DEL EVENTO", value: "Kit de emergencia listo" },
  { label: "SEGUIMIENTO", value: "Actualizaciones por WhatsApp" },
  { label: "GARANTÍA", value: "Listo para tu fecha, o es gratis" },
];

const coleccion = [
  { name: "Clásico", note: "El punto de partida. Negro, ónix, líneas limpias." },
  { name: "Signature", note: "Detalles a medida para el novio." },
  { name: "Legado", note: "Para las familias que visten generación tras generación." },
  { name: "Vaquero", note: "Cognac y bota. La otra tradición de Laredo.", accent: true },
];

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <main className="min-h-screen bg-bone">
      <SiteNav />

      {/* 1 — Hero */}
      <section className="relative">
        <MediaPlaceholder label="Media placeholder — hero, novio y cortejo" className="h-[92vh] w-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
          <FadeRise delay={0.1}>
            <Image src="/gy-primary.svg" alt="GY Suits" width={56} height={56} className="mx-auto mb-8" />
            <p className="font-jost text-[10px] uppercase tracking-eyebrow text-bone/70 mb-5">
              Laredo, TX
            </p>
            <h1 className="font-jost font-light text-6xl md:text-8xl text-bone leading-display tracking-wide">
              GY Suits
            </h1>
            <p className="font-fraunces italic text-xl md:text-2xl text-bone/85 mt-6 leading-body">
              Nosotros te dejamos listo.
            </p>
          </FadeRise>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-8">

        {/* 2 — Filosofía */}
        <section className="py-28 border-b hairline border-charcoal/20">
          <FadeRise>
            <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate mb-6">
              Filosofía
            </p>
            <p className="font-fraunces italic text-4xl md:text-5xl text-onyx leading-display max-w-3xl">
              Menos decisiones. Más ceremonia.
            </p>
            <p className="font-questrial text-base text-charcoal leading-body mt-6 max-w-xl">
              Coordinamos cada look, hacemos la sastrería, y llegamos listos antes que tú.
              Tú solo apareces.
            </p>
          </FadeRise>
        </section>

        {/* 3 — Las 4 Puertas */}
        <section className="py-24 border-b hairline border-charcoal/20">
          <SectionLabel>Las 4 puertas</SectionLabel>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {puertas.map((p) => (
              <motion.div key={p.title} variants={staggerItem(reduce)}>
                <MediaPlaceholder label={`Media placeholder — ${p.title}`} className="h-64 w-full" dark />
                <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate mt-4">
                  {p.eyebrow}
                </p>
                <p className="font-jost font-light text-3xl text-onyx leading-display mt-1">
                  {p.title}
                </p>
                <p className="font-questrial text-sm text-charcoal leading-body mt-2">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 4 — Cómo funciona */}
        <section className="py-24 border-b hairline border-charcoal/20">
          <SectionLabel>Cómo funciona</SectionLabel>
          <FadeRise>
            <div>
              {specs.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-[160px_1fr] md:grid-cols-[200px_1fr] py-5 items-baseline ${
                    i > 0 ? "border-t border-charcoal/20" : ""
                  }`}
                >
                  <p className="font-jost text-[10px] text-slate" style={{ letterSpacing: "0.24em" }}>
                    {row.label}
                  </p>
                  <p className="font-questrial text-sm text-onyx leading-body">{row.value}</p>
                </div>
              ))}
            </div>
          </FadeRise>
        </section>

        {/* 5 — Colección */}
        <section className="py-24 border-b hairline border-charcoal/20">
          <SectionLabel>Colección</SectionLabel>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {coleccion.map((c) => (
              <motion.div key={c.name} variants={staggerItem(reduce)}>
                <MediaPlaceholder label={`Placeholder — ${c.name}`} className="h-72 w-full" dark />
                <p
                  className={`font-jost font-light text-xl leading-display mt-4 ${
                    c.accent ? "text-cognac" : "text-onyx"
                  }`}
                >
                  {c.name}
                </p>
                <p className="font-questrial text-xs text-slate leading-body mt-2">{c.note}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 6 — Garantía */}
        <section className="py-28 border-b hairline border-charcoal/20">
          <FadeRise>
            <p className="font-jost text-[10px] uppercase tracking-eyebrow text-slate mb-6">
              Garantía
            </p>
            <p className="font-fraunces italic text-4xl md:text-5xl text-onyx leading-display max-w-2xl">
              Listo para tu fecha, o es gratis.
            </p>
            <p className="font-questrial text-base text-charcoal leading-body mt-6 max-w-xl">
              Coordinamos con tiempo. Si algo no está listo el día del evento, no pagas.
            </p>
          </FadeRise>
        </section>

      </div>

      {/* 7 — CTA final */}
      <section className="bg-onyx py-28 px-8">
        <FadeRise className="max-w-5xl mx-auto text-center">
          <p className="font-fraunces italic text-3xl md:text-4xl text-bone leading-display">
            Nosotros te dejamos listo.
          </p>
          <p className="font-questrial text-sm text-bone/60 mt-2">Let&apos;s get you ready.</p>
          <div className="flex flex-wrap gap-4 items-center justify-center mt-10">
            <button className="font-jost font-light text-[10px] uppercase tracking-eyebrow px-8 py-3.5 rounded-[2px] bg-bone text-onyx cursor-default hover:opacity-80 transition-opacity">
              Agendar
            </button>
            <button className="font-jost font-light text-[10px] uppercase tracking-eyebrow px-8 py-3.5 rounded-[2px] text-bone border hairline border-bone/40 cursor-default hover:opacity-80 transition-opacity">
              Ver Colección
            </button>
          </div>
        </FadeRise>
      </section>

      <MobileBar />
      <div className="md:hidden h-20" />
    </main>
  );
}
