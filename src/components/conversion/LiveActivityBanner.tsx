import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const LiveActivityBanner = () => {
  const { locale } = useLanguage();
  const [count, setCount] = useState(() => Math.floor(Math.random() * 18) + 5);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 10000);
    const interval = setInterval(() => {
      setCount(Math.floor(Math.random() * 18) + 5);
    }, 30000);
    return () => { clearTimeout(timer); clearInterval(interval); };
  }, []);

  if (!visible) return null;

  const text = locale === 'en'
    ? `🚀 ${count} companies are exploring new website development`
    : `🚀 ${count} empresas estão solicitando orçamentos de sites agora`;

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-16 sm:right-20 z-[54] max-w-[260px] sm:max-w-[300px] animate-fade-in">
      <div className="text-[11px] sm:text-xs font-medium px-3 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-lg border border-white/10" style={{ backgroundColor: '#141412', color: '#c8f03c' }}>
        {text}
      </div>
    </div>
  );
};

export default LiveActivityBanner;
