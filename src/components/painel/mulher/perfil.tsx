"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Barra, Campo } from "@/components/ui/primitivos";
import { useIdioma } from "@/lib/i18n/contexto";
import { faixaDe, RANKING, type Municipio, type PilarId } from "@/lib/mulher";
import { cn } from "@/lib/utils";
import { formatarIndicador, SELETOR } from "./formatar";
import { Quadro } from "./pecas";

/**
 * Perfil do município: as cinco notas sempre à vista e os indicadores de um
 * pilar por vez. O pilar aberto se mantém ao trocar de município, para dar para
 * comparar dois deles olhando o mesmo lugar.
 */
export function PerfilMunicipio({
  municipio,
  aoEscolher,
}: {
  municipio: Municipio;
  aoEscolher: (nome: string) => void;
}) {
  const { t, fmt } = useIdioma();
  const r = t.mulher.ranking;
  const { municipios, pilares, indicadores } = RANKING;
  const [aberto, setAberto] = useState<PilarId | null>("trabalho");
  const faixa = faixaDe(municipio.iqvm);

  return (
    <Quadro titulo={r.perfil.titulo}>
      <Campo rotulo={r.perfil.escolher}>
        <select
          value={municipio.nome}
          onChange={(e) => aoEscolher(e.target.value)}
          className={SELETOR}
        >
          {municipios.map((m) => (
            <option key={m.nome} value={m.nome}>
              {m.posicao}. {m.nome}
            </option>
          ))}
        </select>
      </Campo>

      <div className="mt-5 flex items-end justify-between gap-4" aria-live="polite">
        <p>
          <span className="sr-only">{municipio.nome}: </span>
          <span className="tabular text-4xl font-semibold leading-none text-texto">
            {fmt.decimal(municipio.iqvm)}
          </span>
          <span className="ml-2 text-sm text-texto-2">
            {r.perfil.posicao(municipio.posicao, municipios.length)}
          </span>
        </p>
        <p className="text-right text-xs leading-relaxed text-texto-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-texto">
            <span className="size-2.5 rounded-sm" style={{ background: faixa.cor }} aria-hidden />
            {r.faixasCurtas[faixa.id]}
          </span>
          <br />
          {r.perfil.regional(municipio.regional)}
        </p>
      </div>

      <ul className="mt-5 divide-y divide-borda border-y border-borda">
        {pilares.map((p) => {
          const ativo = aberto === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setAberto(ativo ? null : p.id)}
                aria-expanded={ativo}
                aria-controls={`pilar-${p.id}`}
                className="w-full rounded py-3 text-left hover:bg-superficie-2"
              >
                <span className="flex items-center justify-between gap-3 text-sm">
                  <span className={cn("text-texto", ativo && "font-semibold")}>
                    {r.pilares[p.id].curto}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="tabular font-semibold text-texto">
                      {fmt.decimal(municipio.pilares[p.id])}
                    </span>
                    <ChevronDown
                      className={cn("size-4 text-texto-2 transition-transform", ativo && "rotate-180")}
                      aria-hidden
                    />
                  </span>
                </span>
                <Barra valor={municipio.pilares[p.id]} cor="var(--lilas)" className="mt-2" />
              </button>
              <dl id={`pilar-${p.id}`} hidden={!ativo} className="space-y-3 pb-4 pl-4 pt-1">
                {indicadores
                  .filter((i) => i.pilar === p.id)
                  .map((i) => (
                    <div key={i.id}>
                      <div className="flex items-baseline justify-between gap-3 text-xs">
                        <dt className="text-texto-2">{r.indicadores[i.id]}</dt>
                        <dd className="tabular whitespace-nowrap font-medium text-texto">
                          {formatarIndicador(i.id, municipio.valores[i.id], fmt)}
                        </dd>
                      </div>
                      <dd className="mt-1 flex items-center gap-3">
                        <Barra
                          valor={municipio.escores[i.id]}
                          cor="color-mix(in srgb, var(--lilas) 55%, var(--superficie))"
                        />
                        <span className="tabular w-20 shrink-0 text-right text-xs text-texto-2">
                          {r.escore(fmt.decimal(municipio.escores[i.id]))}
                        </span>
                      </dd>
                    </div>
                  ))}
              </dl>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-pretty text-xs leading-relaxed text-texto-2">{r.perfil.ajuda}</p>
    </Quadro>
  );
}
