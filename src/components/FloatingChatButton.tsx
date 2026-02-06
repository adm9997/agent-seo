import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const CHATVOLT_AGENT_ID = 'cmfbvlbzj08urjuw786dlk3h6';

const FloatingChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat iframe */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] h-[520px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-8rem)] rounded-2xl overflow-hidden shadow-2xl border border-border bg-background">
          <iframe
            src={`https://app.chatvolt.ai/agents/${CHATVOLT_AGENT_ID}/iframe`}
            className="w-full h-full border-0"
            allow="microphone"
            title="Chat com Alex - Assistente Virtual"
          />
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        aria-label="Abrir chat com Alex - Assistente Virtual"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Online badge */}
      {!isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-background text-foreground px-3 py-2 rounded-lg shadow-lg border border-border text-sm font-medium animate-bounce">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Alex está online
          </div>
          <div className="absolute -bottom-1 right-6 w-3 h-3 bg-background border-r border-b border-border transform rotate-45" />
        </div>
      )}
    </>
  );
};

export default FloatingChatButton;
