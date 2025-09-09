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
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
      setFormData({ nome: '', email: '', telefone: '' });
      
      // Success feedback
      alert('✅ Seus dados foram enviados! Em breve você receberá o ebook e nossa IA entrará em contato.');
      
    } catch (error) {
      console.error('Erro ao enviar lead:', error);
      alert('❌ Erro ao enviar. Tente novamente ou entre em contato conosco diretamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl border-0 bg-gradient-to-br from-blue-50 to-white">
      <CardContent className="p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mb-4">
            <Gift className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            {title}
          </h3>
          <p className="text-lg text-blue-700 font-semibold mb-6 bg-yellow-100 p-3 rounded-lg">
            {subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                name="nome"
                placeholder="Seu nome completo *"
                value={formData.nome}
                onChange={handleInputChange}
                required
                className="pl-12 py-3 text-lg border-2 border-gray-200 focus:border-blue-500 rounded-lg"
              />
            </div>
            
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="email"
                name="email"
                placeholder="seu.email@exemplo.com *"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="pl-12 py-3 text-lg border-2 border-gray-200 focus:border-blue-500 rounded-lg"
              />
            </div>
            
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="tel"
                name="telefone"
                placeholder="(00) 00000-0000 *"
                value={formData.telefone}
                onChange={handleInputChange}
                required
                className="pl-12 py-3 text-lg border-2 border-gray-200 focus:border-blue-500 rounded-lg"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {isSubmitting ? (
              'Enviando...'
            ) : (
              <>
                <Download className="w-5 h-5 mr-2" />
                {ctaText}
              </>
            )}
          </Button>

          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 mt-4">
            <div className="flex items-center">
              <MessageCircle className="w-4 h-4 mr-1 text-green-600" />
              <span>WhatsApp direto</span>
            </div>
            <div className="flex items-center">
              <Download className="w-4 h-4 mr-1 text-blue-600" />
              <span>Ebook gratuito</span>
            </div>
          </div>
        </form>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 text-center">
            📊 Seus dados são protegidos conforme a LGPD. Utilizamos apenas para envio do ebook e contato comercial.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default LeadCaptureForm;