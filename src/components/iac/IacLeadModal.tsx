import React, { useState, useEffect, useCallback, useRef } from 'react';
import { IAC_CONFIG } from './IacConfig';

interface IacLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COUNTRY_CODES = [
  { flag: '🇧🇷', code: '+55', label: '🇧🇷 +55' },
  { flag: '🇵🇹', code: '+351', label: '🇵🇹 +351' },
  { flag: '🇺🇸', code: '+1', label: '🇺🇸 +1' },
  { flag: '🇦🇴', code: '+244', label: '🇦🇴 +244' },
  { flag: '🇲🇿', code: '+258', label: '🇲🇿 +258' },
];

const AVATARS = [
  { initials: 'RM', bg: '#1C3A60' },
  { initials: 'AC', bg: '#1C3A60' },
  { initials: 'FS', bg: '#1C3A60' },
  { initials: 'JL', bg: '#1C3A60' },
];

const IacLeadModal: React.FC<IacLeadModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+55');
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(2);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Animate in
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setCountdown(2);
      setName('');
      setPhone('');
      setCountryCode('+55');
      requestAnimationFrame(() => setVisible(true));
      document.body.style.overflow = 'hidden';
    } else {
      setVisible(false);
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Click outside
  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
      onClose();
    }
  }, [onClose]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const digitsOnly = phone.replace(/\D/g, '');
    const codeDigits = countryCode.replace(/\D/g, '');
    const fullNumber = codeDigits + digitsOnly;

    // Fire analytics
    try {
      if (typeof window !== 'undefined') {
        if ((window as any).fbq) (window as any).fbq('track', 'Lead');
        if ((window as any).gtag) (window as any).gtag('event', 'generate_lead');
      }
    } catch {}

    setSubmitted(true);

    const message = IAC_CONFIG.whatsappMensagemModal(name.trim());
    const url = `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;

    // Countdown and redirect
    let c = 2;
    setCountdown(c);
    const iv = setInterval(() => {
      c--;
      setCountdown(c);
      if (c <= 0) {
        clearInterval(iv);
        window.open(url, '_blank', 'noopener');
        setTimeout(() => onClose(), 600);
      }
    }, 1000);
  }, [name, phone, countryCode, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99000,
        background: 'rgba(4,5,14,0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.22s ease',
      }}
    >
      <div
        ref={cardRef}
        style={{
          maxWidth: 448,
          width: '100%',
          background: '#0E1018',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 22,
          padding: '36px 34px 30px',
          boxShadow: '0 48px 120px rgba(0,0,0,0.7)',
          transform: visible ? 'translateY(0) scale(1)' : 'translateY(22px) scale(0.97)',
          opacity: visible ? 1 : 0,
          transition: 'transform 0.38s cubic-bezier(0.16,1,0.3,1), opacity 0.38s ease',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            {/* Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(232,0,29,0.12)',
              border: '1px solid rgba(232,0,29,0.28)',
              borderRadius: 20,
              padding: '5px 14px',
              marginBottom: 16,
            }}>
              <span className="iac-dot-pulse" style={{
                width: 8, height: 8, borderRadius: '50%', background: '#FF3D55',
              }} />
              <span style={{ color: '#FF5166', fontSize: 11, fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase' }}>
                ENCERRA HOJE
              </span>
            </div>

            {/* Title */}
            <h2 style={{ fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 8, lineHeight: 1.2 }}>
              Quase lá! <span style={{ color: '#4A8FFF' }}>✦</span>
            </h2>

            {/* Subtitle */}
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.42)', lineHeight: 1.55, marginBottom: 20 }}>
              Deixa seu WhatsApp e garante seu <strong style={{ color: 'rgba(255,255,255,0.65)' }}>site profissional em 24h</strong> com <strong style={{ color: 'rgba(255,255,255,0.65)' }}>10% OFF</strong> exclusivo para pedidos de hoje.
            </p>

            {/* Social proof */}
            <div style={{
              background: 'rgba(37,211,102,0.07)',
              border: '1px solid rgba(37,211,102,0.18)',
              borderRadius: 10,
              padding: '12px 14px',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              <div style={{ display: 'flex', flexShrink: 0 }}>
                {AVATARS.map((a, i) => (
                  <div key={i} style={{
                    width: 27, height: 27, borderRadius: '50%', background: a.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, color: '#fff', fontWeight: 700,
                    marginLeft: i > 0 ? -8 : 0,
                    border: '2px solid #0E1018',
                    position: 'relative',
                    zIndex: AVATARS.length - i,
                  }}>
                    {a.initials}
                  </div>
                ))}
              </div>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>
                <span style={{ color: '#25D366', fontWeight: 700 }}>47 clientes</span> garantiram sites essa semana. Preencha abaixo — leva menos de <span style={{ color: '#25D366', fontWeight: 700 }}>10 segundos</span>.
              </span>
            </div>

            {/* Name field */}
            <label style={{ display: 'block', fontSize: 11, color: 'rgba(255,255,255,0.42)', textTransform: 'uppercase', marginBottom: 6, letterSpacing: '0.5px' }}>
              SEU NOME
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ex: João Silva"
              required
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.055)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 10,
                padding: '13px 15px',
                color: '#fff',
                fontSize: 14,
                outline: 'none',
                marginBottom: 16,
                boxSizing: 'border-box',
              }}
              onFocus={e => { e.target.style.borderColor = 'rgba(74,143,255,0.55)'; e.target.style.background = 'rgba(74,143,255,0.05)'; }}
              onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.055)'; }}
            />

            {/* WhatsApp field */}
            <label style={{ display: 'block', fontSize: 11, color: 'rgba(255,255,255,0.42)', textTransform: 'uppercase', marginBottom: 6, letterSpacing: '0.5px' }}>
              WHATSAPP
            </label>
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, width: '100%' }}>
              <select
                value={countryCode}
                onChange={e => setCountryCode(e.target.value)}
                style={{
                  width: 96,
                  background: 'rgba(255,255,255,0.055)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10,
                  padding: '13px 8px',
                  color: '#fff',
                  fontSize: 13,
                  outline: 'none',
                  flexShrink: 0,
                }}
              >
                {COUNTRY_CODES.map(c => (
                  <option key={c.code} value={c.code} style={{ background: '#1a1a2e' }}>{c.label}</option>
                ))}
              </select>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="(11) 99999-9999"
                required
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.055)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10,
                  padding: '13px 15px',
                  color: '#fff',
                  fontSize: 14,
                  outline: 'none',
                  minWidth: 0,
                  boxSizing: 'border-box',
                }}
                onFocus={e => { e.target.style.borderColor = 'rgba(74,143,255,0.55)'; e.target.style.background = 'rgba(74,143,255,0.05)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.055)'; }}
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="iac-submit-btn"
              style={{
                width: '100%',
                background: '#25D366',
                borderRadius: 12,
                padding: 16,
                border: 'none',
                color: '#fff',
                fontWeight: 700,
                fontSize: 15.5,
                cursor: 'pointer',
                boxShadow: '0 4px 24px rgba(37,211,102,0.35)',
                transition: 'background 0.2s, transform 0.2s, box-shadow 0.2s',
                marginBottom: 16,
              }}
              onMouseEnter={e => { (e.target as HTMLElement).style.background = '#1BA44F'; (e.target as HTMLElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.background = '#25D366'; (e.target as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              💬 QUERO MEU SITE EM 24H →
            </button>

            {/* Trust badges */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
              {['⚡ Entrega em 24h', '✅ Qualidade garantida', '🔒 Sem spam'].map(t => (
                <span key={t} style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{t}</span>
              ))}
            </div>
          </form>
        ) : (
          /* Success state */
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div className="iac-success-icon" style={{
              width: 64, height: 64, borderRadius: '50%', background: '#25D366',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px', fontSize: 28,
            }}>
              ✅
            </div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginBottom: 8 }}>
              🎉 Incrível!
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>
              Redirecionando para o WhatsApp para confirmar sua vaga...
            </p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
              {countdown > 0 ? `Aguarde ${countdown} segundo${countdown > 1 ? 's' : ''}...` : 'Redirecionando...'}
            </p>
          </div>
        )}
      </div>

      <style>{`
        .iac-dot-pulse {
          animation: iac-pulse 1.5s ease-in-out infinite;
        }
        @keyframes iac-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }
        .iac-success-icon {
          animation: iac-scale-in 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        @keyframes iac-scale-in {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default IacLeadModal;
