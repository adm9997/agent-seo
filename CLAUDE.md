# IAC Marketing Digital — Contexto do Projeto

## Stack
- **Framework:** React + Vite (SPA)
- **Linguagem:** TypeScript
- **Estilo:** Tailwind CSS + shadcn/ui
- **Roteamento:** react-router-dom (BrowserRouter)
- **SEO:** react-helmet por página
- **i18n:** LanguageContext customizado (pt, en, es, fr)
- **Analytics:** GA4 (G-1Y09CYHFQ5) + GTM (GTM-N4WDPLFW)
- **Pixel:** Meta Pixel (1115540904082666)

## Hospedagem
- **Servidor:** Apache (cPanel — shared hosting)
- **CDN/DNS:** Cloudflare
- **Domínio:** https://iacmarketing.digital
- **Deploy:** GitHub Actions → FTP → `/public_html/`
- **SPA Routing:** `.htaccess` com mod_rewrite em `public/`

## Estrutura de Páginas
| Rota | Componente | SEO |
|------|-----------|-----|
| `/` | Index.tsx | index, follow |
| `/servicos` | Servicos.tsx | index, follow |
| `/sobre` | Sobre.tsx | index, follow |
| `/contato` | Contato.tsx | index, follow |
| `/blog` | Blog.tsx | index, follow |
| `/blog/:slug` | BlogPost.tsx | index, follow |
| `/quiz` | Quiz.tsx | index, follow |
| `/politica-de-privacidade` | PoliticaPrivacidade.tsx | noindex |
| `/termos-de-uso` | TermosDeUso.tsx | noindex |
| `*` | NotFound.tsx | noindex, nofollow |

## Dados do Blog
- Artigos definidos em `src/data/blogArticles.ts`
- Para adicionar artigo: inserir novo objeto no array `blogArticles`
- Campos obrigatórios: `id`, `slug`, `title`, `category`, `readTime`, `date`, `metaDescription`, `content`

## Deploy Manual (emergência)
```bash
git pull
npm install
npm run build
# Upload dist/ → cPanel public_html/
```

## Proprietária
- **Isabelle Almeida Cardoso** — IAC Marketing Digital
- WhatsApp: +55 11 95213-7004
- Email: suport@iacmarketing.digital

## Notas Importantes
- O `.htaccess` em `public/` é crítico para o SPA funcionar no Apache
- O `robots.txt` tem regras extras do Cloudflare (não editar manualmente)
- Sempre fazer `git pull` ANTES do `npm run build` para pegar últimas alterações
- Deploy automático: qualquer push para `main` aciona o workflow
