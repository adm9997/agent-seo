import React, { useState, useEffect, useCallback, useRef } from 'react';
import { IAC_CONFIG } from './IacConfig';

interface IacBannerProps {
  onCtaClick: () => void;
}

const IacBanner: React.FC<IacBannerProps> = ({ onCtaClick }) => {
  const [visible, setVisible] = useState(true);
  const [entered, setEntered] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });
  const bannerRef = useRef<HTMLDivElement>(null);

  // Countdown logic with localStorage persistence
  useEffect(() => {
    let end = localStorage.getItem(IAC_CONFIG.countdownStorageKey);
    if (!end) {
      const endTime = Date.now() + IAC_CONFIG.countdownHoras * 3600 * 1000;
      localStorage.setItem(IAC_CONFIG.countdownStorageKey, endTime.toString());
      end = endTime.toString();
    }
    const endMs = parseInt(end, 10);

    const tick = () => {
      const diff = Math.max(0, endMs - Date.now());
      const totalSec = Math.floor(diff / 1000);
      setTimeLeft({
        h: Math.floor(totalSec / 3600),
        m: Math.floor((totalSec % 3600) / 60),
        s: totalSec % 60,
      });
    };
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  // Slide-in animation
  useEffect(() => {
    requestAnimationFrame(() => setEntered(true));
  }, []);

  // Manage body padding
  useEffect(() => {
    if (visible && bannerRef.current) {
      const h = bannerRef.current.offsetHeight;
      document.documentElement.style.setProperty('--iac-banner-height', `${h}px`);
    } else {
      document.documentElement.style.setProperty('--iac-banner-height', '0px');
    }
    return () => {
      document.documentElement.style.setProperty('--iac-banner-height', '0px');
    };
  }, [visible]);

  const handleClose = useCallback(() => {
    setVisible(false);
    document.documentElement.style.setProperty('--iac-banner-height', '0px');
    localStorage.setItem(IAC_CONFIG.bannerDismissKey, Date.now().toString());
  }, []);

  // Check if dismissed
  useEffect(() => {
    const dismissed = localStorage.getItem(IAC_CONFIG.bannerDismissKey);
    if (dismissed) {
      const elapsed = Date.now() - parseInt(dismissed, 10);
      if (elapsed < 24 * 3600 * 1000) {
        setVisible(false);
        document.body.style.paddingTop = '';
      }
    }
  }, []);

  if (!visible) return null;

  const pad = (n: number) => n.toString().padStart(2, '0');

  const today = new Date();
  const dayMonth = (offset: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() + offset);
    return `${d.getDate()}/${['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][d.getMonth()]}`;
  };

  return (
    <div
      ref={bannerRef}
      className="iac-banner"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 9999,
        height: 46,
        background: '#E8001D',
        boxShadow: '0 2px 20px rgba(232,0,29,0.3)',
        transform: entered ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontFamily: 'inherit',
        fontSize: 13,
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, maxWidth: '100%', padding: '0 40px 0 12px', overflow: 'hidden' }}>
        {/* Fire icon with shake */}
        <span className="iac-shake" style={{ fontSize: 16, flexShrink: 0 }}>🔥</span>

        {/* Main text */}
        <span style={{ whiteSpace: 'nowrap', fontWeight: 600, fontSize: 11, flexShrink: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>
          🔥 CONDIÇÃO ESPECIAL · Últimas 2 vagas · Entrega em 24h · 10% OFF
        </span>

        {/* Separator - desktop only */}
        <span className="iac-desktop-only" style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />

        {/* Timeline - desktop only */}
        <div className="iac-desktop-only" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, flexShrink: 0 }}>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>{dayMonth(-2)}</span>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>→</span>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>{dayMonth(-1)}</span>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>→</span>
          <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '2px 10px', fontWeight: 800 }}>
            {dayMonth(0)} — HOJE!
          </span>
        </div>

        {/* Separator */}
        <span className="iac-desktop-only" style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />

        {/* Countdown */}
        <span style={{
          background: 'rgba(0,0,0,0.22)',
          borderRadius: 6,
          padding: '3px 9px',
          fontWeight: 700,
          fontSize: 14,
          fontVariantNumeric: 'tabular-nums',
          flexShrink: 0,
        }}>
          {pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)}
        </span>

        {/* Separator */}
        <span className="iac-desktop-only" style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />

        {/* CTA pill */}
        <button
          onClick={onCtaClick}
          style={{
            background: 'rgba(255,255,255,0.2)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: 20,
            color: '#fff',
            padding: '4px 14px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          Garantir vaga →
        </button>
      </div>

      {/* Close button */}
      <button
        onClick={handleClose}
        aria-label="Fechar banner"
        style={{
          position: 'absolute',
          right: 8,
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          color: 'rgba(255,255,255,0.7)',
          fontSize: 18,
          cursor: 'pointer',
          padding: 4,
          lineHeight: 1,
        }}
      >
        ✕
      </button>

      <style>{`
        .iac-shake {
          animation: iac-shake-anim 1.6s ease-in-out infinite;
        }
        @keyframes iac-shake-anim {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-10deg); }
          75% { transform: rotate(10deg); }
        }
        @media (max-width: 639px) {
          .iac-desktop-only { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default IacBanner;
