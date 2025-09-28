import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Download, MessageCircle, User, Mail, Phone, Gift } from 'lucide-react';
interface LeadCaptureFormProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
}
const LeadCaptureForm: React.FC<LeadCaptureFormProps> = ({
  title = "Baixe seu ebook gratuito e fale com nossa IA agora mesmo!",
  subtitle = "🎁 Ebook Exclusivo: 'Como Usar Inteligência Artificial para Aumentar as Vendas em 2025'",
  ctaText = "Quero o Ebook Grátis + Falar com IA"
}) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    setIsSubmitting(true);
    try {
      // Prepare message for Chatvolt agent
      const message = `Novo lead capturado!
      
📝 DADOS DO LEAD:
👤 Nome: ${formData.nome}
📧 Email: ${formData.email}
📱 Telefone: ${formData.telefone}
🎯 Interesse: Ebook "Como Usar IA para Aumentar Vendas em 2025"
⏰ Data/Hora: ${new Date().toLocaleString('pt-BR')}

✅ Lead qualificado e pronto para atendimento!`;

      // Send to WhatsApp (fallback method)
      const whatsappURL = `https://wa.me/5547997194857?text=${encodeURIComponent(message)}`;

      // Open WhatsApp in new tab
      window.open(whatsappURL, '_blank');

      // Reset form
      setFormData({
        nome: '',
        email: '',
        telefone: ''
      });

      // Success feedback
      alert('✅ Seus dados foram enviados! Em breve você receberá o ebook e nossa IA entrará em contato.');
    } catch (error) {
      console.error('Erro ao enviar lead:', error);
      alert('❌ Erro ao enviar. Tente novamente ou entre em contato conosco diretamente.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return <Card className="w-full max-w-2xl mx-auto shadow-xl border-0 bg-gradient-to-br from-blue-50 to-white">
      
    </Card>;
};
export default LeadCaptureForm;