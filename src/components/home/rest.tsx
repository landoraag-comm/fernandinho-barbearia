"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { addressLine, site, whatsappLink } from "@/config/site";
import { gallery } from "@/config/gallery";
import { InstagramIcon, Logo, Monogram, Mustache, WhatsAppIcon } from "../brand";
import { CharReveal, Diamond, MaskReveal, ParallaxImage } from "../fx";
import { LuxLink } from "../lux-link";
import { Eyebrow, Reveal } from "../ui";

/* ───────────────────────── O espaço ───────────────────────── */

function Tile({ i, className }: { i: number; className?: string }) {
  const g = gallery[i];
  return (
    <figure className={`group relative overflow-hidden rounded-3xl bg-graphite ${className ?? ""}`} data-cursor="Ver">
      <MaskReveal className="h-full w-full" delay={i * 0.15}>
        {g?.src ? (
          <ParallaxImage
            src={g.src}
            alt={g.alt}
            className="h-full w-full opacity-90 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-graphite">
            <Monogram className="h-20 w-20 opacity-30" />
          </div>
        )}
      </MaskReveal>
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/85 to-transparent p-5">
        <span className="label text-bone/85">{g?.alt}</span>
        <span className="font-display text-sm text-gold-soft">0{i + 1}</span>
      </figcaption>
    </figure>
  );
}

export function Space() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="espaco" className="relative py-16 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal>
              <Eyebrow>O espaço</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display text-[2.4rem] leading-[1.02] sm:text-6xl lg:text-7xl">
              <CharReveal text="Desde 2012," inView />
              <br />
              <span className="italic text-gold-soft">
                <CharReveal text="no mesmo endereço." inView delay={0.3} />
              </span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md leading-relaxed text-bone/60">
              Fachada preta, letreiro de vidro e atendimento com hora marcada, das 9h30 às 19h. Chegou, sentou, foi atendido
              — sem fila e sem espera: {addressLine(true)}.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-16 grid h-[34rem] grid-cols-2 gap-3 sm:h-[40rem] sm:grid-cols-3 sm:grid-rows-2">
          <motion.div className="col-span-2 row-span-1 sm:col-span-2 sm:row-span-2">
            <Tile i={0} className="h-full" />
          </motion.div>
          <Tile i={1} />
          <motion.div>
            <Tile i={2} className="h-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Como funciona ───────────────────────── */

const steps = [
  { n: "01", title: "Escolha o barbeiro", text: "Veja a equipe e quem tem horário livre." },
  { n: "02", title: "Escolha o serviço", text: "Preço e duração antes de confirmar." },
  { n: "03", title: "Reserve", text: "Só nome e celular. Com conta, a confirmação é imediata." },
];

