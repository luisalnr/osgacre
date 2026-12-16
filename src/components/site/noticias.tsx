import Image from "next/image";
import { CalendarDays, ExternalLink, Newspaper } from "lucide-react";
import { obterTraducao } from "@/lib/i18n/servidor";
import noticias from "@/lib/noticias.json";
import { Card, Secao, TituloSecao } from "@/components/ui/primitivos";
import { Carrossel } from "@/components/ui/carrossel";

/**
 * Matéria da Agência de Notícias do Acre. O JSON é gerado por
 * `scripts/noticias-osg.py`; não editar à mão, porque a próxima execução desfaz.
 *
 * Mora aqui, e não em `conteudo.ts`, porque o cabeçalho importa aquele arquivo no
 * navegador e levaria as notícias junto.
 */
type Noticia = {
  /** Número da matéria na Agência. */
  id: number;
  /** AAAA-MM-DD. */
  data: string;
  titulo: string;
  resumo: string;
  url: string;
  foto?: string;
  /** Autoria da foto, quando a Agência informa. */
  credito?: string;
};

const NOTICIAS: Noticia[] = noticias;

/**
 * Matérias da Agência de Notícias do Acre sobre o OSG, da mais recente para a
 * mais antiga.
 */
export async function Noticias() {
  const { t, fmt } = await obterTraducao();
  const n = t.noticias;
  if (!NOTICIAS.length) return null;

  return (
    <Secao id="noticias">
      <Carrossel
        rotulo={n.titulo}
        anterior={n.anterior}
        proxima={n.proxima}
        cabecalho={
          <TituloSecao
            sobretitulo={n.sobretitulo}
            titulo={n.titulo}
            descricao={n.descricao}
          />
        }
      >
        {NOTICIAS.map((noticia) => (
          /* O cartão inteiro é o link, como em `#relatorios`. */
          <a
            key={noticia.id}
            href={noticia.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group block h-full rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilas"
          >
            <Card className="flex h-full flex-col overflow-hidden p-0 transition-shadow group-hover:shadow-card-alta">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-borda bg-superficie-2">
                {noticia.foto ? (
                  /* `alt` vazio: a Agência não descreve as fotos, e o título
                     logo abaixo já identifica a matéria. */
                  <Image
                    src={noticia.foto}
                    alt=""
                    fill
                    sizes="(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                    className="object-cover"
                  />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-lilas">
                    <Newspaper className="size-8" aria-hidden />
                  </span>
                )}
                {noticia.credito ? (
                  <span className="absolute bottom-0 right-0 rounded-tl-md bg-black/60 px-2 py-0.5 text-[11px] text-white">
                    {n.foto(noticia.credito)}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="flex items-center gap-2 text-sm text-texto-2">
                  <CalendarDays className="size-4" aria-hidden />
                  <time dateTime={noticia.data}>
                    {fmt.dataAbreviada(new Date(noticia.data))}
                  </time>
                </p>
                {/* Título e resumo são os publicados pela Agência, em português
                    nos dois idiomas do site. */}
                <h3
                  lang="pt-BR"
                  className="mt-3 text-pretty text-base font-semibold leading-snug text-texto transition-colors group-hover:text-lilas"
                >
                  {noticia.titulo}
                </h3>
                <p
                  lang="pt-BR"
                  className="mt-2 line-clamp-3 text-sm leading-relaxed text-texto-2"
                >
                  {noticia.resumo}
                </p>
                <span className="mt-auto pt-5">
                  <span className="flex items-center justify-between border-t border-borda pt-4 text-sm font-medium text-lilas">
                    {n.lerMateria}
                    <span className="sr-only">{t.comum.abreNovaAba}</span>
                    <ExternalLink className="size-4" aria-hidden />
                  </span>
                </span>
              </div>
            </Card>
          </a>
        ))}
      </Carrossel>
    </Secao>
  );
}
