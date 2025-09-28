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
  const {
    toast
  } = useToast();
  const {
    markFormAsSubmitted
  } = useFormSubmissionContext();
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
  return <Card className="border-0 shadow-2xl w-full">
      
      
    </Card>;
};
export default ContactForm;