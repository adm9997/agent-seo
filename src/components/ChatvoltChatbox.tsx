import { useEffect } from 'react';

const ChatvoltChatbox = () => {
  useEffect(() => {
    // Remove any existing Chatvolt elements to prevent duplicates
    const existingChatboxes = document.querySelectorAll('chatvolt-chatbox-standard');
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

      Chatbox.initStandard({
        agentId: 'cmfbvlbzj08urjuw786dlk3h6',
      });
    `;
    
    document.head.appendChild(script);

    // Create the chatvolt-chatbox-standard element
    const chatboxElement = document.createElement('chatvolt-chatbox-standard');
    document.body.appendChild(chatboxElement);

    // Cleanup function
    return () => {
      // Remove script if it exists
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      
      // Remove chatbox element if it exists
      if (chatboxElement.parentNode) {
        chatboxElement.parentNode.removeChild(chatboxElement);
      }
    };
  }, []);

  return null;
};

export default ChatvoltChatbox;