export function HowItWorks() {
  return (
    <section className="border-y border-line">
      <div className="mx-auto grid max-w-6xl px-6 md:grid-cols-3 md:divide-x md:divide-line">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1} className="border-b border-line py-12 last:border-b-0 md:border-b-0 md:px-10 md:first:pl-0 md:last:pr-0">
            <span className="font-display text-xl text-gold">{s.n}</span>
            <h3 className="mt-4 font-display text-3xl">{s.title}</h3>
            <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-bone/55">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Contato ───────────────────────── */

export function Contact() {
  return (
    <section id="contato" className="relative py-16 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="gold-border flex flex-col rounded-3xl p-8 sm:p-10">
            <Eyebrow>Onde estamos</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-tight sm:text-5xl">
              Vem pra <span className="italic text-gold-soft">cadeira</span>
            </h2>

            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="font-medium">{site.address.street}</p>
                  <p className="text-sm text-mute">{[site.address.district, site.address.city].filter(Boolean).join(" · ")}</p>
                  <a
                    href={site.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-gold-soft hover:text-gold"
                  >
                    Abrir no mapa <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={`tel:+${site.whatsapp}`} className="font-medium hover:text-gold-soft">
                  {site.phone}
                </a>
              </div>
              <div className="flex gap-4">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <dl className="grid flex-1 grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
                  {site.hours.map((h) => (
                    <div key={h.days} className="contents">
                      <dt className="text-bone/60">{h.days}</dt>
                      <dd className="text-bone">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-13 items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-ink transition hover:brightness-110"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
              {site.instagram.url ? (
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-13 items-center justify-center gap-2 rounded-full border border-bone/15 transition hover:border-gold/60"
                >
                  <InstagramIcon className="h-5 w-5" /> {site.instagram.handle}
                </a>
              ) : (
                <Link
                  href="/agendar"
                  className="flex h-13 items-center justify-center gap-2 rounded-full border border-bone/15 transition hover:border-gold/60"
                >
                  Agendar pelo site
                </Link>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative min-h-[24rem] overflow-hidden rounded-3xl border border-line">
            {process.env.NEXT_PUBLIC_STATIC_MAP === "1" ? (
              <MapCard />
            ) : (
              <iframe
                title="Mapa da Barbearia do Fernandinho"
                src={site.address.mapsEmbed}
                className="absolute inset-0 h-full w-full grayscale-[0.6] sepia-[0.35] contrast-[0.95]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(43,30,21,0.35)]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA final + rodapé ───────────────────────── */

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-48">
      {gallery[0]?.src && (
        <ParallaxImage src={gallery[0].src} alt="" amount={20} className="absolute inset-0 opacity-[0.14] grayscale sepia-[0.7]" />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgb(122_92_60/0.30)_90%)]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <p className="label flex items-center justify-center gap-4 text-gold">
            <Diamond className="h-1.5 w-1.5" /> Reserve sua cadeira <Diamond className="h-1.5 w-1.5" />
          </p>
        </Reveal>
        <h2 className="mt-8 font-display text-[clamp(2.3rem,8vw,6.8rem)] leading-[0.95]">
          <CharReveal text="Seu próximo corte" inView />
          <br />
          <span className="italic text-gold-soft">
            <CharReveal text="já tem cadeira." inView delay={0.35} />
          </span>
        </h2>
        <Reveal delay={0.4} className="mt-14 flex justify-center">
          <LuxLink href="/agendar" cursor="Agendar">
            Agendar horário
          </LuxLink>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-smoke/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-20 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo variant="light" full className="h-auto w-60" />
          <p className="mt-6 max-w-xs text-sm font-light leading-relaxed text-mute">
            {site.tagline} desde {site.since}. {addressLine(true)}.
          </p>
        </div>
        <nav className="flex flex-col gap-3 text-sm font-light">
          <span className="label mb-2 text-gold">Navegação</span>
          {[
            ["/#servicos", "Serviços"],
            ["/#barbeiros", "Barbeiros"],
            ["/#espaco", "O espaço"],
            ["/agendar", "Agendar"],
          ].map(([h, l]) => (
            <Link key={h} href={h} className="group w-fit text-bone/70 transition hover:text-bone">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                {l}
              </span>
            </Link>
          ))}
        </nav>
        <nav className="flex flex-col gap-3 text-sm font-light">
          <span className="label mb-2 text-gold">Acesso</span>
          {[
            ["/entrar", "Minha conta"],
            ["/conta", "Meus horários"],
            ["/painel", "Área da equipe"],
            ...(site.instagram.url ? [[site.instagram.url, "Instagram"]] : []),
          ].map(([h, l]) => (
            <Link key={l} href={h} className="group w-fit text-bone/70 transition hover:text-bone">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                {l}
              </span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-6 py-5 text-xs text-mute">
          <span>© {new Date().getFullYear()} Barbearia do Fernandinho · Corte &amp; Barba</span>
          <a href="https://www.instagram.com/landora.ag/" target="_blank" rel="noopener noreferrer" className="transition hover:text-bone">
            Desenvolvido por <b className="font-bold text-bone">Landora</b>®
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Mapa ilustrado (usado onde o mapa do Google não pode ser embutido): ruas, o ponto da barbearia e o link para o Maps. */
function MapCard() {
  return (
    <a
      href={site.address.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group absolute inset-0 block bg-[#e9dcc6]"
      aria-label="Abrir a localização da barbearia no Google Maps"
    >
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="600" height="400" fill="#e9dcc6" />
        <g fill="#dfcfb3">
          <rect x="30" y="30" width="150" height="110" rx="6" />
          <rect x="220" y="30" width="170" height="110" rx="6" />
          <rect x="430" y="30" width="150" height="110" rx="6" />
          <rect x="30" y="180" width="150" height="190" rx="6" />
          <rect x="430" y="180" width="150" height="90" rx="6" />
          <rect x="430" y="300" width="150" height="80" rx="6" />
        </g>
        <rect x="220" y="180" width="170" height="190" rx="6" fill="#d7c4a3" />
        <g stroke="#f7f1e6" strokeWidth="22" strokeLinecap="round">
          <path d="M0 160 H600" />
          <path d="M200 0 V400" />
          <path d="M410 0 V400" />
          <path d="M410 285 H600" strokeWidth="12" />
        </g>
        <path d="M-20 390 C120 330 260 360 620 250" stroke="#c9d7c0" strokeWidth="26" fill="none" opacity="0.7" />
        <g fill="#8a6a45" fontFamily="DM Sans, sans-serif" fontSize="11" letterSpacing="2">
          <text x="236" y="154">RUA</text>
          <text x="212" y="320" transform="rotate(-90 212 320)">AVENIDA</text>
        </g>
      </svg>
      <div className="absolute left-1/2 top-[58%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1c140f] shadow-[0_12px_28px_-10px_rgba(43,30,21,0.7)] ring-4 ring-[#f7f1e6]">
          <Mustache className="h-9 w-auto" color="#f4ecdd" />
        </span>
        <span className="-mt-1 h-4 w-0.5 bg-[#1c140f]" />
        <span className="h-2 w-5 rounded-full bg-[#1c140f]/30" />
      </div>
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-[#f7f1e6]/95 p-4 text-[#2b1e15] shadow-[0_10px_30px_-14px_rgba(43,30,21,0.5)]">
        <div className="min-w-0">
          <p className="font-display text-xl uppercase leading-none">Barbearia do Fernandinho</p>
          <p className="mt-1 truncate text-sm text-[#7d6c59]">{addressLine(true)}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#2b1e15] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#f4ecdd] transition group-hover:bg-[#5a4230]">
          Abrir no Maps
        </span>
      </div>
    </a>
  );
}
