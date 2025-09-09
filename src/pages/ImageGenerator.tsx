import React from 'react';
import { Helmet } from 'react-helmet';
import RunwareImageGenerator from '@/components/RunwareImageGenerator';
import ChatvoltChatbox from '@/components/ChatvoltChatbox';

const ImageGenerator = () => {
  return (
    <>
      <Helmet>
        <title>Gerador de Imagens para Blog | IAC Marketing Digital</title>
        <meta name="description" content="Ferramenta para gerar imagens otimizadas para o blog da IAC Marketing Digital usando Runware AI." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-8">
        <RunwareImageGenerator />
      </div>
      
      <ChatvoltChatbox />
    </>
  );
};

export default ImageGenerator;