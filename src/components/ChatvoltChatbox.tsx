import React, { useEffect } from 'react';

// Declare custom element type
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'chatvolt-chatbox-standard': any;
    }
  }
}

const ChatvoltChatbox = () => {
  useEffect(() => {
    const loadChatvolt = () => {
      // Check if script already exists
      if (document.querySelector('script[data-chatvolt="true"]')) {
        return;
      }

      // Create and append the script
      const script = document.createElement('script');
      script.type = 'module';
      script.setAttribute('data-chatvolt', 'true');
      script.innerHTML = `
        import Chatbox from 'https://cdn.jsdelivr.net/npm/@chatvolt/embeds@latest/dist/chatbox/index.js';
        
        Chatbox.initStandard({
          agentId: 'cmfbvlbzj08urjuw786dlk3h6',
        });
      `;
      
      document.head.appendChild(script);
    };

    loadChatvolt();
  }, []);

  return <chatvolt-chatbox-standard />;
};

export default ChatvoltChatbox;