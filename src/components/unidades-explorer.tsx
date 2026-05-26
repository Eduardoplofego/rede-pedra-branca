"use client";

import dynamic from "next/dynamic";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/cn";
import { CIDADES, UNIDADES, googleMapsUrl, type Cidade } from "@/lib/unidades";

const UnidadesMap = dynamic(
  () => import("./unidades-map").then((m) => m.UnidadesMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[520px] w-full animate-pulse rounded-sm bg-stone-warm/60" />
    ),
  },
);

export function UnidadesExplorer() {
  const params = useSearchParams();
  const initialCidade = params.get("cidade") as Cidade | null;

  const [cidade, setCidade] = useState<Cidade | "Todas">(
    initialCidade && CIDADES.includes(initialCidade) ? initialCidade : "Todas",
  );
  const [focusSlug, setFocusSlug] = useState<string | null>(null);

  useEffect(() => {
    const c = params.get("cidade") as Cidade | null;
    if (c && CIDADES.includes(c)) setCidade(c);
  }, [params]);

  const filtradas = useMemo(() => {
    if (cidade === "Todas") return UNIDADES;
    return UNIDADES.filter((u) => u.cidade === cidade);
  }, [cidade]);

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      {/* Filters + list */}
      <div className="md:col-span-5">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={cidade === "Todas"}
            onClick={() => {
              setCidade("Todas");
              setFocusSlug(null);
            }}
          >
            Todas
            <span className="ml-2 text-[10px] text-muted">
              {UNIDADES.length}
            </span>
          </FilterChip>
          {CIDADES.map((c) => {
            const count = UNIDADES.filter((u) => u.cidade === c).length;
            return (
              <FilterChip
                key={c}
                active={cidade === c}
                onClick={() => {
                  setCidade(c);
                  setFocusSlug(null);
                }}
              >
                {c}
                <span className="ml-2 text-[10px] text-muted">{count}</span>
              </FilterChip>
            );
          })}
        </div>

        <ul className="mt-8 divide-y divide-border border-y border-border">
          {filtradas.map((u) => (
            <li
              key={u.slug}
              className="flex items-start justify-between gap-4 py-5"
            >
              <button
                type="button"
                onMouseEnter={() => setFocusSlug(u.slug)}
                onFocus={() => setFocusSlug(u.slug)}
                onClick={() => setFocusSlug(u.slug)}
                className={cn(
                  "flex-1 text-left transition-colors",
                  focusSlug === u.slug
                    ? "text-accent"
                    : "text-foreground hover:text-accent",
                )}
              >
                <p className="font-display text-xl tracking-tight">
                  {u.nome}
                </p>
                <p className="mt-1 text-xs tracking-wide text-muted">
                  {u.cidade} · {u.bandeira} · CNPJ {u.cnpj}
                </p>
              </button>
              <a
                href={googleMapsUrl(u)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver ${u.nome} no Google Maps`}
                className="mt-1 inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium tracking-wide text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Maps</span>
              </a>
            </li>
          ))}
          {filtradas.length === 0 && (
            <li className="py-5 text-sm text-muted">
              Nenhuma unidade para essa cidade.
            </li>
          )}
        </ul>

        <p className="mt-6 text-xs leading-relaxed text-muted">
          As localizações exibidas são aproximadas. Para o endereço exato,
          entre em contato.
        </p>
      </div>

      {/* Map */}
      <div className="md:col-span-7">
        <UnidadesMap unidades={filtradas} focusSlug={focusSlug} />
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-border text-foreground hover:border-foreground",
      )}
    >
      {children}
    </button>
  );
}
