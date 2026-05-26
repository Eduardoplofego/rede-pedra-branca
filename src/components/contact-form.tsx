"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const ASSUNTOS = [
  "Dúvida geral",
  "Parceria comercial",
  "Sugestão ou elogio",
  "Reclamação / Ouvidoria",
  "Imprensa",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // TODO: ligar a um backend (Resend, Formspree, rota /api/contato, etc).
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <div className="rounded-sm border border-border bg-surface p-10">
        <CheckCircle2 className="h-8 w-8 text-accent" />
        <h3 className="font-display mt-6 text-3xl tracking-tight">
          Mensagem recebida.
        </h3>
        <p className="mt-3 max-w-md text-muted-strong">
          Obrigado pelo contato. Nosso time responde em até dois dias úteis.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 rounded-sm border border-border bg-surface p-8 md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Nome" name="nome" required />
        <Field label="E-mail" name="email" type="email" required />
      </div>

      <div className="grid gap-2">
        <label
          htmlFor="assunto"
          className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted"
        >
          Assunto <span className="text-accent">*</span>
        </label>
        <select
          id="assunto"
          name="assunto"
          required
          defaultValue=""
          className="appearance-none rounded-sm border border-border bg-background px-4 py-3 text-[15px] text-foreground transition-colors focus:border-foreground focus:outline-none"
        >
          <option value="" disabled>
            Selecione…
          </option>
          {ASSUNTOS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-2">
        <label
          htmlFor="mensagem"
          className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted"
        >
          Mensagem <span className="text-accent">*</span>
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          required
          rows={6}
          className="resize-none rounded-sm border border-border bg-background px-4 py-3 text-[15px] text-foreground transition-colors focus:border-foreground focus:outline-none"
          placeholder="Como podemos ajudar?"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-all hover:bg-accent disabled:opacity-50"
      >
        {submitting ? "Enviando…" : "Enviar mensagem"}
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <label
        htmlFor={name}
        className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted"
      >
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="rounded-sm border border-border bg-background px-4 py-3 text-[15px] text-foreground transition-colors focus:border-foreground focus:outline-none"
      />
    </div>
  );
}
