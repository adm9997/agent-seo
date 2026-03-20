import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, Check, Menu, X, MessageCircle } from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const WHATSAPP_URL = 'https://wa.me/5511952137004';
const ACCENT = '#c8f03c';
const BG_DARK = '#0a0a08';
const TEXT_LIGHT = '#f5f3ee';

const Index = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { handleWhatsAppRedirect } = useFormSubmissionContext();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const openWhatsApp = useCallback(() => {
    handleWhatsAppRedirect();
    setIsMobileMenuOpen(false);
  }, [handleWhatsAppRedirect]);

  const scrollTo = useCallback((id: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const offset = isDesktop ? 80 : 70;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    }, 100);
  }, [isDesktop]);

  return (
    <div className="min-h-screen font-body" style={{ backgroundColor: BG_DARK, color: TEXT_LIGHT }}>
      <Helmet>
        <title>IAC Marketing Digital | Página de Vendas + WhatsApp em 24 Horas — PCS-24</title>
        <meta name="description" content="Tenha sua página de vendas profissional integrada ao WhatsApp pronta em 24 horas. Protocolo PCS-24 — para empresários que já vendem e querem mais leads agora." />
        <link rel="canonical" href="https://iacmarketing.digital/" />
        <meta property="og:title" content="Sua máquina de leads no WhatsApp pronta em 24 horas — IAC Marketing" />
        <meta property="og:description" content="Protocolo PCS-24: página de vendas + integração WhatsApp entregue em 24h. Garantia total ou devolução. Para prestadores de serviço e infoprodutores." />
        <meta property="og:url" content="https://iacmarketing.digital/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sua máquina de leads no WhatsApp pronta em 24 horas — IAC Marketing" />
        <meta name="twitter:description" content="Protocolo PCS-24: página de vendas + integração WhatsApp entregue em 24h." />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="IAC Marketing Digital" />
      </Helmet>

      {/* ===== NAV ===== */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a08]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
        <div className="max-w-[1200px] mx-auto px-5 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          <span className="font-display text-xl lg:text-2xl font-bold tracking-tight">
            IAC<span style={{ color: ACCENT }}>.</span>marketing
          </span>

          {/* Desktop nav */}
          {isDesktop && (
            <div className="flex items-center gap-8">
              <button onClick={() => scrollTo('problema')} className="text-sm text-white/60 hover:text-white transition-colors">O Problema</button>
              <button onClick={() => scrollTo('mecanismo')} className="text-sm text-white/60 hover:text-white transition-colors">PCS-24</button>
              <button onClick={() => scrollTo('oferta')} className="text-sm text-white/60 hover:text-white transition-colors">Oferta</button>
              <Link to="/blog" className="text-sm text-white/60 hover:text-white transition-colors">Blog</Link>
              <button
                onClick={() => scrollTo('oferta')}
                className="text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: ACCENT, color: '#000' }}
              >
                Quero minha página →
              </button>
            </div>
          )}

          {/* Mobile hamburger */}
          {!isDesktop && (
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2" aria-label="Menu">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>

        {/* Mobile menu */}
        {!isDesktop && isMobileMenuOpen && (
          <div className="bg-[#0a0a08] border-t border-white/5 px-5 py-6 space-y-4">
            <button onClick={() => scrollTo('problema')} className="block w-full text-left text-white/70 py-2">O Problema</button>
            <button onClick={() => scrollTo('mecanismo')} className="block w-full text-left text-white/70 py-2">PCS-24</button>
            <button onClick={() => scrollTo('oferta')} className="block w-full text-left text-white/70 py-2">Oferta</button>
            <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="block text-white/70 py-2">Blog</Link>
            <button
              onClick={() => { scrollTo('oferta'); }}
              className="w-full text-center font-semibold py-3 rounded-lg mt-2"
              style={{ backgroundColor: ACCENT, color: '#000' }}
            >
              Quero minha página →
            </button>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-16 lg:h-20" />

      {/* ===== HERO ===== */}
      <section className="px-5 lg:px-8 pt-16 sm:pt-20 lg:pt-28 pb-20 lg:pb-36">
        <div className="max-w-[1200px] mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 lg:mb-10">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
            <span className="text-xs sm:text-sm font-medium text-white/70 tracking-wide">PCS-24 — Protocolo de Conversão Síncrona</span>
          </div>

          {/* H1 */}
          <h1 className="font-display font-extrabold text-[2.25rem] sm:text-[3rem] md:text-[3.75rem] lg:text-[4.5rem] leading-[1.05] tracking-tight mb-6 lg:mb-8 max-w-4xl">
            Sua máquina de leads<br />
            no WhatsApp pronta<br />
            <span style={{ color: ACCENT }}>em 24 horas.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-white/50 max-w-2xl leading-relaxed mb-10 lg:mb-12 font-body">
            Enquanto a agência ainda está marcando a reunião de briefing, seu concorrente já está recebendo orçamentos. Nós entregamos sua página de vendas integrada ao WhatsApp — amanhã.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-base px-8 py-4 rounded-lg transition-all duration-200 hover:opacity-90 hover:translate-y-[-1px]"
              style={{ backgroundColor: ACCENT, color: '#000' }}
            >
              Quero minha página agora
              <ArrowRight className="w-5 h-5" />
            </a>
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <Check className="w-4 h-4" style={{ color: ACCENT }} />
              <span>Entregue em 24h ou você não paga</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROBLEMA ===== */}
      <section id="problema" className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-12 lg:mb-16">
            O problema que você conhece bem
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {[
              { title: 'Agências cobram caro e demoram semanas', desc: 'Briefing, reunião, aprovação, revisão. Seu negócio perde vendas enquanto espera.' },
              { title: 'Sem página, você perde leads todo dia', desc: 'Quem chega no seu perfil ou vê seu anúncio não tem para onde ir — e vai embora.' },
              { title: 'Links genéricos não convertem', desc: 'Mandar o cliente pro linktree ou pro Instagram não é vender — é torcer para que ele não desista.' },
              { title: 'Cada dia sem página é dinheiro perdido', desc: 'Não é exagero. É custo de oportunidade real — cada lead que some é um cliente que não entrou.' },
            ].map((card, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 lg:p-8 hover:bg-white/[0.05] transition-colors">
                <h3 className="font-display font-bold text-lg lg:text-xl mb-3" style={{ color: TEXT_LIGHT }}>{card.title}</h3>
                <p className="text-white/40 text-sm lg:text-base leading-relaxed font-body">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MECANISMO — 3 PILARES ===== */}
      <section id="mecanismo" className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-4">
            Por que o PCS-24 entrega em 24 horas
          </h2>
          <p className="text-white/40 text-base lg:text-lg max-w-3xl leading-relaxed mb-12 lg:mb-16 font-body">
            Não somos rápidos porque trabalhamos mais. Somos rápidos porque eliminamos tudo que não serve para converter: reuniões, rodadas de revisão e decisões no escuro.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            {[
              { num: '01', title: 'Arquitetura de blocos validada', desc: 'Não criamos do zero. Utilizamos uma estrutura de conversão testada em dezenas de nichos — o que muda é o seu conteúdo, não o esqueleto. Isso elimina a fase de tentativa e erro.' },
              { num: '02', title: 'Copy PAS para mobile', desc: 'A estrutura do texto segue o modelo Problema–Agitação–Solução, otimizado para leitura rápida em celular — onde mais de 80% dos leads de WhatsApp estão quando tomam a decisão de contato.' },
              { num: '03', title: 'Integração direta ao WhatsApp', desc: 'Cada CTA é configurado com mensagem pré-preenchida e rastreamento de origem. O lead chega no seu WhatsApp já identificado — você sabe de qual campanha ou link ele veio.' },
            ].map((pillar) => (
              <div key={pillar.num} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 lg:p-8">
                <span className="text-xs font-semibold tracking-widest uppercase mb-4 block" style={{ color: ACCENT }}>{pillar.num}</span>
                <h3 className="font-display font-bold text-lg lg:text-xl mb-3">{pillar.title}</h3>
                <p className="text-white/40 text-sm lg:text-[15px] leading-relaxed font-body">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TIMELINE 24H ===== */}
      <section className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-4">
            Como as 24 horas são usadas
          </h2>
          <p className="text-white/40 text-base lg:text-lg max-w-2xl leading-relaxed mb-12 lg:mb-16 font-body">
            Cada hora tem um dono. Sem reunião de alinhamento, sem aprovação em loop.
          </p>

          <div className="space-y-0">
            {[
              { phase: '01', title: 'Briefing acelerado', time: '1h', desc: 'Você preenche nosso formulário inteligente — sem reunião, sem call. Em menos de uma hora temos tudo que precisamos: oferta, público, diferencial e prova social.', dotColor: ACCENT },
              { phase: '02', title: 'Estruturação PCS-24', time: '8h', desc: 'Nossa equipe aplica a arquitetura de conversão e redige o copy persuasivo baseado nas informações do briefing. Você não espera — a execução já começou.', dotColor: ACCENT },
              { phase: '03', title: 'Integração e testes', time: '4h', desc: 'Configuração do redirecionamento para o WhatsApp com mensagem personalizada, rastreamento de origem e testes em mobile e desktop.', dotColor: ACCENT },
              { phase: '04', title: 'Entrega e deploy', time: 'Fim', desc: 'Seu site no ar, no seu domínio, configurado e pronto para receber tráfego. Você recebe o link e começa a mandar leads hoje.', dotColor: '#25d366' },
            ].map((step, i) => (
              <div key={step.phase} className="flex gap-4 lg:gap-8">
                {/* Left: time */}
                <div className="w-16 lg:w-24 flex-shrink-0 text-right pt-6">
                  <span className="text-xs lg:text-sm font-semibold text-white/30 tracking-wide">{step.time}</span>
                </div>

                {/* Center: line + dot */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-3 h-3 rounded-full border-2 mt-7" style={{ borderColor: step.dotColor, backgroundColor: i === 3 ? step.dotColor : 'transparent' }} />
                  {i < 3 && <div className="w-px flex-1 bg-white/10" />}
                </div>

                {/* Right: content */}
                <div className="pb-10 lg:pb-14 pt-4">
                  <span className="text-xs font-semibold tracking-widest uppercase text-white/20 block mb-1">Fase {step.phase}</span>
                  <h3 className="font-display font-bold text-base lg:text-lg mb-2">{step.title}</h3>
                  <p className="text-white/40 text-sm lg:text-[15px] leading-relaxed max-w-xl font-body">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OFERTA ===== */}
      <section id="oferta" className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-3">
            Tudo que você recebe
          </h2>
          <p className="text-white/40 text-base lg:text-lg max-w-2xl leading-relaxed mb-12 lg:mb-16 font-body">
            Uma decisão, sem pegadinhas. O preço cobre tudo listado abaixo.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* List items */}
            <div className="lg:col-span-3 space-y-6">
              {[
                { title: 'Página de vendas profissional (PCS-24)', desc: 'Design focado em conversão, mobile-first, com estrutura copy validada.' },
                { title: 'Integração WhatsApp com mensagem pré-configurada', desc: 'Botão flutuante + CTA com mensagem personalizada para o seu negócio.' },
                { title: 'Publicação no seu domínio', desc: 'Hospedagem de alta velocidade, carregamento em menos de 2 segundos.' },
                { title: 'Certificado SSL', desc: 'Confiança visual que aumenta a taxa de conversão do visitante.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#25d366' }} />
                  <div>
                    <h4 className="font-semibold text-base mb-1">{item.title}</h4>
                    <p className="text-white/40 text-sm leading-relaxed font-body">{item.desc}</p>
                  </div>
                </div>
              ))}

              {/* Bonus */}
              <div className="flex gap-4 bg-white/[0.04] border border-white/[0.08] rounded-xl p-5">
                <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: ACCENT }} />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-base">Script de Atendimento "Lead Quente"</h4>
                    <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded" style={{ backgroundColor: ACCENT, color: '#000' }}>BÔNUS</span>
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed font-body">Guia prático de como fechar a venda assim que o lead chamar no seu WhatsApp.</p>
                </div>
              </div>
            </div>

            {/* Price card */}
            <div className="lg:col-span-2 lg:sticky lg:top-24 self-start">
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 lg:p-8">
                <span className="text-xs font-semibold tracking-widest uppercase text-white/30 block mb-4">Investimento único</span>
                <div className="font-display font-extrabold text-4xl lg:text-5xl tracking-tight mb-2">
                  R$ <span className="text-white/30">[PREÇO]</span>
                </div>
                <p className="text-white/30 text-sm mb-8 font-body">Entrega em até 24h após o briefing</p>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 font-semibold text-base py-4 rounded-lg transition-all duration-200 hover:opacity-90 bg-[#25d366] text-white mb-6"
                >
                  <MessageCircle className="w-5 h-5" />
                  Quero minha página agora
                </a>

                {/* Guarantee */}
                <div className="border border-white/[0.08] rounded-xl p-5 bg-white/[0.02]">
                  <p className="text-white/50 text-xs leading-relaxed font-body">
                    <strong className="text-white/70">Garantia de entrega:</strong> Se sua página não estiver no ar em 24 horas úteis após o envio do briefing, você recebe 100% do valor de volta. Sem burocracia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARGUMENTO PSICOLÓGICO ===== */}
      <section className="px-5 lg:px-8 py-16 lg:py-24" style={{ backgroundColor: '#1a5c3a' }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-white/40 block mb-4">O porquê psicológico</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-white mb-4">
              Velocidade não é conforto.<br />É vantagem competitiva.
            </h2>
            <p className="text-white/60 text-base leading-relaxed font-body">
              O PCS-24 existe porque cada dia sem uma página de conversão é um custo real — não uma perda futura hipotética. Leads que chegam hoje não esperam você terminar o briefing de uma agência na semana que vem.
            </p>
          </div>
          <div className="text-center lg:text-right">
            <div className="font-display font-extrabold text-7xl sm:text-8xl lg:text-9xl tracking-tighter text-white/90">24h</div>
            <p className="text-white/50 text-sm lg:text-base mt-2 font-body">
              Da decisão de compra à sua página funcionando e recebendo leads no WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* ===== PROVAS REAIS ===== */}
      <section className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/5" style={{ backgroundColor: BG_DARK }}>
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-3">
            Resultados de quem já usou o PCS-24
          </h2>
          <p className="text-white/40 text-base lg:text-lg leading-relaxed mb-12 lg:mb-16 font-body">
            Depoimentos reais de empresários que pararam de perder leads.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            {[
              { text: 'Eu estava perdendo vendas porque não tinha um lugar para mandar os leads do Instagram. A IAC entregou tudo em um dia. No mesmo dia já recebi 3 orçamentos pelo WhatsApp.', name: '[Nome do cliente]', role: '[segmento] — Prestador de serviço local' },
              { text: 'Tentei contratar uma agência antes. Dois meses de conversa e nada no ar. Com a IAC, paguei de manhã e de noite minha página já estava funcionando.', name: '[Nome do cliente]', role: '[segmento] — Infoprodutor' },
              { text: 'O processo é simples: preenchi o formulário em 20 minutos e no dia seguinte recebi o link. Não precisei aprovar nada, não teve reunião, não teve revisão infinita.', name: '[Nome do cliente]', role: '[segmento] — Prova de processo' },
            ].map((t, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 lg:p-8 flex flex-col justify-between">
                <p className="text-white/60 text-sm lg:text-[15px] leading-relaxed mb-6 font-body italic">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-sm" style={{ color: ACCENT }}>{t.name}</p>
                  <p className="text-white/30 text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-6">
            Pronto para ter sua página amanhã?
          </h2>
          <p className="text-white/40 text-base lg:text-lg leading-relaxed mb-10 font-body">
            Preencha o briefing hoje. Amanhã sua página estará no ar, integrada ao seu WhatsApp, capturando leads. Ou você recebe 100% do valor de volta.
          </p>
          <button
            onClick={() => scrollTo('oferta')}
            className="inline-flex items-center gap-2 font-semibold text-base px-8 py-4 rounded-lg transition-all duration-200 hover:opacity-90 hover:translate-y-[-1px]"
            style={{ backgroundColor: ACCENT, color: '#000' }}
          >
            Começar agora
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="px-5 lg:px-8 py-8 border-t border-white/[0.06]">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-white/30 text-sm font-body">© 2025 IAC Marketing Digital</span>
          <span className="text-white/20 text-xs font-body">Protocolo de Conversão Síncrona PCS-24</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
