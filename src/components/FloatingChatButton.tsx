import { useEffect, useRef } from 'react';

const FloatingChatButton = () => {
  const isLoadedRef = useRef(false);

  useEffect(() => {
    if (isLoadedRef.current) return;

    const existingChatboxes = document.querySelectorAll('chatvolt-chatbox-bubble, chatvolt-chatbox-standard');
    existingChatboxes.forEach(el => el.remove());

    const existingScripts = document.querySelectorAll('script[data-chatvolt="true"]');
    existingScripts.forEach(el => el.remove());

    const script = document.createElement('script');
    script.type = 'module';
    script.setAttribute('data-chatvolt', 'true');
    script.innerHTML = `
      import Chatbox from 'https://cdn.jsdelivr.net/npm/@chatvolt/embeds@latest/dist/chatbox/index.js';

      await Chatbox.initBubble({
        agentId: 'cmfbvlbzj08urjuw786dlk3h6',
      });
    `;

    document.head.appendChild(script);
    isLoadedRef.current = true;
  }, []);

  return null;
};

export default FloatingChatButton;