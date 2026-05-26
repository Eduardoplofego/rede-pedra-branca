"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "./container";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/unidades", label: "Unidades" },
  { href: "/trabalhe-conosco", label: "Trabalhe Conosco" },
  { href: "/contato", label: "Contato" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-[1000] w-full bg-accent transition-shadow duration-300",
        scrolled && "shadow-[0_1px_0_0_rgb(0_0_0/0.08)]",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between">
        <Link
          href="/"
          className="transition-opacity hover:opacity-80"
          aria-label="Página inicial — Rede Pedra Branca"
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium tracking-wide text-background/85 transition-colors hover:text-background"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://www.posto360.app/auth/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-background px-5 py-2 text-[12px] font-medium tracking-wider uppercase text-background transition-all hover:bg-background hover:text-foreground"
          >
            Posto360
          </a>
          <Link
            href="/contato"
            className="inline-flex rounded-full border border-background px-5 py-2 text-[12px] font-medium tracking-wider uppercase text-background transition-all hover:bg-background hover:text-foreground"
          >
            Fale conosco
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface md:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-4 w-4" />
        </button>
      </Container>

      {open ? (
        <div className="fixed inset-0 z-[1000] flex flex-col bg-accent md:hidden">
          <Container className="flex h-[72px] items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-surface"
              aria-label="Fechar menu"
            >
              <X className="h-4 w-4" />
            </button>
          </Container>
          <nav className="flex flex-1 flex-col items-start gap-2 px-6 pt-12">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl font-medium tracking-tight text-background"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="px-6 pb-6">
            <a
              href="https://www.posto360.app/auth/login"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex rounded-full border border-background px-6 py-3 text-sm font-medium tracking-wider uppercase text-background"
            >
              Posto360
            </a>
          </div>
          <div className="border-t border-background/20 px-6 py-6 text-sm text-background/75">
            Rede Pedra Branca · Espírito Santo
          </div>
        </div>
      ) : null}
    </header>
  );
}
