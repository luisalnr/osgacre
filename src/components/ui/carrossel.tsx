"use client";

import { Children, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Fileira de cartões com rolagem lateral.
 *
 * Quem rola é o navegador (`overflow-x` com `scroll-snap`): toque, roda do mouse
 * e Tab funcionam sem código. Os botões só pedem uma página para o lado, e a
 * barra embaixo mostra que trecho da fileira está à vista. Não avança sozinho de
 * propósito: cartão que se mexe enquanto é lido atrapalha a leitura.
 */
export function Carrossel({
  rotulo,
  anterior,
  proxima,
  cabecalho,
  children,
}: {
  /** Nome da região para leitores de tela. */
  rotulo: string;
  anterior: string;
  proxima: string;
  /** Título da seção; os botões ficam à direita dele. */
  cabecalho: ReactNode;
  children: ReactNode;
}) {
  const trilho = useRef<HTMLUListElement>(null);
  const id = useId();
  const [vista, setVista] = useState({ inicio: 0, tamanho: 1 });

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const medir = () =>
      setVista({
        inicio: el.scrollLeft / el.scrollWidth,
        tamanho: el.clientWidth / el.scrollWidth,
      });
    medir();
    el.addEventListener("scroll", medir, { passive: true });
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => {
      el.removeEventListener("scroll", medir);
      observador.disconnect();
    };
  }, []);

  const rolar = (sentido: 1 | -1) => {
    const el = trilho.current;
    el?.scrollBy({ left: sentido * el.clientWidth });
  };

  // Folga de meio por cento: com zoom do navegador o `scrollLeft` é fracionário
  // e nunca bate exatamente no fim.
  const noInicio = vista.inicio < 0.005;
  const noFim = vista.inicio + vista.tamanho > 0.995;

  const botoes = [
    { nome: anterior, sentido: -1, inativo: noInicio, Icone: ChevronLeft },
    { nome: proxima, sentido: 1, inativo: noFim, Icone: ChevronRight },
  ] as const;

  return (
    <div role="region" aria-label={rotulo}>
      <div className="flex flex-wrap items-end justify-between gap-x-6">
        {cabecalho}
        {noInicio && noFim ? null : (
          <div className="mb-6 ml-auto flex gap-2 sm:mb-10">
            {botoes.map(({ nome, sentido, inativo, Icone }) => (
              <button
                key={sentido}
                type="button"
                onClick={() => rolar(sentido)}
                disabled={inativo}
                aria-label={nome}
                aria-controls={id}
                className="flex size-10 items-center justify-center rounded-full border border-borda-forte bg-superficie text-texto transition-colors hover:bg-superficie-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilas disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icone className="size-5" aria-hidden />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* `overflow-x: auto` corta também na vertical: o respiro interno, desfeito
          pela margem negativa, é o que deixa a sombra e o contorno de foco dos
          cartões aparecerem inteiros. `relative` porque os textos `sr-only` dos
          cartões são absolutos: sem ele, escapam do recorte e a página inteira
          ganha rolagem lateral. */}
      <ul
        ref={trilho}
        id={id}
        className="relative -mx-2 -my-3 flex snap-x snap-mandatory scroll-px-2 gap-6 overflow-x-auto px-2 py-3 [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (cartao) => (
          <li className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] 2xl:w-[calc((100%-4.5rem)/4)]">
            {cartao}
          </li>
        ))}
      </ul>

      {noInicio && noFim ? null : (
        <div className="mt-8 h-1 max-w-80 overflow-hidden rounded-full bg-borda" aria-hidden>
          <div
            className="h-full rounded-full bg-lilas"
            style={{
              width: `${vista.tamanho * 100}%`,
              marginLeft: `${vista.inicio * 100}%`,
            }}
          />
        </div>
      )}
    </div>
  );
}
