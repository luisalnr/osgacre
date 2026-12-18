import { baixar } from "@/lib/exportar";
import { dicionarioDe, type Idioma } from "@/lib/i18n";
import { RANKING, type IndicadorId } from "@/lib/mulher";

/**
 * Planilha com todos os dados do índice. Números como número, sem unidade no
 * texto, para dar para somar e cruzar; o que cada um significa vai no dicionário,
 * porque o arquivo circula longe do painel.
 */
export async function montarPlanilha(idioma: Idioma) {
  const t = dicionarioDe(idioma);
  const r = t.mulher.ranking;
  const d = r.dados;
  const p = d.planilha;
  const { municipios, indicadores, pilares, rede } = RANKING;
  const ExcelJS = (await import("exceljs")).default;
  const wb = new ExcelJS.Workbook();
  wb.creator = t.exportacao.autor;

  const aba = (nome: string, colunas: [string, number][], linhas: (string | number | null)[][]) => {
    const ws = wb.addWorksheet(nome, { views: [{ state: "frozen", ySplit: 1 }] });
    ws.columns = colunas.map(([header, width]) => ({ header, width }));
    ws.addRows(linhas);
    ws.getRow(1).font = { bold: true };
    ws.getRow(1).alignment = { wrapText: true, vertical: "top" };
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: colunas.length } };
    return ws;
  };
  const identificacao: [string, number][] = [[p.codigo, 12], [d.municipio, 24], [p.regional, 18]];
  const nomes = indicadores.map((i): [string, number] => [r.indicadores[i.id], 20]);

  aba(p.abas.resultados, [...identificacao, ...nomes], municipios.map((m) => [
    m.codigo, m.nome, m.regional, ...indicadores.map((i) => m.valores[i.id]),
  ]));
  aba(
    p.abas.escores,
    [
      ...identificacao,
      [p.posicao, 12],
      ["IQVM-AC", 12],
      ...pilares.map((x): [string, number] => [`${p.pilar}: ${r.pilares[x.id].curto}`, 18]),
      ...nomes,
    ],
    municipios.map((m) => [
      m.codigo, m.nome, m.regional, m.posicao, m.iqvm,
      ...pilares.map((x) => m.pilares[x.id]),
      ...indicadores.map((i) => m.escores[i.id]),
    ])
  );
  aba(
    p.abas.origem,
    [...identificacao, [p.pilar, 18], [p.indicador, 44], [p.componente, 46], [p.valor, 14]],
    indicadores.flatMap((i) =>
      municipios.flatMap((m) =>
        d.componentes[i.id].map((componente, n) => [
          m.codigo, m.nome, m.regional, r.pilares[i.pilar].curto, r.indicadores[i.id],
          componente, m.componentes[i.id][n],
        ])
      )
    )
  );
  const estruturas = rede.flatMap((b) => b.itens);
  aba(
    p.abas.rede,
    [
      ...identificacao,
      ...estruturas.map((e): [string, number] => [
        `${d.estruturas[e.id]} (${d.pontos(e.pontos)})`, 22,
      ]),
    ],
    municipios.map((m) => [
      m.codigo, m.nome, m.regional,
      ...estruturas.map((e) => (m.servicos.includes(e.id) ? d.tem : d.naoTem)),
    ])
  );
  const dicionario = aba(
    p.abas.dicionario,
    [
      [p.pilar, 30], [p.indicador, 40], [p.peso, 12], [p.construcao, 60],
      [p.sentido, 28], [p.fonte, 40], [p.aviso, 60],
    ],
    indicadores.map((i) => [
      r.pilares[i.pilar].nome, r.indicadores[i.id as IndicadorId], i.peso, r.construcao[i.id],
      i.favoravel ? r.maiorMelhor : r.menorMelhor, r.fonteIndicador[i.id], r.avisos[i.id] ?? null,
    ])
  );
  dicionario.eachRow((linha) => {
    linha.alignment = { wrapText: true, vertical: "top" };
  });
  return wb;
}

export async function exportarIndicadores(idioma: Idioma) {
  const wb = await montarPlanilha(idioma);
  const tipo = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  baixar(
    new Blob([await wb.xlsx.writeBuffer()], { type: tipo }),
    dicionarioDe(idioma).mulher.ranking.dados.planilha.arquivo
  );
}
