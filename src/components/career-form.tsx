"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CIDADES } from "@/lib/unidades";

const AREAS = [
  "Frentista",
  "Conveniência",
  "Gerência de unidade",
  "Administrativo",
  "Logística / Transportes",
  "Outro",
];

export function CareerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // TODO: ligar a um backend (Resend, Formspree, rota /api/career, etc).
    // Por enquanto, simulação local.
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <div className="rounded-sm border border-border bg-surface p-10">
        <CheckCircle2 className="h-8 w-8 text-accent" />
        <h3 className="font-display mt-6 text-3xl tracking-tight">
          Recebemos sua candidatura.
        </h3>
        <p className="mt-3 max-w-md text-muted-strong">
          Nosso time de RH avalia cada perfil com cuidado. Caso haja
          oportunidade alinhada, entraremos em contato pelo e-mail informado.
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
        <Field label="Nome completo" name="nome" required />
        <Field label="E-mail" name="email" type="email" required />
        <Field label="Telefone / WhatsApp" name="telefone" required />
        <Field label="Cidade onde mora" name="cidade-moradia" />
      </div>

      <Select
        label="Área de interesse"
        name="area"
        options={AREAS}
        required
      />

      <Select
        label="Cidade preferida para trabalhar"
        name="cidade-trabalho"
        options={["Qualquer", ...CIDADES]}
      />

      <div className="grid gap-2">
        <label
          htmlFor="experiencia"
          className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted"
        >
          Experiência relevante
        </label>
        <textarea
          id="experiencia"
          name="experiencia"
          rows={5}
          className="resize-none rounded-sm border border-border bg-background px-4 py-3 text-[15px] text-foreground transition-colors focus:border-foreground focus:outline-none"
          placeholder="Conte brevemente sua trajetória."
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-all hover:bg-accent disabled:opacity-50"
      >
        {submitting ? "Enviando…" : "Enviar candidatura"}
        <ArrowUpRight className="h-4 w-4" />
      </button>

      <p className="text-xs leading-relaxed text-muted">
        Ao enviar, você concorda que seus dados serão usados exclusivamente
        para fins de recrutamento pela Rede Pedra Branca.
      </p>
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

function Select({
  label,
  name,
  options,
  required = false,
}: {
  label: string;
  name: string;
  options: string[];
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
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className="appearance-none rounded-sm border border-border bg-background px-4 py-3 text-[15px] text-foreground transition-colors focus:border-foreground focus:outline-none"
      >
        <option value="" disabled>
          Selecione…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
