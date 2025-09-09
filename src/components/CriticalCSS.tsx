import React from 'react';

const CriticalCSS = () => {
  const criticalStyles = `
    /* Above-the-fold critical styles */
    .hero-section {
      background: linear-gradient(135deg, #1e40af, #1d4ed8);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 600;
      transition: all 0.2s ease;
      border: none;
      cursor: pointer;
    }
    
    .btn-primary:hover {
      background: linear-gradient(135deg, #1d4ed8, #1e3a8a);
      transform: translateY(-1px);
    }
    
    .text-primary {
      color: #2563eb;
    }
    
    .bg-gradient-primary {
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    }
    
    /* Loading animation */
    .animate-pulse {
      animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: .5;
      }
    }
    
    /* Mobile optimizations */
    @media (max-width: 768px) {
      .hero-section {
        padding: 16px;
      }
      
      .btn-primary {
        width: 100%;
        padding: 16px 24px;
      }
    }
  `;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: criticalStyles
      }}
    />
  );
};

export default CriticalCSS;