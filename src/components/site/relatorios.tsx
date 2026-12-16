import Image from "next/image";
import { Download, FileText } from "lucide-react";
import { RELATORIOS } from "@/lib/conteudo";
import { obterTraducao } from "@/lib/i18n/servidor";
import { Card, Secao, TituloSecao } from "@/components/ui/primitivos";

export async function Relatorios() {
  const { t } = await obterTraducao();
  const rel = t.relatorios;
  return (
    <Secao id="relatorios" className="bg-superficie-2/60">
      <TituloSecao
        sobretitulo={rel.sobretitulo}
        titulo={rel.titulo}
        descricao={rel.descricao}
      />

      {/* Teto próprio, mais estreito que a faixa de conteúdo. A capa é A4, então
          a altura do cartão é a largura vezes 1,414: na faixa cheia de 110rem cada
          cartão daria ~549px e a capa passaria de 770px de altura — uma tela por
          publicação. Em 86rem, com quatro colunas, o cartão fica com ~325px e a
          capa com ~460px, que é cartaz de estante e não pôster. São quatro
          publicações: 1, 2 ou 4 colunas, nunca 3, para não sobrar um cartão
          sozinho na segunda linha. `gap-6` porque 16px entre duas artes grandes
          fica apertado. */}
      <div className="mx-auto grid max-w-[86rem] gap-6 md:grid-cols-2 xl:grid-cols-4">
        {RELATORIOS.map((r) => {
          const { titulo, descricao } = rel.itens[r.chave];
          return (
          /* O cartão inteiro é o link. Capa e botão levam ao mesmo PDF, e dois
             links idênticos por cartão só rendem parada de tabulação repetida e
             leitura duplicada. O `Abrir PDF` fica como afordância visual. */
          <a
            key={r.arquivo}
            href={r.arquivo}
            target="_blank"
            rel="noreferrer noopener"
            className="group block h-full rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lilas"
          >
            {/* `p-0` porque a capa é full-bleed; `overflow-hidden` para ela
                respeitar o `rounded-card`; `h-full` para os cartões
                fecharem na mesma altura mesmo com descrições desiguais. */}
            <Card className="flex h-full flex-col overflow-hidden p-0 transition-shadow group-hover:shadow-card-alta">
              {/* A caixa tem exatamente a proporção do A4 de origem, então o
                  `object-cover` não corta nada. A borda inferior separa a capa
                  do corpo do cartão — todas têm fundo claro e, sem ela, o pé
                  da arte se dissolve no `bg-superficie` no tema claro. */}
              <div className="relative aspect-[1/1.414] w-full overflow-hidden border-b border-borda bg-superficie-2">
                {/* `sizes` pede no desktop o dobro dos ~325px exibidos, de
                    propósito. Com o valor real, a tela comum recebia a versão de
                    384px, que o navegador ainda reduzia: duas reduções quase
                    iguais, e o texto da capa saía borrado. */}
                {r.capa ? (
                  <Image
                    src={r.capa}
                    alt={rel.capaAlt(titulo)}
                    fill
                    quality={90}
                    sizes="(min-width: 1280px) 650px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-14 items-center justify-center rounded-lg bg-lilas-claro text-lilas">
                      <FileText className="size-7" aria-hidden />
                    </span>
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                {/* Sem etiqueta de tipo: a capa já diz se é relatório ou guia,
                    com muito mais clareza do que o rótulo repetido em
                    cartões quase idênticos. `tipo` segue no dado para quem
                    precise filtrar. */}
                <h3 className="text-base font-semibold text-texto">{titulo}</h3>
                {/* O `flex-1` é o que prende o "Abrir PDF" no pé do cartão
                    quando as descrições têm alturas diferentes. */}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-texto-2">
                  {descricao}
                </p>

                <span className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-borda-forte px-4 py-2.5 text-sm font-medium text-texto transition-colors group-hover:bg-superficie-2">
                  <Download className="size-4" aria-hidden />
                  {rel.abrirPdf}
                </span>
              </div>
            </Card>
          </a>
          );
        })}
      </div>

      <p className="mx-auto mt-6 max-w-[86rem] text-sm text-texto-3">
        {rel.notaFutura}
      </p>
    </Secao>
  );
}
