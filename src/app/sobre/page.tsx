import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { CIDADES, UNIDADES, TRANSPORTADORA } from "@/lib/unidades";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "A história, os valores e a constância da Rede Pedra Branca — uma rede capixaba construída na estrada.",
};

const VALORES = [
  {
    n: "01",
    titulo: "Constância",
    texto:
      "Estar lá, todos os dias. A confiança se constrói na repetição do bom atendimento, não na promessa.",
  },
  {
    n: "02",
    titulo: "Cuidado",
    texto:
      "Combustível certificado, equipamentos aferidos e equipes treinadas. Pequenos detalhes que se somam.",
  },
  {
    n: "03",
    titulo: "Pertencimento",
    texto:
      "Somos do Espírito Santo. Empregamos no Espírito Santo. Crescemos com o estado que nos viu nascer.",
  },
];

export default function SobrePage() {
  return (
    <>
      {/* Intro */}
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
              Sobre a Rede
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-8 max-w-4xl text-[44px] leading-[1.05] tracking-tight md:text-[80px]">
              Uma rede capixaba,
              <br />
              <span className="text-muted-strong">
                construída quilômetro a quilômetro
              </span>
              <span className="text-accent">.</span>
            </h1>
          </Reveal>
        </Container>
      </section>

      {/* History narrative */}
      <section className="border-b border-border py-28 md:py-40">
        <Container className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
                Nossa história
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display mt-6 text-3xl leading-tight tracking-tight md:text-4xl">
                De um único posto à
                <br />
                referência regional.
              </h2>
            </Reveal>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-strong md:col-span-7 md:pl-12">
            <Reveal delay={0.15}>
              <p>
                A Rede Pedra Branca começou em <strong>Ibiraçu</strong> e
                expandiu sem pressa, ouvindo a estrada e respondendo ao que ela
                pedia. Hoje são {UNIDADES.length} unidades operando em{" "}
                {CIDADES.length} cidades capixabas — cada uma com a marca da
                presença local.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p>
                Acompanhamos as transformações do mercado:{" "}
                <strong>três bandeiras em três décadas</strong>. Começamos sob
                a Esso, migramos para a Ipiranga em meados dos anos 2000 com
                a saída da multinacional do Brasil, e em 2020 firmamos parceria
                também com a BR Distribuidora. Mudamos de bandeira, mas a
                estrada — e quem nos conhece — segue a mesma.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <p>
                A operação inclui ainda a{" "}
                <strong>{TRANSPORTADORA.nome}</strong>, que cuida da logística
                própria da rede e garante autonomia no abastecimento das
                unidades — um diferencial em confiabilidade.
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <p>
                A história continua sendo escrita em cada parada feita por
                quem cruza o ES. E é essa relação — silenciosa, constante e
                cuidadosa — que define quem somos.
              </p>
            </Reveal>
            <Reveal delay={0.55}>
              <div className="mt-12 border-t border-border pt-8">
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-muted">
                  Hoje
                </p>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-10 gap-y-3 font-display text-3xl leading-none tracking-tight">
                  <span>
                    <span className="text-accent">06</span>{" "}
                    <span className="text-base font-medium text-muted-strong">
                      unidades BR Distribuidora
                    </span>
                  </span>
                  <span aria-hidden className="text-base text-muted">
                    ·
                  </span>
                  <span>
                    <span className="text-accent">03</span>{" "}
                    <span className="text-base font-medium text-muted-strong">
                      unidades Ipiranga
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Image break */}
      <section className="relative h-[420px] overflow-hidden border-b border-border md:h-[560px]">
        <Image
          src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=2400&q=80"
          alt="Estrada do Espírito Santo"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Valores */}
      <section className="border-b border-border py-28 md:py-40">
        <Container>
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
              O que nos move
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 max-w-3xl text-3xl leading-tight tracking-tight md:text-5xl">
              Três princípios que orientam cada bomba ligada.
            </h2>
          </Reveal>

          <div className="mt-20 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
            {VALORES.map((v, i) => (
              <Reveal key={v.n} delay={i * 0.1}>
                <div className="flex h-full flex-col bg-background p-10">
                  <span className="font-display text-5xl text-accent">
                    {v.n}
                  </span>
                  <h3 className="font-display mt-10 text-2xl tracking-tight">
                    {v.titulo}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-strong">
                    {v.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-28 md:py-40">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
              <h2 className="font-display max-w-xl text-3xl leading-tight tracking-tight md:text-5xl">
                Quer conhecer uma unidade?
              </h2>
              <Link
                href="/unidades"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:bg-accent"
              >
                Ver o mapa
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
