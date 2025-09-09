import { useEffect } from 'react';

// Declare the custom element for TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'chatvolt-chatbox-standard': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

const ChatvoltChatbox = () => {
  useEffect(() => {
    // Load the Chatvolt script
    const script = document.createElement('script');
    script.type = 'module';
    script.innerHTML = `
      import Chatbox from 'https://cdn.jsdelivr.net/npm/@chatvolt/embeds@latest/dist/chatbox/index.js';
      
      Chatbox.initStandard({
        agentId: 'cmfbvml5p08uwjuw7ubr5juei',
      });
    `;
    
    document.head.appendChild(script);

    // Cleanup function to remove script when component unmounts
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return <chatvolt-chatbox-standard />;
};

export default ChatvoltChatbox;