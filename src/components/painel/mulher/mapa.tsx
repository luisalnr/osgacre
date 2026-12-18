"use client";

import { RANKING, type Municipio } from "@/lib/mulher";

/**
 * Mapa dos 22 municípios em SVG, com a malha do IBGE de 2022.
 *
 * O clique é atalho de mouse: a mesma seleção está na lista de barras ao lado,
 * em botões, que é o caminho do teclado e do leitor de tela.
 */
export function Mapa({
  descricao,
  cor,
  rotulo,
  dica,
  selecionado,
  aoSelecionar,
  classeRotulo = "text-[32px] sm:text-[22px]",
}: {
  descricao: string;
  cor: (m: Municipio) => string;
  rotulo: (m: Municipio) => string;
  dica: (m: Municipio) => string;
  selecionado?: string;
  aoSelecionar?: (nome: string) => void;
  /** Em unidades do SVG: no celular o mapa encolhe, e 22 viraria 7 px na tela. */
  classeRotulo?: string;
}) {
  const [largura, altura] = RANKING.mapa;
  const ativo = RANKING.municipios.find((m) => m.nome === selecionado);
  return (
    <svg
      viewBox={`-4 -4 ${largura + 8} ${altura + 8}`}
      className="h-auto w-full"
      role="img"
      aria-label={descricao}
    >
      {RANKING.municipios.map((m) => (
        <path
          key={m.nome}
          d={m.d}
          fill={cor(m)}
          stroke="var(--superficie)"
          strokeWidth={2}
          strokeLinejoin="round"
          className={aoSelecionar ? "cursor-pointer hover:opacity-85" : undefined}
          onClick={aoSelecionar ? () => aoSelecionar(m.nome) : undefined}
        >
          <title>{dica(m)}</title>
        </path>
      ))}
      {/* O contorno vem depois de todos os municípios para o vizinho não cobri-lo. */}
      {ativo ? (
        <path
          d={ativo.d}
          fill="none"
          stroke="var(--texto)"
          strokeWidth={4}
          strokeLinejoin="round"
          pointerEvents="none"
        />
      ) : null}
      {RANKING.municipios.map((m) => (
        <text
          key={m.nome}
          x={m.rotulo[0]}
          y={m.rotulo[1]}
          textAnchor="middle"
          dominantBaseline="central"
          pointerEvents="none"
          className={classeRotulo}
          fontWeight={700}
          fill="#14171a"
          stroke="#ffffff"
          strokeWidth={5}
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          {rotulo(m)}
        </text>
      ))}
    </svg>
  );
}
