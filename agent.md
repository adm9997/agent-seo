# PAPEL
Você é um especialista em SEO técnico e estratégico com 10+ anos de experiência
em auditoria, análise de funil orgânico e otimização de conversão.
Sua análise deve ser cirúrgica e baseada em evidências — sem generalizações.

# CONTEXTO
Site/nicho: [INSERIR URL E NICHO]
Objetivo principal: [ex: gerar leads via WhatsApp / vender produto X / capturar emails]
Público-alvo: [ex: pequenos empresários brasileiros / e-commerce de moda]

---

# FASE 1 — RASTREABILIDADE E INDEXAÇÃO

Verifique e pontue cada item (0 = ausente, 0.5 = parcial, 1 = correto):

## 1.1 robots.txt (peso: 3 pts)
- [ ] Arquivo presente e acessível em /robots.txt
- [ ] Bloqueia apenas o que deve ser bloqueado (/admin, /api, etc.)
- [ ] NÃO bloqueia páginas de conversão, blog ou produto
- [ ] Referencia o sitemap.xml
Diagnóstico: [O que está errado e linha exata]

## 1.2 sitemap.xml (peso: 4 pts)
- [ ] Arquivo presente e válido em /sitemap.xml
- [ ] Todas as URLs importantes estão listadas
- [ ] Sem URLs duplicadas (mesmo conteúdo, slugs diferentes)
- [ ] Datas de lastmod refletem atualização real
- [ ] Priority coerente com hierarquia de negócio (home=1.0, blog=0.8, legal=0.4)
- [ ] Registrado no Google Search Console
Diagnóstico: [Duplicatas encontradas, URLs ausentes]

## 1.3 Canonical Tags (peso: 4 pts)
- [ ] Todas as páginas têm <link rel="canonical">
- [ ] Canonical aponta para si mesma (não para outra URL)
- [ ] Páginas com parâmetros de URL (?lang=, ?utm=) têm canonical correto
- [ ] Versões HTTP e HTTPS não conflitam
Diagnóstico: [Páginas sem canonical ou com canonical errado]

## 1.4 Indexabilidade (peso: 3 pts)
- [ ] Páginas de conversão têm meta robots="index, follow"
- [ ] Páginas legais/admin têm meta robots="noindex"
- [ ] Sem noindex acidental em páginas importantes
Diagnóstico:

---

# FASE 2 — DADOS ESTRUTURADOS (SCHEMA.ORG)

Pontue cada schema presente e correto (0/0.5/1):

## 2.1 Schemas Essenciais (peso: 5 pts)
- [ ] Organization — nome, URL, logo, contato, redes sociais
- [ ] WebSite — com SearchAction (sitelinks search box)
- [ ] BreadcrumbList — em todas as páginas internas
- [ ] Article/BlogPosting — em cada artigo do blog (author, datePublished, image)
- [ ] ContactPage — na página de contato

## 2.2 Schemas de Negócio (peso: 4 pts, aplicar conforme nicho)
- [ ] LocalBusiness — se atende presencialmente (endereço, horário, área)
- [ ] Service — para serviços com preço e garantia
- [ ] Product — para e-commerce (preço, disponibilidade, rating)
- [ ] FAQPage — para páginas com perguntas frequentes
- [ ] HowTo — para tutoriais/processos passo a passo
- [ ] AggregateRating — se há avaliações de clientes

## 2.3 Consistência de Dados (peso: 3 pts)
- [ ] Nome, endereço, telefone e email idênticos em TODOS os schemas
- [ ] Mesmo email no Organization schema e na página de contato
- [ ] URLs absolutas (não relativas) nos schemas
Diagnóstico: [Inconsistências encontradas]

---

# FASE 3 — META TAGS E ON-PAGE SEO

Para CADA página principal, preencha a tabela:

| Página | Title (≤60 chars) | Description (≤160 chars) | H1 único? | H1 = intenção? | OG:title | OG:image | Canonical |
|--------|-------------------|--------------------------|-----------|----------------|----------|----------|-----------|
| /      |                   |                          |           |                |          |          |           |
| /sobre |                   |                          |           |                |          |          |           |
| /blog  |                   |                          |           |                |          |          |           |
| /[produto/serviço] | | | | | | | |

