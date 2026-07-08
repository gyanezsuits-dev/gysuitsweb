# GY Suits — Brief de proyecto

Sitio de GY Suits (gysuits.com). Trajes y esmóquines para novios, cortejos y cortes de XV en Laredo, TX.
Lee este archivo antes de cualquier tarea. Estas reglas mandan sobre cualquier default.

## Stack
Next.js (App Router) · TypeScript · Tailwind · Framer Motion · next/font.
Deploy: Vercel, auto en cada push a `main`.

## Filosofía de diseño
Minimalismo de Tom Ford + facilidad de navegación de Apple.
- La fotografía es la página. El texto es el pie de foto.
- El whitespace es la señal de lujo. Márgenes amplios, una idea por pantalla.
- Navegación predecible: 4 puertas, todo a ≤2 clics.
- El CTA `Agendar` nunca desaparece de la pantalla.
- Nada de urgencia, nada de promo, nada de signos de exclamación.

## Paleta — SIN DORADO
NO usar dorado, ámbar, ni ningún metálico. En ningún lado.

| Token | Hex | Uso |
|---|---|---|
| `onyx` | `#141414` | fondos hero/editorial; texto sobre hueso; relleno de CTA sobre hueso |
| `bone` | `#F5F2EC` | secciones de lectura; texto sobre ónix; relleno de CTA sobre ónix |
| `cognac` | `#7A4E2E` | acento **exclusivo** de Vaquero. Ningún otro uso. |
| `charcoal` | `#3A3A38` | divisores, hairline de 1px, texto secundario sobre hueso |
| `slate` | `#5F5E59` | UI apagada, captions |

**CTA = sólido invertido.** Primario: botón ónix + texto hueso sobre fondo claro; botón hueso + texto ónix sobre fondo oscuro. Secundario: contorno hairline 0.5px. Nunca dorado.

## Tipografía
Cargar con `next/font/google`.
- **Italiana** → display (hero, títulos de sección). Solo tamaños grandes, tracking generoso.
- **Cormorant Garamond** (italic) → momentos editoriales, la "voz".
- **Archivo** → cuerpo, labels, nav, CTA.

Reglas: labels y eyebrows en Archivo MAYÚSCULAS con `letter-spacing` .18em–.26em.
**Nunca aplicar `font-bold` a Archivo Black** — distorsiona las letras. El peso se logra con tracking y tamaño.
`line-height`: 1.1 display / 1.6 cuerpo. Radio de esquina: 2px. Hairlines: 0.5–1px.

## Logo
- `/public/gy-primary.svg` → la marca (G gris, Y blanca). **Solo sobre fondos ónix**: nav, hero, footer.
- `/public/gy-on-bone.svg` → variante para secciones hueso (Y en ónix).
- `/app/favicon.svg` → favicon (Next.js lo detecta solo). También `apple-touch-icon-180.png`, `icon-512.png`.
Nunca usar el PNG viejo de Instagram (tiene fondo blanco sólido).

## Movimiento
Framer Motion. Fade + rise al hacer scroll, ~0.6s ease-out, escalonado.
Nada de bounce, nada de parallax. Lentitud cinematográfica = lujo.
Respetar `prefers-reduced-motion`.

## Navegación
Top nav: **Novios · Corte XV · Colección · La Casa** — luego `[Agendar]` · ES|EN · ícono WhatsApp.
- Desktop: `Agendar` fijo en el nav.
- Mobile: barra inferior fija — `WhatsApp` (izq, contorno) + `Agenda tu cita` (der, sólido). Siempre visible.

## Idioma
Español por default. Toggle EN. Rutas `/es` y `/en`, hreflang pareado, canonical ES.
**Los nombres nunca se traducen:** El Cortejo, La Corte XV, Clásico, Signature, Legado, Vaquero.

## Conversión — tres rieles
1. **WhatsApp** (principal). `NEXT_PUBLIC_WHATSAPP_NUMBER=19569626143`
   Construir el link desde la env var + `encodeURIComponent(mensaje)`. Nunca hardcodear el número por página.
   - Home/nav: `Hola, quiero agendar una cita en GY Suits.`
   - /novios: `Hola, me interesa El Cortejo para mi boda.`
   - /corte-xv: `Hola, me interesa La Corte XV para los chambelanes.`
   - /coleccion/vaquero: `Hola, me interesa el look Vaquero.`
2. **Agendar cita** → `/agendar`, embed de Cal.com (`NEXT_PUBLIC_CAL_LINK`).
3. **Aparta tu fecha** → depósito Stripe. Copy: *"Aparta tu fecha — $50, se aplica a tu total."*
   (Distinto del depósito reembolsable de renta. No confundir los dos.)

## Precios (confirmados)
- Comprar: desde **$297**
- Rentar: desde **$129**, más depósito reembolsable

## Voz de marca
Frases cortas. Punto. Aire.
Confianza, no urgencia. Nunca "¡aparta ya!", "cupos limitados", "última oportunidad".
No atacar a la competencia por nombre.
Cierre constante: **"Nosotros te dejamos listo. / Let's get you ready."**

## Sitemap
```
/                     Home (narrativa de scroll, 7 secciones)
/novios               El Cortejo — página de dinero
/corte-xv             La Corte XV
/coleccion            + /clasico /signature /legado /vaquero
/la-casa              GY · La Novia · N27 Studio · House of Cortez
/agendar              calendario + depósito
/garantia             la garantía y términos
/profesional          (secundaria, footer)
```

## Secuencia de build — no saltar pasos
1. **Design system + `/styleguide`** → esperar aprobación de Gerardo.
2. Home (7 secciones, media placeholder) → revisión.
3. Plantilla de programa → `/novios` → clonar a `/corte-xv` y `/coleccion/vaquero`.
4. `/coleccion`, `/la-casa`, `/garantia`.
5. Rieles de conversión: WhatsApp → Cal.com → Stripe.
6. Bilingüe + SEO/schema + hreflang.
7. Cambiar placeholders por media real.
8. Pase de performance + launch.

Después de cada paso: `git add . && git commit && git push` a `main`.

## Notas técnicas
- Si el proyecto usa **Tailwind v4**, los tokens van en `globals.css` con `@theme`, no en `tailwind.config.ts`.
- Imágenes con `next/image` (WebP, responsive). Video: MP4 + WebM, ≤2MB para loops, con poster frame.
- Perf importa (factor de lujo y de SEO): lazy-load bajo el fold, prefetch de `/agendar`.
- Secretos solo en variables de entorno de Vercel. Nunca en el código.
