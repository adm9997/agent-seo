import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const NAMES_PT = ['Lucas', 'Ana', 'Carlos', 'Mariana', 'Pedro', 'Juliana', 'Rafael', 'Fernanda', 'Bruno', 'Camila'];
const CITIES_PT = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Porto Alegre', 'Salvador', 'Recife', 'Brasília', 'Fortaleza', 'Florianópolis'];

const MESSAGES_PT = [
  (n: string, c: string) => `${n} de ${c} solicitou um orçamento de site`,
  (n: string, c: string) => `Nova empresa de ${c} solicitou um site profissional`,
  (n: string, c: string) => `${n} de ${c} iniciou uma consultoria de criação de site`,
  (n: string, c: string) => `Empresa de ${c} solicitou um novo site para seu negócio`,
  (n: string, c: string) => `${n} de ${c} pediu uma proposta de site`,
];

const MESSAGES_EN = [
  (n: string, c: string) => `${n} from ${c} requested a website quote`,
  (n: string, c: string) => `New company from ${c} requested a professional website`,
  (n: string, c: string) => `${n} from ${c} started a website development consultation`,
  (n: string, c: string) => `Company from ${c} requested a new website for their business`,
  (n: string, c: string) => `${n} from ${c} requested a website proposal`,
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const SocialProofNotifications = () => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [initials, setInitials] = useState('');
  const { locale } = useLanguage();

  const showNotification = useCallback(() => {
    const name = pick(NAMES_PT);
    const city = pick(CITIES_PT);
    const msgs = locale === 'en' ? MESSAGES_EN : MESSAGES_PT;
    const msg = pick(msgs)(name, city);
    setMessage(msg);
    setInitials(name.slice(0, 2).toUpperCase());
    setVisible(true);

    // Push dataLayer event
    if (typeof window !== 'undefined' && (window as any).dataLayer) {
      (window as any).dataLayer.push({ event: 'conversion_social_proof_view', notification_text: msg });
    }

    setTimeout(() => setVisible(false), 6000);
  }, [locale]);

  useEffect(() => {
    const firstDelay = setTimeout(() => {
      showNotification();
    }, 15000);

    const interval = setInterval(() => {
      showNotification();
    }, 25000);

    return () => {
      clearTimeout(firstDelay);
      clearInterval(interval);
    };
  }, [showNotification]);

  return (
    <div
      className={`fixed bottom-20 sm:bottom-6 left-3 sm:left-4 z-[55] max-w-[280px] sm:max-w-[320px] transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="bg-[#141412] border border-white/10 rounded-xl shadow-xl p-4 flex items-start gap-3">
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(200,240,60,0.15)' }}>
            <span className="font-semibold text-xs" style={{ color: '#c8f03c' }}>{initials}</span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2" style={{ backgroundColor: '#c8f03c', borderColor: '#141412' }} />
        </div>
        <div className="min-w-0">
          <p className="text-white/80 text-sm font-medium leading-snug">{message}</p>
          <p className="text-white/30 text-xs mt-1">
            {locale === 'en' ? 'Just now' : 'Agora mesmo'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SocialProofNotifications;
