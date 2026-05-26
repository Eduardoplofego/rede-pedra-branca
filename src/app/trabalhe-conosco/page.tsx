import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { CareerForm } from "@/components/career-form";

export const metadata: Metadata = {
  title: "Trabalhe conosco",
  description:
    "Faça parte da Rede Pedra Branca. Envie sua candidatura e nosso time de RH avalia perfis alinhados às nossas oportunidades.",
};

const BENEFICIOS = [
  {
    titulo: "Plano de crescimento",
    texto:
      "Quem entra na operação tem caminho claro para coordenação e gerência. Crescemos com quem cresce.",
  },
  {
    titulo: "Cultura próxima",
    texto:
      "Rede regional, decisões rápidas e portas abertas. Nada de hierarquias paralisantes.",
  },
  {
    titulo: "Treinamento contínuo",
    texto:
      "Equipes treinadas em segurança, atendimento e operação — porque excelência é hábito.",
  },
];

export default function TrabalheConoscoPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
              Trabalhe conosco
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-8 max-w-4xl text-[44px] leading-[1.05] tracking-tight md:text-[80px]">
              Gente boa,
              <br />
              <span className="text-muted-strong">trabalho de verdade</span>
              <span className="text-accent">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-strong">
              A Rede Pedra Branca cresce com as pessoas certas. Se você gosta de
              atender bem, trabalhar com cuidado e fazer parte de algo que
              importa para o Espírito Santo, queremos te conhecer.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Benefícios */}
      <section className="border-b border-border py-20 md:py-28">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
            {BENEFICIOS.map((b, i) => (
              <Reveal key={b.titulo} delay={i * 0.1}>
                <div className="flex h-full flex-col bg-background p-10">
                  <span className="font-display text-3xl text-accent">
                    0{i + 1}
                  </span>
                  <h3 className="font-display mt-6 text-2xl tracking-tight">
                    {b.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-strong">
                    {b.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Formulário */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
                Envie sua candidatura
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display mt-6 text-3xl leading-tight tracking-tight md:text-4xl">
                Conte um pouco sobre você.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-muted-strong">
                Todas as informações são tratadas com confidencialidade. Em
                caso de match com vagas abertas, entraremos em contato pelo
                e-mail informado.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={0.15}>
              <CareerForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
