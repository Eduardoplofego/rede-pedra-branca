import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { UnidadesExplorer } from "@/components/unidades-explorer";
import { CIDADES, UNIDADES } from "@/lib/unidades";

export const metadata: Metadata = {
  title: "Unidades",
  description:
    "Encontre a unidade Pedra Branca mais próxima de você no Espírito Santo. 9 postos em Ibiraçu, Fundão, Aracruz, Serra e Vitória.",
};

export default function UnidadesPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
              Nossas unidades
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-8 max-w-4xl text-[44px] leading-[1.05] tracking-tight md:text-[80px]">
              {UNIDADES.length} pontos.
              <br />
              <span className="text-muted-strong">
                {CIDADES.length} cidades.
              </span>
              <span className="text-accent">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-strong">
              Selecione uma cidade ou navegue pelo mapa. Cada unidade é
              independente, mas todas seguem o mesmo padrão de operação e
              cuidado.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Explorer */}
      <section className="py-20 md:py-28">
        <Container>
          <Suspense
            fallback={
              <div className="h-[520px] w-full animate-pulse rounded-sm bg-stone-warm/60" />
            }
          >
            <UnidadesExplorer />
          </Suspense>
        </Container>
      </section>

      {/* Listagem completa de CNPJs */}
      <section className="border-t border-border bg-stone-warm/30 py-24">
        <Container>
          <Reveal>
            <h2 className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
              Razão social e CNPJ de cada unidade
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
            {UNIDADES.map((u) => (
              <div
                key={u.slug}
                className="flex flex-col gap-1 bg-background p-6"
              >
                <p className="font-display text-lg tracking-tight">{u.nome}</p>
                <p className="text-sm text-muted-strong">{u.razaoSocial}</p>
                <p className="mt-1 text-[10px] font-medium tracking-[0.22em] uppercase text-muted">
                  {u.bandeira}
                </p>
                <p className="mt-2 font-mono text-xs tracking-wide text-muted">
                  {u.cnpj} · {u.cidade}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