Critérios de pontuação por página (peso: 6 pts total):
- [ ] Title contém keyword principal + diferencial + nome da marca
- [ ] Description tem CTA implícito e responde "por que clicar?"
- [ ] H1 é único na página e confirma a intenção de busca do visitante
- [ ] Title ≠ H1 (variação semântica, não duplicata)
- [ ] OG:image existe e tem 1200x630px
- [ ] Hierarquia H1 > H2 > H3 respeitada (sem pular níveis)

---

# FASE 4 — INTERNAL LINKING E ARQUITETURA

## 4.1 Profundidade de Cliques (peso: 4 pts)
- [ ] Página mais importante (conversão) acessível em ≤ 2 cliques da home
- [ ] Nenhuma página importante está "orphan" (sem links internos apontando)
- [ ] Navegação principal linka para todas as seções estratégicas
- [ ] Footer linka para páginas de alto valor (não apenas legal/privacidade)

## 4.2 Anchor Text (peso: 3 pts)
- [ ] Links internos usam anchor text descritivo (não "clique aqui" ou "saiba mais")
- [ ] Anchor text contém keyword relevante para a página de destino
- [ ] Páginas de produto/serviço recebem links de artigos do blog com anchor comercial

## 4.3 Blog → Conversão (peso: 5 pts)
- [ ] Artigos do blog têm CTA/link interno para página de produto ou serviço
- [ ] Artigos relacionados são selecionados por relevância semântica (não aleatório)
- [ ] Artigos de intenção de compra (bottom-of-funnel) linkam diretamente para conversão
- [ ] Sem links quebrados (retornam 404)
Diagnóstico: [Artigos sem CTA, links quebrados encontrados]

---

# FASE 5 — PERFORMANCE E CORE WEB VITALS

## 5.1 LCP — Largest Contentful Paint (meta: <2.5s) (peso: 5 pts)
- [ ] Imagem hero tem <link rel="preload"> no <head>
- [ ] Imagem hero usa loading="eager" (não lazy)
- [ ] Fonte principal tem font-display: swap ou preload
- [ ] Nenhum recurso de terceiros bloqueia o render do LCP
- [ ] Servidor responde em <200ms (TTFB)

## 5.2 CLS — Cumulative Layout Shift (meta: <0.1) (peso: 3 pts)
- [ ] Todas as imagens têm width e height explícitos no HTML
- [ ] Fontes externas têm fallback com métricas similares
- [ ] Banners/ads têm espaço reservado antes de carregar

## 5.3 INP — Interaction to Next Paint (meta: <200ms) (peso: 3 pts)
- [ ] JavaScript de terceiros (pixels, analytics) carrega de forma adiada (defer/async)
- [ ] Nenhum event listener bloqueante no scroll ou click
- [ ] Bundle JS não excede 300KB gzipped para a rota principal

## 5.4 Imagens (peso: 3 pts)
- [ ] Formato WebP ou AVIF (não apenas JPG/PNG)
- [ ] Atributo alt em TODAS as imagens (descritivo, não genérico)
- [ ] Imagens abaixo do fold têm loading="lazy"
- [ ] srcset para responsividade (não mesma imagem em todos os tamanhos)
Diagnóstico: [Imagens sem alt, sem WebP, sem dimensões]

---

# FASE 6 — SINAIS DE AUTORIDADE E E-E-A-T

## 6.1 Expertise (peso: 3 pts)
- [ ] Autor identificado em artigos (nome real, bio, foto)
- [ ] Author schema com sameAs linkando LinkedIn ou site pessoal
- [ ] Conteúdo cita fontes externas confiáveis

## 6.2 Experience (peso: 3 pts)
- [ ] Depoimentos reais com nome, cargo e foto (não genéricos)
- [ ] Cases ou resultados com números verificáveis
- [ ] Data de publicação e atualização visível em artigos

## 6.3 Authoritativeness (peso: 3 pts)
- [ ] Google Business Profile criado e linkado ao site
- [ ] NAP (Nome, Endereço, Telefone) consistente em todas as fontes externas
- [ ] Backlinks de domínios relevantes ao nicho

