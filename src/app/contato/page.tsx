import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { CIDADES } from "@/lib/unidades";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Rede Pedra Branca. Atendimento por e-mail, WhatsApp e formulário institucional.",
};

// Placeholders — substituir pelos contatos oficiais
const WHATSAPP = "5527999999999";
const EMAIL = "contato@redepedrabranca.com.br";

export default function ContatoPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
              Contato
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-8 max-w-4xl text-[44px] leading-[1.05] tracking-tight md:text-[80px]">
              A porta está
              <br />
              <span className="text-muted-strong">sempre aberta</span>
              <span className="text-accent">.</span>
            </h1>
          </Reveal>
        </Container>
      </section>

      {/* Canais */}
      <section className="border-b border-border py-20 md:py-28">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
            <ChannelCard
              icon={<MessageCircle className="h-5 w-5" />}
              label="WhatsApp"
              value="(27) 99999-9999"
              hint="Resposta em horário comercial"
              href={`https://wa.me/${WHATSAPP}`}
            />
            <ChannelCard
              icon={<Mail className="h-5 w-5" />}
              label="E-mail"
              value={EMAIL}
              hint="Atendimento em até 2 dias úteis"
              href={`mailto:${EMAIL}`}
            />
            <ChannelCard
              icon={<MapPin className="h-5 w-5" />}
              label="Onde estamos"
              value={`${CIDADES.length} cidades do Espírito Santo`}
              hint="Ibiraçu · Fundão · Aracruz · Serra · Vitória"
              href="/unidades"
            />
          </div>
        </Container>
      </section>

      {/* Formulário */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-muted">
                Formulário institucional
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display mt-6 text-3xl leading-tight tracking-tight md:text-4xl">
                Conte o que precisa.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-muted-strong">
                Dúvidas, parcerias, ouvidoria ou imprensa. Sua mensagem chega
                direto à equipe responsável.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={0.15}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function ChannelCard({
  icon,
  label,
  value,
  hint,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-5 bg-background p-8 transition-colors hover:bg-surface"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
        {icon}
      </span>
      <div>
        <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-muted">
          {label}
        </p>
        <p className="font-display mt-3 text-2xl leading-tight tracking-tight">
          {value}
        </p>
        <p className="mt-2 text-sm text-muted-strong">{hint}</p>
      </div>
    </Link>
  );
}
