import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X } from 'lucide-react';

const FloatingChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isLoadedRef = useRef(false);

  useEffect(() => {
    if (isLoadedRef.current) return;

    // Adiciona preconnect para acelerar o download do CDN
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = 'https://cdn.jsdelivr.net';
    preconnect.crossOrigin = 'anonymous';
    document.head.appendChild(preconnect);

    // Carrega o script imediatamente ao montar
    const existingChatboxes = document.querySelectorAll('chatvolt-chatbox-bubble, chatvolt-chatbox-standard');
    existingChatboxes.forEach(el => el.remove());

    const existingScripts = document.querySelectorAll('script[data-chatvolt="true"]');
    existingScripts.forEach(el => el.remove());

    const script = document.createElement('script');
    script.type = 'module';
    script.setAttribute('data-chatvolt', 'true');
    script.innerHTML = `
      import Chatbox from 'https://cdn.jsdelivr.net/npm/@chatvolt/embeds@latest/dist/chatbox/index.js';

      async function initChat() {
        const widget = await Chatbox.initBubble({
          agentId: 'cmfbvlbzj08urjuw786dlk3h6',
          contact: {
            firstName: 'Visitante',
          },
          interface: {
            initialMessages: [
              'Olá! Eu sou o Alex, seu assistente virtual. 👋',
              'Posso ajudar você a colocar seu site no ar em até 24h ou tirar dúvidas sobre nossos serviços. Como posso te ajudar hoje?',
            ],
          },
        });
        window.chatvoltWidget = widget;
      }

      initChat();
    `;

    document.head.appendChild(script);
    isLoadedRef.current = true;

    return () => {
      preconnect.remove();
    };
  }, []);

  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={handleButtonClick}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
        aria-label="Abrir chat com Alex - Assistente Virtual"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
        )}
      </button>

      {/* Alex Badge - shows when closed */}
      {!isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-white dark:bg-gray-800 text-primary dark:text-white px-3 py-2 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 text-sm font-medium animate-bounce">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Alex está online
          </div>
          <div className="absolute -bottom-1 right-6 w-3 h-3 bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-700 transform rotate-45"></div>
        </div>
      )}
    </>
  );
};

export default FloatingChatButton;