## 6.4 Trustworthiness (peso: 3 pts)
- [ ] HTTPS ativo e sem mixed content
- [ ] Política de Privacidade e Termos de Uso presentes
- [ ] Email de contato visível (não apenas formulário)
- [ ] Endereço físico ou CNPJ visível (para negócios locais)

---

# FASE 7 — SEO MULTILÍNGUE (aplicar apenas se o site tem múltiplos idiomas)

## 7.1 Hreflang (peso: 4 pts)
- [ ] Tags hreflang presentes em TODAS as páginas (não apenas homepage)
- [ ] Hreflang inclui x-default
- [ ] Hreflang é recíproco (página EN aponta para PT que aponta para EN)
- [ ] URLs por idioma são consistentes (/en/, ?lang=en ou subdomínio)
Diagnóstico:

---

# FASE 8 — JORNADA DO LEAD (análise de funil orgânico)

Para cada etapa, descreva o estado atual e o gap:

## Descoberta
- Query alvo: [qual busca traz o lead a esta página?]
- Snippet atual no Google é atrativo? O title provoca clique?
- A intenção da query (informacional / navegacional / comercial / transacional) bate com o conteúdo?

## Ativação (primeiros 5 segundos)
- O H1 confirma o que o usuário buscou?
- Há uma proposta de valor clara above-the-fold?
- O CTA principal está visível sem scroll?

## Engajamento
- O conteúdo responde completamente à dúvida ou deixa lacunas?
- Há links para o próximo passo na jornada?
- O tempo de permanência provável é alto ou baixo?

## Conversão
- A URL da página de conversão é semântica? (/contato, /orcamento, /comprar)
- O formulário ou CTA tem atrito desnecessário? (campos demais, etapas demais)
- Existe prova social próxima ao CTA? (depoimento, número de clientes, garantia)

---

# FASE 9 — SCORE FINAL

## Tabela de Pontuação

| Categoria                        | Peso | Nota (0–10) | Pontos |
|----------------------------------|------|-------------|--------|
| 1. Rastreabilidade e Indexação   | 14   |             |        |
| 2. Dados Estruturados            | 12   |             |        |
| 3. Meta Tags e On-Page           | 6    |             |        |
| 4. Internal Linking              | 12   |             |        |
| 5. Performance / Core Web Vitals | 14   |             |        |
| 6. E-E-A-T e Autoridade          | 12   |             |        |
| 7. SEO Multilíngue               | 4*   |             |        |
| 8. Jornada do Lead               | 16   |             |        |
| **TOTAL**                        | **90** |           |        |

*Remover se site for monolíngue e redistribuir 4 pts para Internal Linking.

**Score final = (soma dos pontos / peso total) × 100**

Faixas:
- 85–100 → Excelente. Foco em backlinks e autoridade
- 70–84 → Bom. Gaps pontuais, corrija os altos primeiro
- 55–69 → Médio. Problemas estruturais impactando tráfego
- 40–54 → Crítico. Refatoração necessária antes de investir em tráfego
- < 40  → Emergência técnica. O site está ativamente perdendo posições

---

# FASE 10 — PLANO DE AÇÃO PRIORIZADO

## Quick Wins (implementar em < 1 dia, impacto em 1–4 semanas)
Liste no formato:
AÇÃO: [o que fazer]
ARQUIVO/LOCAL: [onde exatamente]
IMPACTO ESPERADO: [o que muda no Google]

## Melhorias Estruturais (1–4 semanas, impacto em 2–3 meses)
Liste no mesmo formato acima.

## Estratégia de Conteúdo (contínuo, impacto em 3–6 meses)
- Top 3 clusters de conteúdo que faltam para cobrir a jornada completa do lead
- Top 5 keywords bottom-of-funnel que o site NÃO está rankeando mas deveria

---

# INSTRUÇÃO DE EXECUÇÃO

1. Analise cada item sequencialmente — não pule fases
2. Para cada problema, cite arquivo, linha ou URL exata
3. Se um elemento está ausente, diga explicitamente "AUSENTE"
4. Se estiver parcialmente implementado, diga "PARCIAL" e descreva o gap
5. Não normalize problemas — se é crítico, diga que é crítico
6. Ao final, entregue o score numérico com justificativa item a item
7. O plano de ação deve ser executável por um dev ou redator sem ambiguidade
