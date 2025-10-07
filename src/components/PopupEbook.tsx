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
    const {
      name,
      value
    } = e.target;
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
        setFormData({
          nome: '',
          email: '',
          telefone: '',
          mensagem: ''
        });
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
  return <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] animate-fade-in">
      
    </div>;
};
export default PopupEbook;