
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Zap } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useFormSubmissionContext } from '../contexts/FormSubmissionContext';

const ContactForm = () => {
  const { toast } = useToast();
  const { markFormAsSubmitted } = useFormSubmissionContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha nome, email e telefone.",
        variant: "destructive"
      });
      return;
    }

    // Success message
    toast({
      title: "Perfeito! 🚀",
      description: "Redirecionando para o WhatsApp para finalizarmos seu projeto..."
    });

    // Mark form as submitted
    markFormAsSubmitted();

    // WhatsApp integration with correct number
    const message = `
🚀 *QUERO MEU SITE EM 1 DIA - IAC Marketing*

👤 *Nome:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Telefone:* ${formData.phone}
💬 *Sobre o Projeto:* ${formData.message}

*Quero garantir meu site profissional entregue hoje mesmo!*

_Enviado pelo site IAC Marketing_
    `;
    const whatsappUrl = `https://wa.me/5547997194857?text=${encodeURIComponent(message)}`;

    // Delay redirect to WhatsApp to show toast
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1500);

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <Card className="border-0 shadow-2xl w-full">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-lg px-4 sm:px-6 py-4 sm:py-6">
        <CardTitle className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
          <div className="flex items-center space-x-2">
            <Zap className="w-6 h-6" />
            <span className="text-lg sm:text-xl">Quero Meu Site Hoje</span>
          </div>
          <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
            ENTREGA EM 1 DIA
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Mobile: Single column layout, Desktop: Two columns for first row */}
          <div className="flex flex-col sm:grid sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="w-full">
              <Label htmlFor="name" className="text-gray-700 font-semibold text-base">Nome Completo *</Label>
              <Input 
                id="name" 
                type="text" 
                value={formData.name} 
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} 
                placeholder="Seu nome completo" 
                className="mt-3 border-gray-300 focus:border-blue-500 text-base py-3 px-4" 
                required 
              />
            </div>
            
            <div className="w-full">
              <Label htmlFor="phone" className="text-gray-700 font-semibold text-base">WhatsApp *</Label>
              <Input 
                id="phone" 
                type="tel" 
                value={formData.phone} 
                onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))} 
                placeholder="+55 (47) 99719-4857" 
                className="mt-3 border-gray-300 focus:border-blue-500 text-base py-3 px-4" 
                required 
              />
            </div>
          </div>

          <div className="w-full">
            <Label htmlFor="email" className="text-gray-700 font-semibold text-base">Email Profissional *</Label>
            <Input 
              id="email" 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))} 
              placeholder="seu@email.com" 
              required 
              className="mt-3 border-gray-300 focus:border-blue-500 text-base py-3 px-4 w-full rounded-sm" 
            />
          </div>

          <div className="w-full">
            <Label htmlFor="message" className="text-gray-700 font-semibold text-base">Conte sobre seu projeto</Label>
            <Textarea 
              id="message" 
              value={formData.message} 
              onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))} 
              placeholder="Descreva seu negócio, objetivos e o que espera do site..." 
              className="mt-3 border-gray-300 focus:border-blue-500 min-h-[120px] text-base py-3 px-4 w-full" 
            />
          </div>

          <Button 
            type="submit" 
            size="lg" 
            className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white py-4 px-3 text-sm font-semibold group rounded-md sm:text-base sm:px-6"
          >
            <Send className="mr-2 w-4 h-4 group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
            <span className="leading-tight">Quero Meu Site Hoje - Vamos Conversar!</span>
          </Button>

          <p className="text-sm text-gray-500 text-center px-2">
            ✓ Entrega garantida em 24h • ✓ Resposta imediata • ✓ Site profissional
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
