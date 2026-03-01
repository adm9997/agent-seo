# IAC Marketing Digital

Site institucional e landing page da IAC Marketing Digital — agência especializada em criação de sites profissionais em 24h, Google Ads, Meta Ads e marketing digital para empresas locais.

## Stack Tecnológica

- **Framework:** React 18 + TypeScript
- **Build:** Vite 5
- **Estilos:** Tailwind CSS + shadcn/ui
- **Roteamento:** React Router DOM
- **Estado:** React Query (TanStack)
- **SEO:** React Helmet, hreflang dinâmico, Schema.org JSON-LD
- **i18n:** Sistema próprio com suporte a PT, EN, ES, FR
- **Performance:** Code splitting, lazy loading, service worker

## Estrutura do Projeto

```
src/
├── components/       # Componentes reutilizáveis
│   └── ui/           # Componentes shadcn/ui (button, card, input, etc.)
├── contexts/         # React Contexts (idioma, formulário)
├── hooks/            # Custom hooks
├── i18n/             # Traduções multi-idioma
├── pages/            # Páginas da aplicação
├── utils/            # Utilitários (performance)
└── lib/              # Funções auxiliares
```

## Desenvolvimento Local

```sh
git clone <REPO_URL>
cd <PROJECT_DIR>
npm install
npm run dev
```

## Build de Produção

```sh
npm run build
npm run preview
```

## Deploy

O site é publicado automaticamente via Lovable. Para deploy manual, faça build e sirva a pasta `dist/`.

## Licença

Propriedade de IAC Marketing Digital. Todos os direitos reservados.
