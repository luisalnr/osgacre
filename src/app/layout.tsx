/// <reference types="react/canary" />
import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import { ViewTransition } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { IdiomaProvider } from "@/lib/i18n/contexto";
import { obterIdioma, obterTraducao } from "@/lib/i18n/servidor";
import { LOCALE } from "@/lib/i18n/tipos";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--fonte",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await obterTraducao();
  return {
    metadataBase: new URL("https://osgacre.vercel.app"),
    title: {
      default: t.meta.siteTitulo,
      template: t.meta.siteModelo,
    },
    description: t.meta.siteDescricao,
    openGraph: {
      title: t.meta.siteTitulo,
      description: t.meta.ogDescricao,
      locale: t.meta.ogLocale,
      type: "website",
    },
    // Sem `icons` aqui de propósito: `icon.png` e `apple-icon.png` estão em
    // `src/app/` e o Next os detecta pela convenção de arquivo, emitindo as tags
    // com URL versionada. Declarar também no metadata faria os dois competirem.
    // Para trocar a marca, rode `python scripts/icones.py <png>`.
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const idioma = await obterIdioma();
  return (
    // `data-scroll-behavior`: o `scroll-behavior: smooth` do globals.css serve às
    // âncoras do site, mas numa troca de rota o Next só o desliga com este
    // atributo. Sem ele, quem clicava em "Acessar painel" no rodapé via a página
    // rolar animada até o topo no meio da transição.
    <html lang={LOCALE[idioma]} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          />
        )}
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          {/* Com `experimental.viewTransition`, cada navegação entre páginas
              esmaece a tela velha sobre a nova (duração em globals.css). O
              Toaster fica fora para os avisos não entrarem na captura. */}
          <IdiomaProvider idiomaInicial={idioma}>
            <ViewTransition>{children}</ViewTransition>
          </IdiomaProvider>
          <Toaster position="top-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
