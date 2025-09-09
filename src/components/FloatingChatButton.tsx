import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const FloatingChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadChatvolt = () => {
    if (isLoaded) return;

    // Remove any existing Chatvolt elements to prevent duplicates
    const existingChatboxes = document.querySelectorAll('chatvolt-chatbox-bubble, chatvolt-chatbox-standard');
    existingChatboxes.forEach(el => el.remove());

    // Remove any existing scripts to prevent duplicates
    const existingScripts = document.querySelectorAll('script[data-chatvolt="true"]');
    existingScripts.forEach(el => el.remove());

    // Create and append the script tag
    const script = document.createElement('script');
    script.type = 'module';
    script.setAttribute('data-chatvolt', 'true');
    script.innerHTML = `
      import Chatbox from 'https://cdn.jsdelivr.net/npm/@chatvolt/embeds@latest/dist/chatbox/index.js';

      async function initChat() {
        const widget = await Chatbox.initBubble({
          agentId: 'cmfbvlbzj08urjuw786dlk3h6',

          // [opcional] criar contato automaticamente
          contact: {
            firstName: 'Visitante',
          },

          // [opcional] mensagem de boas-vindas personalizada
          interface: {
            initialMessages: [
              'Olá! Eu sou o Alex, seu assistente virtual. 👋',
              'Posso ajudar você a colocar seu site no ar em até 24h ou criar um agente de IA para gerar leads. Como posso te ajudar hoje?',
            ],
          },
        });

        // torna o widget acessível globalmente
        window.chatvoltWidget = widget;
      }

      initChat();
    `;
    
    document.head.appendChild(script);

    setIsLoaded(true);
  };

  const handleButtonClick = () => {
    if (!isLoaded) {
      loadChatvolt();
    }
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