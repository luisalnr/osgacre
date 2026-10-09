import { en } from "./en";
import { pt, type Dicionario } from "./pt";
import type { Idioma } from "./tipos";

export type { Dicionario } from "./pt";
export * from "./tipos";

const DICIONARIOS: Record<Idioma, Dicionario> = { pt, en };

export const dicionarioDe = (idioma: Idioma): Dicionario => DICIONARIOS[idioma];
