/**
 * Idiomas do site público e do painel.
 *
 * O /admin fica fora de propósito: é ferramenta interna da SEPLAN, e os avisos
 * da importação falam a língua das planilhas de origem.
 */
export type Idioma = "pt" | "en";

export const IDIOMAS: readonly Idioma[] = ["pt", "en"];

export const IDIOMA_PADRAO: Idioma = "pt";

/**
 * Cookie, e não prefixo na URL: as duas páginas já são `force-dynamic`, então
 * ler o cookie não custa cache nenhum, e os links compartilhados (`/painel?aba=`)
 * continuam valendo nos dois idiomas sem reescrever rota.
 */
export const COOKIE_IDIOMA = "osg-idioma";

/** Locale do `Intl` e do atributo `lang`. EN é o inglês britânico. */
export const LOCALE: Record<Idioma, string> = { pt: "pt-BR", en: "en-GB" };

export const ehIdioma = (valor: unknown): valor is Idioma =>
  valor === "pt" || valor === "en";
