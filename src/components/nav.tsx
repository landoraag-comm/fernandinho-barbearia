"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CalendarDays, Menu, UserRound, X } from "lucide-react";
import { clsx } from "clsx";
import { Logo } from "./brand";
import { useApp } from "./providers";

const links = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#barbeiros", label: "Barbeiros" },
  { href: "/#espaco", label: "O espaço" },
  { href: "/#contato", label: "Contato" },
];

/** Menu escuro com o logo creme, como o letreiro da fachada. */
export function Nav() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const { profile } = useApp();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    const c = y > 40;
    if (c !== compact) setCompact(c);
  });

  const accountHref = profile ? (profile.role === "client" ? "/conta" : "/painel") : "/entrar";
  const active = (href: string) => pathname === href;

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="safe-top fixed inset-x-0 top-0 z-50 flex justify-center px-4 [padding-left:max(1rem,env(safe-area-inset-left))] [padding-right:max(1rem,env(safe-area-inset-right))]"
      >
        <nav
          className={clsx(
            "on-dark facade-split relative flex w-full max-w-6xl items-center justify-between overflow-hidden rounded-full border border-bone/10 pr-2 transition-[padding,box-shadow] duration-300",
            compact ? "py-1 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.95)]" : "py-1.5",
          )}
        >
          <Link href="/" aria-label="Barbearia do Fernandinho — início" className="facade-logo shrink-0 py-1">
            <Logo variant="light" className="block h-auto w-full" />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={clsx(
                    "rounded-full px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition hover:bg-bone/5 hover:text-bone",
                    active(l.href) ? "text-bone" : "text-bone/65",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <Link
              href={accountHref}
              aria-label={profile ? "Minha conta" : "Entrar"}
              className="hidden h-10 items-center gap-2 rounded-full px-3 text-sm text-bone/70 transition hover:bg-bone/5 hover:text-bone sm:flex"
            >
              <UserRound className="h-4 w-4" />
              <span className="max-w-24 truncate">{profile ? profile.name.split(" ")[0] : "Entrar"}</span>
            </Link>
            {pathname !== "/agendar" && pathname !== "/agendar/" && (
              <Link
                href="/agendar"
                className="flex h-10 items-center gap-2 rounded-full bg-bone px-3.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-gold min-[420px]:px-5"
              >
                <CalendarDays className="h-4 w-4" />
                <span className="hidden min-[420px]:inline">Agendar</span>
              </Link>
            )}
            <button
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-bone hover:bg-bone/5 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="on-dark fixed inset-0 z-[70] bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="safe-top flex items-center justify-between px-4">
              <div className="facade-split flex w-full items-center justify-between rounded-full border border-bone/10 py-2.5 pr-2">
                <span className="facade-logo py-1">
                  <Logo variant="light" className="block h-auto w-full" />
                </span>
                <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-line">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <ul className="mt-12 space-y-1 px-6">
              {[...links, { href: accountHref, label: profile ? "Minha conta" : "Entrar" }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line py-4 font-display text-4xl">
                    <span className="font-sans text-xs text-gold">0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="absolute inset-x-6 bottom-8">
              <Link href="/agendar" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center gap-2 rounded-full bg-bone font-semibold text-ink">
                <CalendarDays className="h-5 w-5" /> Agendar
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
