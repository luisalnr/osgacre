import "server-only";
import { cookies } from "next/headers";
import { dicionarioDe } from ".";
import { criarFormato } from "../formato";
import { COOKIE_IDIOMA, ehIdioma, IDIOMA_PADRAO, type Idioma } from "./tipos";

/** Idioma escolhido pelo visitante, lido do cookie que o seletor grava. */
export async function obterIdioma(): Promise<Idioma> {
  const valor = (await cookies()).get(COOKIE_IDIOMA)?.value;
  return ehIdioma(valor) ? valor : IDIOMA_PADRAO;
}

/** Idioma, dicionário e formatação, para os componentes de servidor. */
export async function obterTraducao() {
  const idioma = await obterIdioma();
  return { idioma, t: dicionarioDe(idioma), fmt: criarFormato(idioma) };
}
