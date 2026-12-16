"""
Gera as capas dos cartões de `#relatorios` a partir da página 1 de cada PDF.

    python -m pip install pymupdf pillow
    python scripts/capas-relatorios.py

Lê `public/relatorios/*.pdf` e grava uma capa por PDF em `public/relatorios/capas/`,
com o mesmo nome em minúsculas e sem o prefixo `SEPLAN-`. Depois é preciso apontar
o campo `capa` do registro correspondente em `RELATORIOS` (`src/lib/conteudo.ts`)
para o arquivo gerado — o cartão renderiza sem imagem enquanto isso não for feito.

Os PDFs são A4 retrato (595x842 pt). A página é rasterizada a 400 DPI e reduzida
com Lanczos para 1654 px de largura: reduzir de uma imagem maior preserva melhor os
traços finos e os textos pequenos da arte do que rasterizar direto no tamanho final.
1654 px cobrem com folga o cartão (~325 px) em telas 2x e 3x.

A capa é gravada em JPEG q=95 sem subamostragem de cor. É a matriz, não o que o
visitante baixa: o `next/image` deriva dela um WebP no tamanho da tela. Por isso
vale guardar com pouca perda, já que a compressão de verdade acontece depois.
"""

import os
import sys

try:
    import pymupdf
    from PIL import Image
except ImportError:
    sys.exit("Falta dependência. Rode: python -m pip install pymupdf pillow")

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGEM = os.path.join(RAIZ, "public", "relatorios")
DESTINO = os.path.join(ORIGEM, "capas")

DPI = 400
LARGURA = 1654
QUALIDADE = 95


def nome_da_capa(pdf: str) -> str:
    return pdf.removesuffix(".pdf").removeprefix("SEPLAN-").lower() + ".jpg"


def main() -> None:
    os.makedirs(DESTINO, exist_ok=True)
    matriz = pymupdf.Matrix(DPI / 72, DPI / 72)

    pdfs = sorted(f for f in os.listdir(ORIGEM) if f.lower().endswith(".pdf"))
    if not pdfs:
        sys.exit(f"Nenhum PDF em {ORIGEM}")

    for pdf in pdfs:
        with pymupdf.open(os.path.join(ORIGEM, pdf)) as doc:
            # `alpha=False`: as capas são opacas e o canal extra só engordaria
            # o arquivo.
            pix = doc[0].get_pixmap(matrix=matriz, alpha=False)

        pagina = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        altura = round(pix.height * LARGURA / pix.width)
        capa = pagina.resize((LARGURA, altura), Image.Resampling.LANCZOS)

        saida = os.path.join(DESTINO, nome_da_capa(pdf))
        capa.save(saida, quality=QUALIDADE, subsampling=0, optimize=True)
        mb = os.path.getsize(saida) / 1024 / 1024
        print(f"{pdf} -> capas/{nome_da_capa(pdf)}  {LARGURA}x{altura}  {mb:.2f} MB")


if __name__ == "__main__":
    main()
