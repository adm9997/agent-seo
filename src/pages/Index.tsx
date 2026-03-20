import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, Check, Menu, X, MessageCircle } from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const WHATSAPP_URL = 'https://wa.me/5511952137004';
const ACCENT = '#c8f03c';
const BG = '#0a0a08';
const TEXT = '#f5f3ee';

/* ── Scroll-reveal hook ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, cls: visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6' };
}

const Reveal = ({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) => {
  const { ref, cls } = useReveal();
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${cls} ${className}`} style={delay ? { transitionDelay: delay } : undefined}>
      {children}
    </div>
  );
};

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
    <div className="min-h-screen font-sans" style={{ backgroundColor: BG, color: TEXT }}>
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
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="iAC Marketing" style={{ height: '36px', width: '36px', maxWidth: 'none', objectFit: 'contain' }} />
            <span className="text-lg lg:text-xl font-bold tracking-tight whitespace-nowrap">
              iAC<span style={{ color: ACCENT }}>.</span><span className="text-white/60 font-medium">MKT</span>
            </span>
          </Link>

          {isDesktop && (
            <div className="flex items-center gap-8">
              <button onClick={() => scrollTo('problema')} className="text-sm text-white/60 hover:text-white transition-colors duration-200">O Problema</button>
              <button onClick={() => scrollTo('mecanismo')} className="text-sm text-white/60 hover:text-white transition-colors duration-200">PCS-24</button>
              
              <Link to="/blog" className="text-sm text-white/60 hover:text-white transition-colors duration-200">Blog</Link>
              <button
                onClick={() => scrollTo('oferta')}
                className="text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:brightness-110 active:scale-[0.97]"
                style={{ backgroundColor: ACCENT, color: '#000' }}
              >
                Quero minha página →
              </button>
            </div>
          )}

          {!isDesktop && (
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2" aria-label="Menu">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>

        {!isDesktop && (
          <div className={`bg-[#0a0a08] border-t border-white/5 px-5 overflow-hidden transition-all duration-300 ease-out ${isMobileMenuOpen ? 'max-h-80 py-6 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
            <div className="space-y-4">
              <button onClick={() => scrollTo('problema')} className="block w-full text-left text-white/70 py-2">O Problema</button>
              <button onClick={() => scrollTo('mecanismo')} className="block w-full text-left text-white/70 py-2">PCS-24</button>
              
              <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="block text-white/70 py-2">Blog</Link>
              <button
                onClick={() => scrollTo('oferta')}
                className="w-full text-center font-semibold py-3 rounded-lg mt-2"
                style={{ backgroundColor: ACCENT, color: '#000' }}
              >
                Quero minha página →
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="h-16 lg:h-20" />

      {/* ===== HERO ===== */}
      <section className="px-5 lg:px-8 pt-16 sm:pt-20 lg:pt-28 pb-20 lg:pb-36">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 lg:mb-10">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENT }} />
              <span className="text-xs sm:text-sm font-medium text-white/70 tracking-wide">PCS-24 — Protocolo de Conversão Síncrona</span>
            </div>
          </Reveal>

          <Reveal delay="100ms">
            <h1 className="font-extrabold text-[2.25rem] sm:text-[3rem] md:text-[3.75rem] lg:text-[4.5rem] leading-[1.05] tracking-tight mb-6 lg:mb-8 max-w-4xl">
              Sua máquina de leads<br />
              no WhatsApp pronta<br />
              <span style={{ color: ACCENT }}>em 24 horas.</span>
            </h1>
          </Reveal>

          <Reveal delay="200ms">
            <p className="text-base sm:text-lg lg:text-xl text-white/50 max-w-2xl leading-relaxed mb-10 lg:mb-12">
              Enquanto a agência ainda está marcando a reunião de briefing, seu concorrente já está recebendo orçamentos. Nós entregamos sua página de vendas integrada ao WhatsApp — amanhã.
            </p>
          </Reveal>

          <Reveal delay="300ms">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-base px-8 py-4 rounded-lg transition-all duration-200 hover:brightness-110 hover:translate-y-[-2px] active:scale-[0.97] shadow-lg shadow-[#c8f03c]/10"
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
          </Reveal>
        </div>
      </section>

      {/* ===== PROBLEMA ===== */}
      <section id="problema" className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-12 lg:mb-16">
              O problema que você conhece bem
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {[
              { title: 'Agências cobram caro e demoram semanas', desc: 'Briefing, reunião, aprovação, revisão. Seu negócio perde vendas enquanto espera.' },
              { title: 'Sem página, você perde leads todo dia', desc: 'Quem chega no seu perfil ou vê seu anúncio não tem para onde ir — e vai embora.' },
              { title: 'Links genéricos não convertem', desc: 'Mandar o cliente pro linktree ou pro Instagram não é vender — é torcer para que ele não desista.' },
              { title: 'Cada dia sem página é dinheiro perdido', desc: 'Não é exagero. É custo de oportunidade real — cada lead que some é um cliente que não entrou.' },
            ].map((card, i) => (
              <Reveal key={i} delay={`${i * 100}ms`}>
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 lg:p-8 hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-300 h-full">
                  <h3 className="font-bold text-lg lg:text-xl mb-3">{card.title}</h3>
                  <p className="text-white/40 text-sm lg:text-base leading-relaxed">{card.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MECANISMO — 3 PILARES ===== */}
      <section id="mecanismo" className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-4">
              Por que o PCS-24 entrega em 24 horas
            </h2>
            <p className="text-white/40 text-base lg:text-lg max-w-3xl leading-relaxed mb-12 lg:mb-16">
              Não somos rápidos porque trabalhamos mais. Somos rápidos porque eliminamos tudo que não serve para converter: reuniões, rodadas de revisão e decisões no escuro.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            {[
              { num: '01', title: 'Arquitetura de blocos validada', desc: 'Não criamos do zero. Utilizamos uma estrutura de conversão testada em dezenas de nichos — o que muda é o seu conteúdo, não o esqueleto. Isso elimina a fase de tentativa e erro.' },
              { num: '02', title: 'Copy PAS para mobile', desc: 'A estrutura do texto segue o modelo Problema–Agitação–Solução, otimizado para leitura rápida em celular — onde mais de 80% dos leads de WhatsApp estão quando tomam a decisão de contato.' },
              { num: '03', title: 'Integração direta ao WhatsApp', desc: 'Cada CTA é configurado com mensagem pré-preenchida e rastreamento de origem. O lead chega no seu WhatsApp já identificado — você sabe de qual campanha ou link ele veio.' },
            ].map((pillar, i) => (
              <Reveal key={pillar.num} delay={`${i * 120}ms`}>
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 lg:p-8 hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-300 h-full">
                  <span className="text-xs font-semibold tracking-widest uppercase mb-4 block" style={{ color: ACCENT }}>{pillar.num}</span>
                  <h3 className="font-bold text-lg lg:text-xl mb-3">{pillar.title}</h3>
                  <p className="text-white/40 text-sm lg:text-[15px] leading-relaxed">{pillar.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TIMELINE 24H ===== */}
      <section className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-4">
              Como as 24 horas são usadas
            </h2>
            <p className="text-white/40 text-base lg:text-lg max-w-2xl leading-relaxed mb-12 lg:mb-16">
              Cada hora tem um dono. Sem reunião de alinhamento, sem aprovação em loop.
            </p>
          </Reveal>

          <div className="space-y-0">
            {[
              { phase: '01', title: 'Briefing acelerado', time: '1h', desc: 'Você preenche nosso formulário inteligente — sem reunião, sem call. Em menos de uma hora temos tudo que precisamos: oferta, público, diferencial e prova social.', dotColor: ACCENT },
              { phase: '02', title: 'Estruturação PCS-24', time: '8h', desc: 'Nossa equipe aplica a arquitetura de conversão e redige o copy persuasivo baseado nas informações do briefing. Você não espera — a execução já começou.', dotColor: ACCENT },
              { phase: '03', title: 'Integração e testes', time: '4h', desc: 'Configuração do redirecionamento para o WhatsApp com mensagem personalizada, rastreamento de origem e testes em mobile e desktop.', dotColor: ACCENT },
              { phase: '04', title: 'Entrega e deploy', time: 'Fim', desc: 'Seu site no ar, no seu domínio, configurado e pronto para receber tráfego. Você recebe o link e começa a mandar leads hoje.', dotColor: '#25d366' },
            ].map((step, i) => (
              <Reveal key={step.phase} delay={`${i * 150}ms`}>
                <div className="flex gap-4 lg:gap-8">
                  <div className="w-16 lg:w-24 flex-shrink-0 text-right pt-6">
                    <span className="text-xs lg:text-sm font-semibold text-white/30 tracking-wide">{step.time}</span>
                  </div>
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-full border-2 mt-7 transition-all duration-500" style={{ borderColor: step.dotColor, backgroundColor: i === 3 ? step.dotColor : 'transparent' }} />
                    {i < 3 && <div className="w-px flex-1 bg-white/10" />}
                  </div>
                  <div className="pb-10 lg:pb-14 pt-4">
                    <span className="text-xs font-semibold tracking-widest uppercase text-white/20 block mb-1">Fase {step.phase}</span>
                    <h3 className="font-bold text-base lg:text-lg mb-2">{step.title}</h3>
                    <p className="text-white/40 text-sm lg:text-[15px] leading-relaxed max-w-xl">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OFERTA ===== */}
      <section id="oferta" className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-3">
              Tudo que você recebe
            </h2>
            <p className="text-white/40 text-base lg:text-lg max-w-2xl leading-relaxed mb-12 lg:mb-16">
              Responda algumas perguntas rápidas e receba seu orçamento personalizado em até 3 minutos pelo WhatsApp.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3 space-y-6">
              {[
                { title: 'Página de vendas profissional (PCS-24)', desc: 'Design focado em conversão, mobile-first, com estrutura copy validada.' },
                { title: 'Integração WhatsApp com mensagem pré-configurada', desc: 'Botão flutuante + CTA com mensagem personalizada para o seu negócio.' },
                { title: 'Publicação no seu domínio', desc: 'Hospedagem de alta velocidade, carregamento em menos de 2 segundos.' },
                { title: 'Certificado SSL', desc: 'Confiança visual que aumenta a taxa de conversão do visitante.' },
              ].map((item, i) => (
                <Reveal key={i} delay={`${i * 80}ms`}>
                  <div className="flex gap-4">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: ACCENT }} />
                    <div>
                      <h4 className="font-semibold text-base mb-1">{item.title}</h4>
                      <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}

              <Reveal delay="400ms">
                <div className="flex gap-4 bg-white/[0.04] border border-[#c8f03c]/20 rounded-xl p-5">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: ACCENT }} />
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="font-semibold text-base">Script de Atendimento "Lead Quente"</h4>
                      <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded" style={{ backgroundColor: ACCENT, color: '#000' }}>BÔNUS</span>
                    </div>
                    <p className="text-white/40 text-sm leading-relaxed">Guia prático de como fechar a venda assim que o lead chamar no seu WhatsApp.</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* CTA Card — sem preço, foco no orçamento rápido */}
            <Reveal className="lg:col-span-2">
              <div className="lg:sticky lg:top-24 self-start bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 lg:p-8 text-center">
                <div className="font-extrabold text-5xl lg:text-6xl tracking-tight mb-3" style={{ color: ACCENT }}>3 min</div>
                <p className="text-white/50 text-sm mb-2">para receber seu orçamento</p>
                <p className="text-white/30 text-xs mb-8 leading-relaxed">Responda algumas perguntas rápidas no WhatsApp e receba uma proposta personalizada — sem reunião, sem espera.</p>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 font-semibold text-base py-4 rounded-lg transition-all duration-200 hover:brightness-110 hover:translate-y-[-1px] active:scale-[0.97] bg-[#25d366] text-white mb-6 shadow-lg shadow-[#25d366]/10"
                >
                  <MessageCircle className="w-5 h-5" />
                  Solicitar orçamento agora
                </a>

                <div className="flex items-center justify-center gap-2 text-white/30 text-xs">
                  <Check className="w-3.5 h-3.5" style={{ color: '#25d366' }} />
                  <span>Garantia: entrega em 24h ou dinheiro de volta</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="px-5 lg:px-8 py-16 lg:py-24 border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <Reveal>
                <div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-white/30 block mb-4">O porquê psicológico</span>
                  <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-4">
                    Velocidade não é conforto.<br />
                    <span style={{ color: ACCENT }}>É vantagem competitiva.</span>
                  </h2>
                  <p className="text-white/40 text-base leading-relaxed">
                    O PCS-24 existe porque cada dia sem uma página de conversão é um custo real — não uma perda futura hipotética. Leads que chegam hoje não esperam você terminar o briefing de uma agência na semana que vem.
                  </p>
                </div>
              </Reveal>
              <Reveal delay="200ms">
                <div className="text-center lg:text-right">
                  <div className="font-extrabold text-7xl sm:text-8xl lg:text-9xl tracking-tighter" style={{ color: ACCENT }}>24h</div>
                  <p className="text-white/40 text-sm lg:text-base mt-2">
                    Da decisão de compra à sua página funcionando e recebendo leads no WhatsApp.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROVAS REAIS ===== */}
      <section className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-3">
              Resultados de quem já usou o PCS-24
            </h2>
            <p className="text-white/40 text-base lg:text-lg leading-relaxed mb-12 lg:mb-16">
              Depoimentos reais de empresários que pararam de perder leads.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            {[
              { text: 'Eu estava perdendo vendas porque não tinha um lugar para mandar os leads do Instagram. A IAC entregou tudo em um dia. No mesmo dia já recebi 3 orçamentos pelo WhatsApp.', name: 'James Mitchell', role: 'Consultoria Digital — Prestador de serviço local' },
              { text: 'Tentei contratar uma agência antes. Dois meses de conversa e nada no ar. Com a IAC, paguei de manhã e de noite minha página já estava funcionando.', name: 'Sarah Thompson', role: 'Educação Online — Infoprodutora' },
              { text: 'O processo é simples: preenchi o formulário em 20 minutos e no dia seguinte recebi o link. Não precisei aprovar nada, não teve reunião, não teve revisão infinita.', name: 'David Anderson', role: 'E-commerce — Lojista' },
            ].map((t, i) => (
              <Reveal key={i} delay={`${i * 120}ms`}>
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 lg:p-8 flex flex-col justify-between h-full hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-300">
                  <p className="text-white/50 text-sm lg:text-[15px] leading-relaxed mb-6 italic">"{t.text}"</p>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: ACCENT }}>{t.name}</p>
                    <p className="text-white/30 text-xs">{t.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="px-5 lg:px-8 py-20 lg:py-28 border-t border-white/[0.04]">
        <div className="max-w-[800px] mx-auto text-center">
          <Reveal>
            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-6">
              Pronto para ter sua página amanhã?
            </h2>
            <p className="text-white/40 text-base lg:text-lg leading-relaxed mb-10">
              Preencha o briefing hoje. Amanhã sua página estará no ar, integrada ao seu WhatsApp, capturando leads. Ou você recebe 100% do valor de volta.
            </p>
            <button
              onClick={() => scrollTo('oferta')}
              className="inline-flex items-center gap-2 font-semibold text-base px-8 py-4 rounded-lg transition-all duration-200 hover:brightness-110 hover:translate-y-[-2px] active:scale-[0.97] shadow-lg shadow-[#c8f03c]/10"
              style={{ backgroundColor: ACCENT, color: '#000' }}
            >
              Começar agora
              <ArrowRight className="w-5 h-5" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="px-5 lg:px-8 py-8 border-t border-white/[0.04]">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-white/30 text-sm">© 2025 IAC Marketing Digital</span>
          <span className="text-white/20 text-xs">Protocolo de Conversão Síncrona PCS-24</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
