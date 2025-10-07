import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const PopupEbook: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackColor, setFeedbackColor] = useState('black');
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });

  const ebookURL = "https://docs.google.com/presentation/d/1uqShEmiZHghOdx-xZpOMa7i1KTsB8dHP/export/pdf";

  useEffect(() => {
    const delay = window.innerWidth < 768 ? 5000 : 3000;
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(formData).toString();
    const url = `https://script.google.com/macros/s/AKfycbzkjTsFxt3SGjspYgcwo-M86-jfyqwtr5hXfo_tdD-5WSPc_NjxpQjHg2DfU74wqmnz/exec?${params}`;

    setFeedback("Enviando...");
    setFeedbackColor("black");

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === "success") {
        setFeedback("🎉 E-book pronto para download!");
        setFeedbackColor("green");
        setFormData({ nome: '', email: '', telefone: '', mensagem: '' });

        setTimeout(() => {
          window.open(ebookURL, "_blank");
          setIsVisible(false);
        }, 1000);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      setFeedback("Erro ao enviar. Tente novamente.");
      setFeedbackColor("red");
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] animate-fade-in">
      <div className="bg-white p-8 rounded-[20px] max-w-[400px] w-[90%] text-center relative animate-scale-in">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-4 text-2xl cursor-pointer hover:text-gray-600 transition-colors"
          aria-label="Fechar popup"
        >
          <X size={24} />
        </button>
        
        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm animate-pulse mb-4 inline-block">
          OFERTA LIMITADA
        </div>
        
        <h2 className="text-xl font-bold mb-2">📚 Baixe Seu E-book Grátis!</h2>
        <p className="mb-6 text-gray-600">Descubra como atrair 10x mais clientes em menos de 7 dias 🚀</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="nome"
            placeholder="Seu Nome"
            value={formData.nome}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Seu E-mail"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="text"
            name="telefone"
            placeholder="Seu WhatsApp (opcional)"
            value={formData.telefone}
            onChange={handleInputChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <textarea
            name="mensagem"
            placeholder="Mensagem (opcional)"
            value={formData.mensagem}
            onChange={handleInputChange}
            rows={3}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
          />
          
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white border-none p-3 rounded-lg text-lg font-medium transition-colors cursor-pointer mt-4"
          >
            Quero Meu E-book Grátis
          </button>
        </form>

        {feedback && (
          <div 
            className="mt-4 font-bold"
            style={{ color: feedbackColor }}
          >
            {feedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default PopupEbook;