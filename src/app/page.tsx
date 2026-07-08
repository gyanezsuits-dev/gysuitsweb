import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-onyx flex flex-col items-center justify-center gap-8">
      <Image src="/gy-primary.svg" alt="GY Suits" width={64} height={64} priority />
      <p className="font-archivo text-[10px] uppercase tracking-eyebrow text-slate">
        En construcción
      </p>
      <Link
        href="/styleguide"
        className="font-archivo text-[10px] uppercase tracking-eyebrow text-bone border hairline border-bone/30 px-6 py-3 rounded-[2px] hover:opacity-70 transition-opacity"
      >
        Ver design system →
      </Link>
    </main>
  );
}
