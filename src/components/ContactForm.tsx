import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Zap } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const { toast } = useToast();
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

    // Monta mensagem formatada para WhatsApp
    const nome = formData.name || '';
    const email = formData.email || '';
    const telefone = formData.phone || '';
    const mensagem = formData.message || '';

    const linhas = [
      'Olá! Vim pelo site da IAC Marketing Digital.',
      '',
      `*Nome:* ${nome}`,
      `*E-mail:* ${email}`,
      telefone ? `*Telefone:* ${telefone}` : null,
      mensagem ? `*Mensagem:* ${mensagem}` : null,
    ].filter(Boolean);

    const urlWhatsApp = `https://wa.me/5511952137004?text=${encodeURIComponent(linhas.join('\n'))}`;

    // Abre WhatsApp em nova aba
    window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');

    // Exibe sucesso
    toast({
      title: "Recebemos sua mensagem! 🚀",
      description: "O WhatsApp foi aberto com seus dados."
    });

    // Limpa os campos
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <Card className="border-0 shadow-2xl w-full">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-lg">
        <CardTitle className="flex items-center space-x-2">
          <Zap className="w-6 h-6" />
          <span>Solicite Sua Proposta</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-gray-700 font-semibold">Nome Completo *</Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Seu nome completo"
              className="mt-2 border-gray-300 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-gray-700 font-semibold">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="seu@email.com"
              className="mt-2 border-gray-300 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <Label htmlFor="phone" className="text-gray-700 font-semibold">Telefone *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="+55 (47) 99719-4857"
              className="mt-2 border-gray-300 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <Label htmlFor="message" className="text-gray-700 font-semibold">Sobre o Projeto</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Descreva brevemente seu projeto..."
              className="mt-2 border-gray-300 focus:border-blue-500"
              rows={4}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white py-3 font-semibold"
          >
            <Send className="mr-2 w-4 h-4" />
            Enviar Mensagem
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
