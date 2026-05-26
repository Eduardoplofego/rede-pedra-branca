import Link from "next/link";
import { Container } from "./container";
import { Logo } from "./logo";
import { CIDADES, UNIDADES } from "@/lib/unidades";

export function SiteFooter() {
  const ano = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <Container className="grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-5 bg-accent p-8 md:p-10">
          <Logo className="-ml-3" />
          <p className="mt-6 max-w-sm font-slogan text-3xl leading-[1.05] tracking-tight text-background md:text-4xl">
            Quem conhece confia!
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/85">
            {UNIDADES.length} unidades em {CIDADES.length} cidades. Combustível,
            confiança e atendimento que se vê na estrada.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
            Navegar
          </h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            <li>
              <Link
                href="/sobre"
                className="text-foreground/85 transition-colors hover:text-accent"
              >
                Sobre
              </Link>
            </li>
            <li>
              <Link
                href="/unidades"
                className="text-foreground/85 transition-colors hover:text-accent"
              >
                Unidades
              </Link>
            </li>
            <li>
              <Link
                href="/trabalhe-conosco"
                className="text-foreground/85 transition-colors hover:text-accent"
              >
                Trabalhe Conosco
              </Link>
            </li>
            <li>
              <Link
                href="/contato"
                className="text-foreground/85 transition-colors hover:text-accent"
              >
                Contato
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
            Onde estamos
          </h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {CIDADES.map((cidade) => {
              const count = UNIDADES.filter((u) => u.cidade === cidade).length;
              return (
                <li
                  key={cidade}
                  className="flex items-baseline justify-between gap-4 text-foreground/85"
                >
                  <span>{cidade}</span>
                  <span className="text-xs text-muted">
                    {count} {count === 1 ? "unidade" : "unidades"}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col gap-3 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {ano} Rede Pedra Branca. Todos os direitos reservados.</p>
          <p className="font-mono tracking-wide">Espírito Santo · Brasil</p>
        </Container>
      </div>
    </footer>
  );
}
