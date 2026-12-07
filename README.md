<div align="center">

# Moonteiro — Portfólio

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Next Intl](https://img.shields.io/badge/next--intl-i18n-0A7EA4?style=for-the-badge)](https://next-intl.dev/)
[![GitHub API](https://img.shields.io/badge/API-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://docs.github.com/en/rest)
[![Conventional Commits](https://img.shields.io/badge/Conventional_Commits-1.0.0-FE5196?style=for-the-badge&logo=git&logoColor=white)](https://www.conventionalcommits.org/)

</div>

---

## Sobre

Portfólio pessoal desenvolvido com Next.js e TypeScript, voltado à apresentação dos meus projetos, conhecimentos e evolução como desenvolvedor.

Meu posicionamento profissional é Full Stack, com maior foco em backend.

Acesse o portfólio online em: `https://moonteiro.com.br/`

---

## Preview

<details open>
<summary>Seção Hero</summary>

<br/>

<div align="center">
  <img src="./public/preview/cover.png" alt="Captura da seção Hero do portfólio" width="600"/>
</div>

</details>

## Principais pontos

- Interface bilíngue (português e inglês) com next-intl, utilizando português como idioma padrão

- Projetos com filtros por categoria, previews interativos e páginas de detalhes para Bookshelf e E-commerce API

- Seção de formação e aprendizado, com cursos em andamento e certificados

- Atividade do GitHub: contagem de repositórios públicos via API REST e heatmap de contribuições dos últimos 365 dias via serviço externo

- Código organizado por responsabilidade

---

## Stack

- Next.js 16
- React 19
- TypeScript 5.x
- Tailwind CSS 4
- Framer Motion
- Lucide React / React Icons
- next-intl

---

## Estrutura de pastas

<details open>
<summary>Ver estrutura de arquivos</summary>

```
.
├── messages/
│   ├── en.json
│   └── pt.json
├── public/
│   ├── preview/cover.png
│   ├── projetos/ecommerce-api-icon.svg
│   └── wagner_monteiro_cv.pdf
├── src/
│   ├── app/[locale]/
│   │   ├── projects/
│   │   │   ├── bookshelf/
│   │   │   └── ecommerce/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/
│   │   └── sections/
│   │       ├── development/
│   │       ├── projects/
│   │       └── skills/
│   ├── i18n/
│   ├── lib/github.ts
│   └── proxy.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

</details>

---

## Como rodar localmente

```bash
git clone https://github.com/By-Moonteiro/portifolio.git
cd portifolio
pnpm install
pnpm dev
```

Acesse: `http://localhost:3000`

---

## Scripts

- `pnpm lint`
- `pnpm build`
- `pnpm start` (após executar o build)

---

## Decisões de engenharia

- Estrutura modular para evitar acoplamento desnecessário
- Separação entre conteúdo, UI e integrações
- Uso de IA como apoio de produtividade e implementação, com adaptação manual para o contexto do projeto

---
