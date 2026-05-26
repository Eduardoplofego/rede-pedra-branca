import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { Stat } from "@/components/stat";
import { CIDADES, UNIDADES } from "@/lib/unidades";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grain bg-accent">
          <Container className="relative pt-20 pb-28 md:pt-32 md:pb-40">
            <Reveal>
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-background/80">
                Espírito Santo — desde 1988
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-slogan mt-8 text-[56px] leading-[1.02] tracking-tight text-background md:text-[120px]">
                Quem conhece confia!
              </h1>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-14 grid gap-10 md:grid-cols-12 md:items-end">
                <p className="text-balance max-w-xl text-lg leading-relaxed text-background/85 md:col-span-7">
                  Uma rede de {UNIDADES.length} postos espalhados por {CIDADES.length} cidades
                  capixabas. Combustível certificado, atendimento atencioso e a constância
                  de quem está na estrada todos os dias.
                </p>

                <div className="flex flex-wrap items-center gap-4 md:col-span-5 md:justify-end">
                  <Link
                    href="/unidades"
                    className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:bg-foreground/85"
                  >
                    Ver as unidades
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/sobre"
                    className="text-sm font-medium tracking-wide text-background underline-offset-4 transition hover:underline"
                  >
                    Conhecer a história →
                  </Link>
                </div>
              </div>
            </Reveal>
          </Container>
        </div>

        {/* City ticker */}
        <div className="border-y border-border bg-surface/40 py-6 overflow-hidden">
          <div className="flex w-max animate-marquee gap-16 px-10 whitespace-nowrap">
            {[...CIDADES, ...CIDADES, ...CIDADES].map((cidade, i) => (
              <span
                key={`${cidade}-${i}`}
                className="font-display text-3xl font-medium tracking-tight text-muted-strong md:text-4xl"
              >
                {cidade}
                <span className="ml-16 text-accent">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto / Stats */}
      <section className="border-b border-border py-28 md:py-40">
        <Container>
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
                  Nossa essência
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display mt-6 text-4xl leading-[1.1] tracking-tight md:text-5xl">
                  Combustível, sim.
                  <br />
                  Mas também{" "}
                  <span className="italic text-accent">presença</span>.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-8 text-lg leading-relaxed text-muted-strong">
                  A Rede Pedra Branca nasceu no interior capixaba e cresceu
                  junto com as estradas que ajudou a percorrer. Cada unidade
                  é um ponto de confiança: nas bombas, no atendimento, no
                  cuidado com quem passa.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-y-14 md:col-span-7 md:grid-cols-3 md:pl-12">
              <Reveal delay={0.15}>
                <Stat to={UNIDADES.length} label="Unidades" />
              </Reveal>
              <Reveal delay={0.25}>
                <Stat to={CIDADES.length} label="Cidades" />
              </Reveal>
              <Reveal delay={0.35}>
                <Stat to={38} suffix="+" label="Anos de estrada" />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Cities grid */}
      <section className="border-b border-border bg-stone-warm/40 py-28 md:py-40">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-xl">
              <Reveal>
                <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
                  Onde estamos
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display mt-6 text-4xl leading-[1.1] tracking-tight md:text-5xl">
                  Cinco cidades.
                  <br />
                  Um único compromisso.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <Link
                href="/unidades"
                className="hidden items-center gap-2 text-sm font-medium md:inline-flex"
              >
                Mapa completo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-5">
            {CIDADES.map((cidade, i) => {
              const count = UNIDADES.filter((u) => u.cidade === cidade).length;
              return (
                <Reveal key={cidade} delay={i * 0.08}>
                  <Link
                    href={`/unidades?cidade=${encodeURIComponent(cidade)}`}
                    className="group flex h-full flex-col justify-between bg-background p-8 transition-colors hover:bg-surface"
                  >
                    <div>
                      <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-muted">
                        {String(i + 1).padStart(2, "0")} / 05
                      </span>
                      <h3 className="font-display mt-6 text-3xl leading-tight tracking-tight">
                        {cidade}
                      </h3>
                    </div>
                    <div className="mt-12 flex items-center justify-between text-sm text-muted-strong">
                      <span>
                        {count} {count === 1 ? "unidade" : "unidades"}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Image / sensory block */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="relative h-[480px] w-full md:h-[640px]">
          <Image
            src="https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=2400&q=80"
            alt="Estrada capixaba ao entardecer"
            fill
            priority={false}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/30 to-transparent" />
          <Container className="relative flex h-full items-end pb-16 md:pb-24">
            <Reveal>
              <p className="max-w-3xl font-display text-3xl leading-[1.15] tracking-tight text-background md:text-5xl">
                &ldquo;Em cada parada, a sensação de chegar em um lugar que
                conhece seu nome.&rdquo;
              </p>
            </Reveal>
          </Container>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 md:py-40">
        <Container>
          <div className="grid items-end gap-12 md:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
                Vamos conversar?
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="md:pl-12">
                <p className="text-lg leading-relaxed text-muted-strong">
                  Seja para uma parceria, uma vaga ou simplesmente uma sugestão
                  vinda da estrada, a porta está aberta.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contato"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:bg-accent"
                  >
                    <MapPin className="h-4 w-4" />
                    Falar com a rede
                  </Link>
                  <Link
                    href="/trabalhe-conosco"
                    className="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 text-sm font-medium transition-all hover:bg-foreground hover:text-background"
                  >
                    Quero trabalhar aqui
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
