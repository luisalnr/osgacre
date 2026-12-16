/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // O Next 16 só aceita as qualidades listadas aqui. 75 é o padrão de todas as
    // imagens; 90 é das capas em `#relatorios`, que têm texto miúdo e logotipos.
    qualities: [75, 90],
  },
  experimental: {
    // Liga o <ViewTransition> do React nas navegações do App Router: a troca do
    // site para o painel vira um esmaecimento cruzado em vez de um corte seco.
    // Ver o wrapper em `src/app/layout.tsx` e a duração em `globals.css`.
    viewTransition: true,
  },
};

export default nextConfig;
