export type Locale = 'pt' | 'en' | 'es' | 'fr';

export const translations: Record<Locale, Record<string, string>> = {
  pt: {
    // Nav
    'nav.home': 'Início',
    'nav.services': 'Serviços',
    'nav.blog': 'Blog',
    'nav.quiz': 'Quiz de Maturidade Digital',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.cta': 'Site no Ar Hoje',
    'nav.mobileCta': 'Fale Comigo!',

    // Hero
    'hero.badge': '⚡ SITE NO AR EM 1 DIA',
    'hero.guaranteed': '✓ Garantido',
    'hero.title1': 'Seu Site Profissional',
    'hero.title2': 'Pronto em Até 24 Horas',
    'hero.subtitle': 'Moderno, Rápido e Focado em Resultados',
    'hero.cta': 'Quero Meu Site em 24h',
    'hero.delivery': 'Entrega',
    'hero.sitesCreated': 'Sites Criados',
    'hero.countries': 'Países',
    'hero.deliveryTime': '1 DIA',

    // Info Card
    'info.delivery24h': 'ENTREGA EM 24H',
    'info.howPossible': 'Como é Possível?',
    'info.methodology': 'Metodologia exclusiva + equipe especializada = seu site no ar hoje mesmo!',
    'info.agile': 'Processo Ágil',
    'info.quality': 'Qualidade Garantida',
    'info.responsive': 'Responsivo',
    'info.conversion': 'Alta Conversão',

    // Diferencial
    'diff.title': 'Por Que Criar Seu Site com a IAC?',
    'diff.subtitle': 'Sites profissionais que geram resultados reais para o seu negócio. Design moderno, carregamento rápido e estrutura pensada para converter visitantes em clientes — tudo pronto em até 24 horas.',
    'diff.card1.title': 'Entrega em Até 24 Horas',
    'diff.card1.desc': 'Metodologia exclusiva que permite criar seu site completo em tempo recorde, sem comprometer a qualidade ou funcionalidade.',
    'diff.card2.title': 'Feito para Vender',
    'diff.card2.desc': 'Cada elemento do seu site é pensado para gerar resultados: botões de ação, formulários de contato e estrutura que converte.',
    'diff.card3.title': 'Design Profissional e Responsivo',
    'diff.card3.desc': 'Seu site perfeito em qualquer tela — celular, tablet ou desktop. Visual moderno que transmite credibilidade e confiança.',
    'diff.cta.title': '🚀 Seu Negócio Merece um Site Profissional',
    'diff.cta.desc': 'Pare de perder clientes por não ter presença online. Criamos seu site completo, com design exclusivo e pronto para vender — tudo em até 24 horas.',
    'diff.cta.button': 'Quero Meu Site Hoje',

    // Services
    'services.title': 'Serviços que',
    'services.titleHighlight': 'Potencializam Seu Site',
    'services.subtitle': 'Além do site, oferecemos tudo que seu negócio precisa para atrair mais clientes e vender mais online',
    'services.traffic': 'Tráfego Pago',
    'services.gmb': 'Google Meu Negócio',
    'services.media': 'Produção de Mídia e Conteúdo',
    'services.sites': 'Criação de Sites',

    // About
    'about.title': 'Expertise',
    'about.titleHighlight': 'Internacional',
    'about.delivered': 'Sites Entregues',
    'about.fastResults': 'Resultados Rápidos',
    'about.fastResultsDesc': 'Sites entregues em 1 dia',
    'about.globalService': 'Atendimento Global',
    'about.globalServiceDesc': '4 países atendidos',
    'about.sitesCreated': '200+ Sites Criados',
    'about.sitesCreatedDesc': 'Alta taxa de conversão',
    'about.delivery24h': 'Entrega em 24h',
    'about.delivery24hDesc': 'Metodologia exclusiva',

    // Testimonials
    'testimonials.title': 'Resultados Comprovados por',
    'testimonials.titleHighlight': 'Clientes Reais',
    'testimonials.subtitle': 'Depoimentos reais sobre a entrega em 1 dia',

    // FAQ
    'faq.title': 'Perguntas',
    'faq.titleHighlight': 'Frequentes',
    'faq.subtitle': 'Tire suas dúvidas sobre nossos serviços de criação de sites e marketing digital',

    // Footer
    'footer.desc': 'Transformando negócios através de sites profissionais entregues em 1 dia. Presença internacional com foco em resultados rápidos.',
    'footer.services': 'Serviços',
    'footer.sites1day': 'Sites em 1 Dia',
    'footer.paidTraffic': 'Tráfego Pago',
    'footer.mediaProduction': 'Produção de Mídia',
    'footer.digitalConsulting': 'Consultoria Digital',
    'footer.contact': 'Contato',
    'footer.delivery24h': 'Entrega em 24h',
    'footer.internationalService': 'Atendimento Internacional',
    'footer.fullSupport': 'Suporte Completo',
    'footer.copyright': '© 2025 IAC Marketing. Todos os direitos reservados. Sites profissionais entregues em 1 dia.',
    'footer.requestProposal': 'Solicitar Proposta',

    // WhatsApp
    'whatsapp.message': 'Olá, gostaria de um orçamento.',

    // Contact Form
    'contact.title': 'Solicitar Proposta',

    // Serviços
    'services.subtitle.long': 'Criamos sites profissionais para restaurantes, petshops, delivery, clínicas, consultórios e lojas de bairro. Coloque seu site no ar hoje mesmo e potencialize seus resultados com Google Ads, Meta Ads, Google Meu Negócio e produção de conteúdo. Com mais de 200 projetos realizados, desenvolvemos soluções personalizadas que geram resultados reais para o seu negócio.',
    
    // Blog
    'blog.section1.title': 'Por Que Seu Negócio Precisa de um Site Profissional?',
    'blog.credibility': 'Credibilidade Instantânea: Um site profissional transmite confiança aos seus clientes. Quando alguém pesquisa seu negócio no Google, ter um site bem estruturado faz toda a diferença na decisão de compra. Estudos mostram que 75% dos consumidores julgam a credibilidade de uma empresa baseado no design do seu site.',
    'blog.visibility': 'Visibilidade Online 24/7: Seu site trabalha para você mesmo quando você está dormindo. Clientes podem encontrar informações sobre seus serviços, fazer pedidos online, agendar consultas e entrar em contato a qualquer hora do dia. Isso significa mais vendas e menos trabalho manual para você.',
    'blog.compete': 'Competir com Grandes Empresas: Ter um site profissional coloca seu pequeno negócio no mesmo nível das grandes empresas. Seus clientes não vão perceber que você é uma empresa menor quando tiver uma presença digital forte e bem estruturada.',
    'blog.findability': 'Facilitar Encontrabilidade: Com um site bem estruturado e presença digital ativa, seus clientes da região vão te encontrar mais facilmente no Google quando pesquisarem por serviços como os seus. Isso significa mais clientes qualificados entrando em contato.',
  },

  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.quiz': 'Digital Maturity Quiz',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cta': 'Get Your Site Today',
    'nav.mobileCta': 'Contact Us!',

    'hero.badge': '⚡ WEBSITE LIVE IN 1 DAY',
    'hero.guaranteed': '✓ Guaranteed',
    'hero.title1': 'Your Professional Website',
    'hero.title2': 'Ready in Just 24 Hours',
    'hero.subtitle': 'Modern, Fast & Results-Driven',
    'hero.cta': 'I Want My Site in 24h',
    'hero.delivery': 'Delivery',
    'hero.sitesCreated': 'Sites Created',
    'hero.countries': 'Countries',
    'hero.deliveryTime': '1 DAY',

    'info.delivery24h': 'DELIVERY IN 24H',
    'info.howPossible': 'How Is It Possible?',
    'info.methodology': 'Exclusive methodology + specialized team = your site live today!',
    'info.agile': 'Agile Process',
    'info.quality': 'Guaranteed Quality',
    'info.responsive': 'Responsive',
    'info.conversion': 'High Conversion',

    'diff.title': 'Why Build Your Site with IAC?',
    'diff.subtitle': 'Professional websites that generate real results for your business. Modern design, fast loading, and conversion-focused structure — all ready in 24 hours.',
    'diff.card1.title': 'Delivery in 24 Hours',
    'diff.card1.desc': 'Exclusive methodology that allows us to create your complete website in record time, without compromising quality.',
    'diff.card2.title': 'Built to Sell',
    'diff.card2.desc': 'Every element is designed to generate results: action buttons, contact forms, and conversion-focused structure.',
    'diff.card3.title': 'Professional & Responsive Design',
    'diff.card3.desc': 'Your site perfect on any screen — mobile, tablet, or desktop. Modern visuals that convey credibility and trust.',
    'diff.cta.title': '🚀 Your Business Deserves a Professional Website',
    'diff.cta.desc': 'Stop losing customers by not having an online presence. We create your complete site with exclusive design, ready to sell — all in 24 hours.',
    'diff.cta.button': 'I Want My Site Today',

    'services.title': 'Services that',
    'services.titleHighlight': 'Boost Your Site',
    'services.subtitle': 'Beyond the website, we offer everything your business needs to attract more customers and sell more online',
    'services.traffic': 'Paid Traffic',
    'services.gmb': 'Google My Business',
    'services.media': 'Media & Content Production',
    'services.sites': 'Website Creation',

    'about.title': 'International',
    'about.titleHighlight': 'Expertise',
    'about.delivered': 'Sites Delivered',
    'about.fastResults': 'Fast Results',
    'about.fastResultsDesc': 'Sites delivered in 1 day',
    'about.globalService': 'Global Service',
    'about.globalServiceDesc': '4 countries served',
    'about.sitesCreated': '200+ Sites Created',
    'about.sitesCreatedDesc': 'High conversion rate',
    'about.delivery24h': '24h Delivery',
    'about.delivery24hDesc': 'Exclusive methodology',

    'testimonials.title': 'Proven Results by',
    'testimonials.titleHighlight': 'Real Clients',
    'testimonials.subtitle': 'Real testimonials about our 1-day delivery',

    'faq.title': 'Frequently',
    'faq.titleHighlight': 'Asked Questions',
    'faq.subtitle': 'Get your questions answered about our website creation and digital marketing services',

    'footer.desc': 'Transforming businesses through professional websites delivered in 1 day. International presence focused on fast results.',
    'footer.services': 'Services',
    'footer.sites1day': 'Sites in 1 Day',
    'footer.paidTraffic': 'Paid Traffic',
    'footer.mediaProduction': 'Media Production',
    'footer.digitalConsulting': 'Digital Consulting',
    'footer.contact': 'Contact',
    'footer.delivery24h': '24h Delivery',
    'footer.internationalService': 'International Service',
    'footer.fullSupport': 'Full Support',
    'footer.copyright': '© 2025 IAC Marketing. All rights reserved. Professional websites delivered in 1 day.',
    'footer.requestProposal': 'Request Proposal',

    'whatsapp.message': 'Hello, I would like a quote.',

    'contact.title': 'Request a Proposal',

    // Services
    'services.subtitle.long': 'We create professional websites for restaurants, pet shops, delivery services, clinics, medical offices and neighborhood stores. Get your site live today and boost your results with Google Ads, Meta Ads, Google My Business and media production. With over 200 completed projects, we develop personalized solutions that generate real results for your business.',
    
    // Blog
    'blog.section1.title': 'Why Your Business Needs a Professional Website?',
    'blog.credibility': 'Instant Credibility: A professional website conveys trust to your customers. When someone searches for your business on Google, having a well-structured website makes all the difference in their purchase decision. Studies show that 75% of consumers judge a company\'s credibility based on website design.',
    'blog.visibility': 'Online Visibility 24/7: Your website works for you even when you\'re sleeping. Customers can find information about your services, place orders online, schedule appointments and contact you anytime. This means more sales and less manual work for you.',
    'blog.compete': 'Compete with Large Companies: Having a professional website puts your small business on the same level as large companies. Your customers won\'t notice you\'re a smaller company when you have a strong and well-structured digital presence.',
    'blog.findability': 'Improve Findability: With a well-structured website and active digital presence, your regional customers will find you more easily on Google when searching for services like yours. This means more qualified customers contacting you.',
  },

  es: {
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.blog': 'Blog',
    'nav.quiz': 'Quiz de Madurez Digital',
    'nav.about': 'Sobre',
    'nav.contact': 'Contacto',
    'nav.cta': 'Tu Web Hoy',
    'nav.mobileCta': '¡Hablemos!',

    'hero.badge': '⚡ WEB ONLINE EN 1 DÍA',
    'hero.guaranteed': '✓ Garantizado',
    'hero.title1': 'Tu Sitio Web Profesional',
    'hero.title2': 'Listo en Solo 24 Horas',
    'hero.subtitle': 'Moderno, Rápido y Enfocado en Resultados',
    'hero.cta': 'Quiero Mi Web en 24h',
    'hero.delivery': 'Entrega',
    'hero.sitesCreated': 'Sitios Creados',
    'hero.countries': 'Países',
    'hero.deliveryTime': '1 DÍA',

    'info.delivery24h': 'ENTREGA EN 24H',
    'info.howPossible': '¿Cómo Es Posible?',
    'info.methodology': '¡Metodología exclusiva + equipo especializado = tu web online hoy mismo!',
    'info.agile': 'Proceso Ágil',
    'info.quality': 'Calidad Garantizada',
    'info.responsive': 'Responsivo',
    'info.conversion': 'Alta Conversión',

    'diff.title': '¿Por Qué Crear Tu Web con IAC?',
    'diff.subtitle': 'Sitios web profesionales que generan resultados reales para tu negocio. Diseño moderno, carga rápida y estructura enfocada en conversión — todo listo en 24 horas.',
    'diff.card1.title': 'Entrega en 24 Horas',
    'diff.card1.desc': 'Metodología exclusiva que permite crear tu sitio web completo en tiempo récord, sin comprometer la calidad.',
    'diff.card2.title': 'Hecho para Vender',
    'diff.card2.desc': 'Cada elemento está diseñado para generar resultados: botones de acción, formularios de contacto y estructura que convierte.',
    'diff.card3.title': 'Diseño Profesional y Responsivo',
    'diff.card3.desc': 'Tu web perfecta en cualquier pantalla — móvil, tablet o escritorio. Visual moderno que transmite credibilidad.',
    'diff.cta.title': '🚀 Tu Negocio Merece un Sitio Web Profesional',
    'diff.cta.desc': 'Deja de perder clientes por no tener presencia online. Creamos tu web completa con diseño exclusivo — todo en 24 horas.',
    'diff.cta.button': 'Quiero Mi Web Hoy',

    'services.title': 'Servicios que',
    'services.titleHighlight': 'Potencian Tu Web',
    'services.subtitle': 'Además del sitio, ofrecemos todo lo que tu negocio necesita para atraer más clientes',
    'services.traffic': 'Tráfico Pago',
    'services.gmb': 'Google Mi Negocio',
    'services.media': 'Producción de Medios y Contenido',
    'services.sites': 'Creación de Sitios Web',

    'about.title': 'Experiencia',
    'about.titleHighlight': 'Internacional',
    'about.delivered': 'Sitios Entregados',
    'about.fastResults': 'Resultados Rápidos',
    'about.fastResultsDesc': 'Sitios entregados en 1 día',
    'about.globalService': 'Servicio Global',
    'about.globalServiceDesc': '4 países atendidos',
    'about.sitesCreated': '200+ Sitios Creados',
    'about.sitesCreatedDesc': 'Alta tasa de conversión',
    'about.delivery24h': 'Entrega en 24h',
    'about.delivery24hDesc': 'Metodología exclusiva',

    'testimonials.title': 'Resultados Comprobados por',
    'testimonials.titleHighlight': 'Clientes Reales',
    'testimonials.subtitle': 'Testimonios reales sobre nuestra entrega en 1 día',

    'faq.title': 'Preguntas',
    'faq.titleHighlight': 'Frecuentes',
    'faq.subtitle': 'Resuelve tus dudas sobre nuestros servicios de creación de sitios web y marketing digital',

    'footer.desc': 'Transformando negocios a través de sitios web profesionales entregados en 1 día. Presencia internacional con enfoque en resultados rápidos.',
    'footer.services': 'Servicios',
    'footer.sites1day': 'Sitios en 1 Día',
    'footer.paidTraffic': 'Tráfico Pago',
    'footer.mediaProduction': 'Producción de Medios',
    'footer.digitalConsulting': 'Consultoría Digital',
    'footer.contact': 'Contacto',
    'footer.delivery24h': 'Entrega en 24h',
    'footer.internationalService': 'Servicio Internacional',
    'footer.fullSupport': 'Soporte Completo',
    'footer.copyright': '© 2025 IAC Marketing. Todos los derechos reservados. Sitios web profesionales en 1 día.',
    'footer.requestProposal': 'Solicitar Propuesta',

    'whatsapp.message': 'Hola, me gustaría un presupuesto.',

    'contact.title': 'Solicitar Propuesta',

    // Services
    'services.subtitle.long': 'Creamos sitios web profesionales para restaurantes, tiendas de mascotas, servicios de entrega, clínicas, consultorios y tiendas de barrio. Pon tu sitio en línea hoy y potencia tus resultados con Google Ads, Meta Ads, Google Mi Negocio y producción de contenido. Con más de 200 proyectos realizados, desarrollamos soluciones personalizadas que generan resultados reales para tu negocio.',
    
    // Blog
    'blog.section1.title': '¿Por Qué Tu Negocio Necesita un Sitio Web Profesional?',
    'blog.credibility': 'Credibilidad Instantánea: Un sitio web profesional transmite confianza a tus clientes. Cuando alguien busca tu negocio en Google, tener un sitio bien estructurado hace toda la diferencia en la decisión de compra. Los estudios muestran que el 75% de los consumidores juzgan la credibilidad de una empresa en función del diseño de su sitio web.',
    'blog.visibility': 'Visibilidad en Línea 24/7: Tu sitio web trabaja para ti incluso cuando estás durmiendo. Los clientes pueden encontrar información sobre tus servicios, realizar pedidos en línea, agendar consultas y contactarte en cualquier momento. Esto significa más ventas y menos trabajo manual para ti.',
    'blog.compete': 'Competir con Grandes Empresas: Tener un sitio web profesional coloca tu pequeño negocio al mismo nivel que las grandes empresas. Tus clientes no notarán que eres una empresa más pequeña cuando tengas una presencia digital fuerte y bien estructurada.',
    'blog.findability': 'Mejorar la Encontrabilidad: Con un sitio web bien estructurado y presencia digital activa, tus clientes de la región te encontrarán más fácilmente en Google cuando busquen servicios como los tuyos. Esto significa más clientes calificados contactándote.',
  },

  fr: {
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.quiz': 'Quiz de Maturité Digitale',
    'nav.about': 'À Propos',
    'nav.contact': 'Contact',
    'nav.cta': 'Votre Site Aujourd\'hui',
    'nav.mobileCta': 'Contactez-nous !',

    'hero.badge': '⚡ SITE EN LIGNE EN 1 JOUR',
    'hero.guaranteed': '✓ Garanti',
    'hero.title1': 'Votre Site Web Professionnel',
    'hero.title2': 'Prêt en Seulement 24 Heures',
    'hero.subtitle': 'Moderne, Rapide et Axé sur les Résultats',
    'hero.cta': 'Je Veux Mon Site en 24h',
    'hero.delivery': 'Livraison',
    'hero.sitesCreated': 'Sites Créés',
    'hero.countries': 'Pays',
    'hero.deliveryTime': '1 JOUR',

    'info.delivery24h': 'LIVRAISON EN 24H',
    'info.howPossible': 'Comment Est-ce Possible ?',
    'info.methodology': 'Méthodologie exclusive + équipe spécialisée = votre site en ligne aujourd\'hui !',
    'info.agile': 'Processus Agile',
    'info.quality': 'Qualité Garantie',
    'info.responsive': 'Responsive',
    'info.conversion': 'Haute Conversion',

    'diff.title': 'Pourquoi Créer Votre Site avec IAC ?',
    'diff.subtitle': 'Sites web professionnels qui génèrent des résultats réels pour votre entreprise. Design moderne, chargement rapide et structure orientée conversion — tout prêt en 24 heures.',
    'diff.card1.title': 'Livraison en 24 Heures',
    'diff.card1.desc': 'Méthodologie exclusive qui permet de créer votre site complet en un temps record, sans compromettre la qualité.',
    'diff.card2.title': 'Conçu pour Vendre',
    'diff.card2.desc': 'Chaque élément est conçu pour générer des résultats : boutons d\'action, formulaires de contact et structure qui convertit.',
    'diff.card3.title': 'Design Professionnel et Responsive',
    'diff.card3.desc': 'Votre site parfait sur tout écran — mobile, tablette ou ordinateur. Visuel moderne qui inspire confiance.',
    'diff.cta.title': '🚀 Votre Entreprise Mérite un Site Professionnel',
    'diff.cta.desc': 'Arrêtez de perdre des clients faute de présence en ligne. Nous créons votre site complet avec un design exclusif — le tout en 24 heures.',
    'diff.cta.button': 'Je Veux Mon Site Aujourd\'hui',

    'services.title': 'Services qui',
    'services.titleHighlight': 'Boostent Votre Site',
    'services.subtitle': 'Au-delà du site, nous offrons tout ce dont votre entreprise a besoin pour attirer plus de clients',
    'services.traffic': 'Trafic Payant',
    'services.gmb': 'Google My Business',
    'services.media': 'Production Média et Contenu',
    'services.sites': 'Création de Sites Web',

    'about.title': 'Expertise',
    'about.titleHighlight': 'Internationale',
    'about.delivered': 'Sites Livrés',
    'about.fastResults': 'Résultats Rapides',
    'about.fastResultsDesc': 'Sites livrés en 1 jour',
    'about.globalService': 'Service Mondial',
    'about.globalServiceDesc': '4 pays desservis',
    'about.sitesCreated': '200+ Sites Créés',
    'about.sitesCreatedDesc': 'Taux de conversion élevé',
    'about.delivery24h': 'Livraison en 24h',
    'about.delivery24hDesc': 'Méthodologie exclusive',

    'testimonials.title': 'Résultats Prouvés par des',
    'testimonials.titleHighlight': 'Vrais Clients',
    'testimonials.subtitle': 'Témoignages réels sur notre livraison en 1 jour',

    'faq.title': 'Questions',
    'faq.titleHighlight': 'Fréquentes',
    'faq.subtitle': 'Obtenez des réponses à vos questions sur nos services de création de sites web et marketing digital',

    'footer.desc': 'Transformer les entreprises grâce à des sites web professionnels livrés en 1 jour. Présence internationale axée sur des résultats rapides.',
    'footer.services': 'Services',
    'footer.sites1day': 'Sites en 1 Jour',
    'footer.paidTraffic': 'Trafic Payant',
    'footer.mediaProduction': 'Production Média',
    'footer.digitalConsulting': 'Conseil Digital',
    'footer.contact': 'Contact',
    'footer.delivery24h': 'Livraison en 24h',
    'footer.internationalService': 'Service International',
    'footer.fullSupport': 'Support Complet',
    'footer.copyright': '© 2025 IAC Marketing. Tous droits réservés. Sites web professionnels livrés en 1 jour.',
    'footer.requestProposal': 'Demander un Devis',

    'whatsapp.message': 'Bonjour, je souhaiterais un devis.',

    'contact.title': 'Demander un Devis',

    // Services
    'services.subtitle.long': 'Nous créons des sites web professionnels pour les restaurants, les animaleries, les services de livraison, les cliniques, les cabinets médicaux et les petits commerces. Mettez votre site en ligne aujourd\'hui et boostez vos résultats avec Google Ads, Meta Ads, Google My Business et production de contenu. Avec plus de 200 projets réalisés, nous développons des solutions personnalisées qui génèrent des résultats réels pour votre entreprise.',
    
    // Blog
    'blog.section1.title': 'Pourquoi Votre Entreprise a-t-elle Besoin d\'un Site Web Professionnel ?',
    'blog.credibility': 'Crédibilité Instantanée : Un site web professionnel inspire confiance à vos clients. Quand quelqu\'un recherche votre entreprise sur Google, avoir un site bien structuré fait toute la différence dans leur décision d\'achat. Les études montrent que 75% des consommateurs jugent la crédibilité d\'une entreprise en fonction de la conception de son site web.',
    'blog.visibility': 'Visibilité en Ligne 24/7 : Votre site web travaille pour vous même quand vous dormez. Les clients peuvent trouver des informations sur vos services, passer des commandes en ligne, prendre des rendez-vous et vous contacter à tout moment. Cela signifie plus de ventes et moins de travail manuel pour vous.',
    'blog.compete': 'Concurrencer les Grandes Entreprises : Avoir un site web professionnel met votre petite entreprise au même niveau que les grandes entreprises. Vos clients ne remarqueront pas que vous êtes une plus petite entreprise quand vous avez une présence numérique forte et bien structurée.',
    'blog.findability': 'Améliorer la Trouvabilité : Avec un site web bien structuré et une présence numérique active, vos clients locaux vous trouveront plus facilement sur Google quand ils rechercheront des services comme les vôtres. Cela signifie plus de clients qualifiés vous contactant.',
  },
};

// Map country codes to locales
const countryToLocale: Record<string, Locale> = {
  // Portuguese
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
  // Spanish
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
  EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
  SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  // French
  FR: 'fr', BE: 'fr', CH: 'fr', CA: 'fr', SN: 'fr', CI: 'fr', ML: 'fr',
  BF: 'fr', NE: 'fr', TD: 'fr', GN: 'fr', RW: 'fr', BJ: 'fr', HT: 'fr',
  TG: 'fr', CF: 'fr', CG: 'fr', GA: 'fr', DJ: 'fr', KM: 'fr', LU: 'fr', MC: 'fr',
};

export function getLocaleFromCountry(countryCode: string): Locale {
  return countryToLocale[countryCode] || 'en';
}
