export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  views: string;
  featured: boolean;
  image?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Como Atrair Mais Clientes para Seu Restaurante Usando o Google",
    slug: "atrair-clientes-restaurante-google",
    excerpt: "Descubra as estratégias de SEO local e Google Ads que estão fazendo restaurantes aumentarem em 60% o movimento. Guia completo com exemplos práticos.",
    content: `
      <h2>Por que o Google é Essencial para Restaurantes?</h2>
      <p>Em 2025, <strong>93% dos consumidores</strong> pesquisam restaurantes online antes de decidir onde comer. Se seu restaurante não aparecer no Google, você está perdendo clientes para a concorrência.</p>
      
      <h2>Estratégia 1: Google Meu Negócio Otimizado</h2>
      <p>O Google Meu Negócio é sua vitrine digital gratuita. Restaurantes com perfil completo recebem 70% mais ligações e visitas.</p>
      <ul>
        <li>Mantenha informações sempre atualizadas (horário, telefone, endereço)</li>
        <li>Adicione fotos profissionais dos pratos e ambiente</li>
        <li>Responda todas as avaliações de forma profissional</li>
        <li>Publique posts semanais com novidades e promoções</li>
      </ul>

      <h2>Estratégia 2: SEO Local para Restaurantes</h2>
      <p>Apareça quando clientes pesquisam "restaurante perto de mim" ou "melhor pizza [sua cidade]".</p>
      <ul>
        <li>Otimize para palavras-chave locais: "restaurante italiano São Paulo"</li>
        <li>Crie páginas específicas para cada localização se tiver filiais</li>
        <li>Use schema markup para restaurantes</li>
        <li>Consiga menções em sites locais e blogs de gastronomia</li>
      </ul>

      <h2>Estratégia 3: Google Ads para Restaurantes</h2>
      <p>Anúncios bem configurados podem aumentar o movimento em até 60% no primeiro mês.</p>
      <ul>
        <li>Foque em campanhas de localização</li>
        <li>Use extensões de local e call-out</li>
        <li>Anuncie promoções e pratos especiais</li>
        <li>Configure horários estratégicos (almoço e jantar)</li>
      </ul>

      <h2>Caso de Sucesso Real</h2>
      <p>A Pizzaria Bella Vista, cliente da IAC Marketing, aumentou o movimento em 80% em 3 meses aplicando essas estratégias. O segredo foi focar em SEO local + Google Ads direcionados.</p>

      <h2>Próximos Passos</h2>
      <p>Quer implementar essas estratégias no seu restaurante? Nossa equipe especializada em marketing para restaurantes pode colocar seu negócio no topo do Google.</p>
    `,
    category: "Restaurantes",
    tags: ["SEO Local", "Google Ads", "Google Meu Negócio", "Marketing para Restaurantes"],
    author: "IAC Marketing Digital",
    date: "15 Jan 2025",
    readTime: "8 min",
    views: "2.4k",
    featured: true,
    seoTitle: "Como Atrair Clientes para Restaurante no Google | Guia Completo 2025",
    seoDescription: "Estratégias comprovadas de SEO local e Google Ads para restaurantes. Aumente seu movimento em 60% com técnicas que realmente funcionam."
  },
  {
    id: 2,
    title: "Por Que Seu Petshop Precisa de um Site em 2025",
    slug: "petshop-precisa-site-2025",
    excerpt: "O mercado pet está em alta, mas sem presença digital você perde clientes. Veja como um site profissional aumenta vendas e fideliza clientes.",
    content: `
      <h2>O Boom do Mercado Pet Digital</h2>
      <p>O mercado pet brasileiro movimenta mais de R$ 60 bilhões anuais e <strong>78% dos tutores pesquisam serviços pet online</strong> antes de contratar.</p>
      
      <h2>5 Razões para Ter um Site Profissional</h2>
      
      <h3>1. Credibilidade e Confiança</h3>
      <p>Tutores confiam mais em petshops com presença digital profissional. Um site bem feito transmite segurança e profissionalismo.</p>
      
      <h3>2. Agendamento Online 24h</h3>
      <p>Permita que clientes agendem banho e tosa, consultas veterinárias e outros serviços a qualquer hora.</p>
      
      <h3>3. Vitrine de Produtos e Serviços</h3>
      <p>Mostre todos os seus serviços, produtos, preços e promoções de forma organizada e atrativa.</p>
      
      <h3>4. Marketing Digital Eficaz</h3>
      <p>Com um site, você pode implementar estratégias de SEO, Google Ads e redes sociais que realmente convertem.</p>
      
      <h3>5. Relacionamento com Clientes</h3>
      <p>Blog com dicas pet, newsletter e área do cliente criam relacionamento duradouro.</p>

      <h2>Funcionalidades Essenciais</h2>
      <ul>
        <li>Sistema de agendamento online</li>
        <li>Catálogo de produtos com preços</li>
        <li>Área do cliente com histórico</li>
        <li>Blog com dicas de cuidados pet</li>
        <li>Integração com WhatsApp</li>
        <li>Otimização para mobile</li>
      </ul>

      <h2>ROI Comprovado</h2>
      <p>Petshops com site profissional vendem em média 40% mais e têm custo de aquisição de cliente 50% menor.</p>

      <h2>Case de Sucesso</h2>
      <p>O Pet Center Amigo Fiel dobrou o faturamento em 6 meses após lançar seu site com agendamento online e estratégias de SEO local.</p>
    `,
    category: "Petshops",
    tags: ["Sites para Petshop", "Marketing Pet", "Agendamento Online", "SEO para Petshop"],
    author: "IAC Marketing Digital",
    date: "12 Jan 2025",
    readTime: "6 min",
    views: "1.8k",
    featured: true,
    seoTitle: "Site para Petshop: Por Que é Essencial em 2025 | IAC Marketing",
    seoDescription: "Descubra por que petshops precisam de site profissional. Aumente vendas, facilite agendamentos e conquiste mais clientes com presença digital."
  },
  {
    id: 3,
    title: "Delivery Próprio vs Aplicativos: Como Reduzir Taxas e Aumentar Lucro",
    slug: "delivery-proprio-vs-aplicativos",
    excerpt: "Compare os custos, vantagens e estratégias para criar seu próprio sistema de delivery. Economia média de 25% nas comissões mensais.",
    content: `
      <h2>A Realidade dos Aplicativos de Delivery</h2>
      <p>Aplicativos como iFood, Uber Eats e Rappi cobram entre 15% a 35% de comissão por pedido. Para um restaurante que fatura R$ 50.000/mês em delivery, isso representa até R$ 17.500 em taxas!</p>
      
      <h2>Vantagens do Delivery Próprio</h2>
      
      <h3>💰 Economia Real</h3>
      <ul>
        <li>Zero comissão por pedido</li>
        <li>Controle total dos preços</li>
        <li>Margem de lucro preservada</li>
        <li>ROI do sistema em 3-6 meses</li>
      </ul>
      
      <h3>🎯 Relacionamento Direto</h3>
      <ul>
        <li>Base de clientes própria</li>
        <li>Comunicação direta via WhatsApp</li>
        <li>Fidelização mais eficaz</li>
        <li>Dados dos clientes para remarketing</li>
      </ul>
      
      <h3>⚡ Flexibilidade Total</h3>
      <ul>
        <li>Cardápio sempre atualizado</li>
        <li>Promoções personalizadas</li>
        <li>Controle de horários e áreas</li>
        <li>Integração com sistema interno</li>
      </ul>

      <h2>Como Implementar Delivery Próprio</h2>
      
      <h3>1. Sistema de Pedidos Online</h3>
      <p>Site com cardápio digital, carrinho de compras e checkout simplificado. Integração com WhatsApp para confirmação.</p>
      
      <h3>2. Logística de Entrega</h3>
      <p>Equipe própria ou parcerias com motoboys. Rastreamento em tempo real via WhatsApp.</p>
      
      <h3>3. Marketing Digital</h3>
      <p>SEO local, Google Ads, redes sociais e remarketing para atrair pedidos diretos.</p>

      <h2>Estratégia Híbrida: O Melhor dos Dois Mundos</h2>
      <p>Muitos restaurantes usam aplicativos para aquisição inicial e migram gradualmente os clientes para o delivery próprio com incentivos:</p>
      <ul>
        <li>Desconto exclusivo no delivery próprio</li>
        <li>Programa de fidelidade</li>
        <li>Atendimento personalizado</li>
        <li>Promoções exclusivas</li>
      </ul>

      <h2>Case Real: Hamburgueria Urban</h2>
      <p>Reduziu dependência dos aplicativos de 90% para 40% em 8 meses. Economia mensal de R$ 8.000 em comissões. ROI do sistema próprio em 4 meses.</p>

      <h2>Investimento vs Retorno</h2>
      <p>Desenvolvimento de sistema de delivery próprio: R$ 3.000 - R$ 8.000<br>
      Economia mensal em comissões: R$ 2.000 - R$ 15.000<br>
      <strong>Payback: 1 a 4 meses</strong></p>
    `,
    category: "Delivery",
    tags: ["Delivery Próprio", "Sistema de Pedidos", "Redução de Custos", "Marketing para Delivery"],
    author: "IAC Marketing Digital",
    date: "10 Jan 2025",
    readTime: "10 min",
    views: "3.1k",
    featured: true,
    seoTitle: "Delivery Próprio vs Aplicativos: Como Economizar 25% em Comissões",
    seoDescription: "Compare custos e benefícios do delivery próprio vs aplicativos. Estratégias para reduzir taxas e aumentar lucro do seu restaurante."
  },
  {
    id: 4,
    title: "Google Ads ou SEO: O Que Funciona Melhor para Clínicas Locais",
    slug: "google-ads-seo-clinicas",
    excerpt: "Análise completa das duas estratégias mais eficazes para atrair pacientes. Quando usar cada uma e como combinar para máximos resultados.",
    content: `
      <h2>Google Ads vs SEO: Qual Escolher?</h2>
      <p>Para clínicas médicas e odontológicas, tanto Google Ads quanto SEO são fundamentais. A questão não é escolher um, mas saber quando usar cada estratégia.</p>
      
      <h2>Google Ads para Clínicas</h2>
      
      <h3>✅ Vantagens</h3>
      <ul>
        <li>Resultados imediatos (mesma semana)</li>
        <li>Controle total do investimento</li>
        <li>Segmentação por localização precisa</li>
        <li>Métricas detalhadas de conversão</li>
      </ul>
      
      <h3>⚠️ Considerações</h3>
      <ul>
        <li>Custo contínuo por clique</li>
        <li>Concorrência alta em algumas especialidades</li>
        <li>Requer gestão constante</li>
        <li>Pausa o investimento = pausa os resultados</li>
      </ul>
      
      <h3>💰 Investimento Médio</h3>
      <p>R$ 1.500 - R$ 5.000/mês dependendo da especialidade e concorrência local.</p>

      <h2>SEO para Clínicas</h2>
      
      <h3>✅ Vantagens</h3>
      <ul>
        <li>Tráfego orgânico contínuo</li>
        <li>Custo menor a longo prazo</li>
        <li>Credibilidade e autoridade</li>
        <li>Resultados duradouros</li>
      </ul>
      
      <h3>⚠️ Considerações</h3>
      <ul>
        <li>Resultados em 3-6 meses</li>
        <li>Requer criação de conteúdo constante</li>
        <li>Algoritmos do Google mudam</li>
        <li>Competição orgânica intensa</li>
      </ul>

      <h2>Estratégia Combinada: O Ideal para Clínicas</h2>
      <p>A melhor estratégia combina ambas as ferramentas de forma complementar:</p>
      
      <h3>Fase 1: Lançamento (Meses 1-3)</h3>
      <ul>
        <li>70% Google Ads - resultados imediatos</li>
        <li>30% SEO - construção de base</li>
      </ul>
      
      <h3>Fase 2: Crescimento (Meses 4-12)</h3>
      <ul>
        <li>50% Google Ads - manutenção</li>
        <li>50% SEO - resultados orgânicos crescendo</li>
      </ul>
      
      <h3>Fase 3: Consolidação (12+ meses)</h3>
      <ul>
        <li>30% Google Ads - nichos específicos</li>
        <li>70% SEO - domínio orgânico estabelecido</li>
      </ul>

      <h2>Palavras-Chave Estratégicas para Clínicas</h2>
      
      <h3>Alto Volume + Intenção de Compra</h3>
      <ul>
        <li>"dentista perto de mim"</li>
        <li>"clínica médica [sua cidade]"</li>
        <li>"consulta médica urgente"</li>
        <li>"implante dentário [região]"</li>
      </ul>

      <h2>Case de Sucesso: Clínica Odontológica Dr. Silva</h2>
      <p><strong>Situação inicial:</strong> Dependia apenas de indicações<br>
      <strong>Estratégia:</strong> Google Ads + SEO local combinados<br>
      <strong>Resultados em 12 meses:</strong></p>
      <ul>
        <li>300% mais agendamentos online</li>
        <li>45% dos novos pacientes via digital</li>
        <li>ROI de 4:1 no investimento em marketing</li>
      </ul>

      <h2>Como Medir o Sucesso</h2>
      <h3>Métricas Google Ads</h3>
      <ul>
        <li>Custo por Lead (CPL)</li>
        <li>Taxa de conversão</li>
        <li>Retorno sobre investimento (ROI)</li>
      </ul>
      
      <h3>Métricas SEO</h3>
      <ul>
        <li>Posição nas buscas locais</li>
        <li>Tráfego orgânico</li>
        <li>Conversões orgânicas</li>
      </ul>
    `,
    category: "Clínicas",
    tags: ["Google Ads", "SEO", "Marketing para Clínicas", "Aquisição de Pacientes"],
    author: "IAC Marketing Digital",
    date: "8 Jan 2025",
    readTime: "7 min",
    views: "1.5k",
    featured: false,
    seoTitle: "Google Ads vs SEO para Clínicas: Qual Gera Mais Pacientes?",
    seoDescription: "Análise completa de Google Ads vs SEO para clínicas médicas e odontológicas. Estratégias para atrair mais pacientes e otimizar investimento."
  },
  {
    id: 5,
    title: "5 Erros que Fazem Pequenas Empresas Perderem Clientes Online",
    slug: "erros-pequenas-empresas-online",
    excerpt: "Identifique e corrija os principais erros que afastam clientes do seu negócio. Soluções simples que aumentam conversões.",
    content: `
      <h2>Os Erros Mais Comuns (e Caros) das Pequenas Empresas</h2>
      <p>Estudos mostram que pequenas empresas perdem em média 40% dos clientes potenciais por erros básicos na presença digital. Vamos corrigir isso!</p>
      
      <h2>Erro #1: Site Não Funciona no Celular</h2>
      <p><strong>O problema:</strong> 73% das buscas são mobile, mas muitos sites não funcionam bem no celular.</p>
      
      <h3>Como identificar:</h3>
      <ul>
        <li>Textos muito pequenos para ler</li>
        <li>Botões difíceis de clicar</li>
        <li>Imagens que não carregam</li>
        <li>Menu confuso no mobile</li>
      </ul>
      
      <h3>✅ Solução:</h3>
      <p>Design responsivo obrigatório. Priorize mobile-first e teste sempre no celular.</p>

      <h2>Erro #2: Informações de Contato Escondidas</h2>
      <p><strong>O problema:</strong> Cliente interessado não consegue te encontrar facilmente.</p>
      
      <h3>Como corrigir:</h3>
      <ul>
        <li>Telefone visível no cabeçalho</li>
        <li>WhatsApp com botão destacado</li>
        <li>Endereço completo no rodapé</li>
        <li>Página de contato detalhada</li>
      </ul>

      <h2>Erro #3: Site Lento Demais</h2>
      <p><strong>A realidade:</strong> 53% dos usuários abandonam sites que demoram mais de 3 segundos para carregar.</p>
      
      <h3>Principais causas:</h3>
      <ul>
        <li>Imagens muito pesadas</li>
        <li>Muitos plugins desnecessários</li>
        <li>Hospedagem de baixa qualidade</li>
        <li>Código mal otimizado</li>
      </ul>
      
      <h3>✅ Soluções:</h3>
      <ul>
        <li>Comprimir todas as imagens</li>
        <li>Usar CDN para acelerar carregamento</li>
        <li>Escolher hospedagem de qualidade</li>
        <li>Otimizar código e banco de dados</li>
      </ul>

      <h2>Erro #4: Não Aparecer no Google Local</h2>
      <p><strong>O impacto:</strong> 76% das pessoas que fazem busca local visitam a empresa no mesmo dia.</p>
      
      <h3>Como corrigir:</h3>
      <ul>
        <li>Criar/otimizar Google Meu Negócio</li>
        <li>Manter informações sempre atualizadas</li>
        <li>Coletar avaliações de clientes</li>
        <li>Publicar fotos regularmente</li>
      </ul>

      <h2>Erro #5: Site Sem Call-to-Action (CTA) Claro</h2>
      <p><strong>O problema:</strong> Cliente visita o site, gosta, mas não sabe o próximo passo.</p>
      
      <h3>CTAs que funcionam:</h3>
      <ul>
        <li>"Solicite seu orçamento grátis"</li>
        <li>"Agende sua consulta agora"</li>
        <li>"Fale conosco pelo WhatsApp"</li>
        <li>"Ligue agora: (11) 9xxxx-xxxx"</li>
      </ul>
      
      <h3>Onde colocar:</h3>
      <ul>
        <li>Cabeçalho do site (sempre visível)</li>
        <li>Final de cada seção importante</li>
        <li>Botão flutuante no canto da tela</li>
        <li>Rodapé com destaque</li>
      </ul>

      <h2>Bônus: Checklist de Verificação</h2>
      <h3>✅ Seu site passa no teste?</h3>
      <ul>
        <li>[ ] Funciona perfeitamente no celular</li>
        <li>[ ] Carrega em menos de 3 segundos</li>
        <li>[ ] Telefone/WhatsApp visível</li>
        <li>[ ] Google Meu Negócio atualizado</li>
        <li>[ ] CTAs claros em todas as páginas</li>
        <li>[ ] Informações de contato completas</li>
        <li>[ ] Design profissional e moderno</li>
      </ul>

      <h2>O Custo de Não Corrigir</h2>
      <p>Uma pequena empresa que perde 100 clientes/mês por esses erros, com ticket médio de R$ 200, deixa de faturar R$ 240.000 por ano!</p>

      <h2>Case de Recuperação</h2>
      <p><strong>Loja de Materiais de Construção Santos:</strong><br>
      Após corrigir esses 5 erros básicos:<br>
      ✅ +180% em conversões online<br>
      ✅ +65% em ligações diretas<br>
      ✅ +40% no faturamento mensal</p>
    `,
    category: "Pequenas Empresas",
    tags: ["Erros Comuns", "Otimização Web", "Conversão", "UX"],
    author: "IAC Marketing Digital",
    date: "6 Jan 2025",
    readTime: "5 min",
    views: "2.0k",
    featured: false,
    seoTitle: "5 Erros que Fazem Pequenas Empresas Perderem Clientes Online",
    seoDescription: "Descubra os 5 erros mais comuns que fazem pequenas empresas perderem clientes online. Soluções práticas para aumentar conversões."
  }
];

export const categories = [
  { name: "Restaurantes", count: 12, color: "orange", slug: "restaurantes" },
  { name: "Petshops", count: 8, color: "pink", slug: "petshops" },
  { name: "Clínicas", count: 10, color: "blue", slug: "clinicas" },
  { name: "SEO Local", count: 15, color: "green", slug: "seo-local" },
  { name: "Google Ads", count: 9, color: "red", slug: "google-ads" },
  { name: "Redes Sociais", count: 11, color: "purple", slug: "redes-sociais" },
  { name: "Delivery", count: 6, color: "yellow", slug: "delivery" },
  { name: "Pequenas Empresas", count: 14, color: "gray", slug: "pequenas-empresas" }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getBlogPostsByCategory = (category: string): BlogPost[] => {
  if (category === 'all') return blogPosts;
  return blogPosts.filter(post => 
    post.category.toLowerCase() === category.toLowerCase()
  );
};

export const searchBlogPosts = (query: string): BlogPost[] => {
  const lowercaseQuery = query.toLowerCase();
  return blogPosts.filter(post => 
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.category.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter(post => post.featured);
};

export const getRecentPosts = (limit: number = 5): BlogPost[] => {
  return blogPosts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};