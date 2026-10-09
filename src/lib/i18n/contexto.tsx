"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { criarFormato, type Formato } from "../formato";
import { dicionarioDe, type Dicionario } from ".";
import { COOKIE_IDIOMA, LOCALE, type Idioma } from "./tipos";

type Traducao = {
  idioma: Idioma;
  t: Dicionario;
  fmt: Formato;
  trocar: (idioma: Idioma) => void;
};

const Contexto = createContext<Traducao | null>(null);

/** Um ano: a escolha de idioma é preferência, não sessão. */
const VALIDADE = 60 * 60 * 24 * 365;

/**
 * Idioma dos componentes de cliente.
 *
 * O valor inicial vem do servidor, que leu o mesmo cookie — sem isso o HTML
 * chegaria num idioma e a hidratação trocaria para outro. Ao trocar, o estado
 * muda na hora (os componentes de cliente re-renderizam já traduzidos) e o
 * `router.refresh()` pede ao servidor as partes que ele renderiza, que leem o
 * cookie novo.
 */
export function IdiomaProvider({
  idiomaInicial,
  children,
}: {
  idiomaInicial: Idioma;
  children: ReactNode;
}) {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const router = useRouter();

  const valor = useMemo<Traducao>(
    () => ({
      idioma,
      t: dicionarioDe(idioma),
      fmt: criarFormato(idioma),
      trocar(novo) {
        if (novo === idioma) return;
        document.cookie = `${COOKIE_IDIOMA}=${novo}; path=/; max-age=${VALIDADE}; samesite=lax`;
        document.documentElement.lang = LOCALE[novo];
        setIdioma(novo);
        router.refresh();
      },
    }),
    [idioma, router]
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useIdioma(): Traducao {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useIdioma precisa estar dentro de <IdiomaProvider>.");
  return valor;
}
