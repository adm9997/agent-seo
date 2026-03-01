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
    servico: '',
    orcamento: '',
    prazo: '',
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
      title: "Mensagem enviada! 🚀",
      description: "Recebemos seus dados. Entraremos em contato em breve!"
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      servico: '',
      orcamento: '',
      prazo: '',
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
            <Label htmlFor="name" className="text-gray-700 font-semibold text-xs tracking-widest uppercase">Nome Completo *</Label>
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
            <Label htmlFor="email" className="text-gray-700 font-semibold text-xs tracking-widest uppercase">Email *</Label>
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
            <Label htmlFor="phone" className="text-gray-700 font-semibold text-xs tracking-widest uppercase">Telefone *</Label>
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
            <Label htmlFor="servico" className="text-gray-700 font-semibold text-xs tracking-widest uppercase">Serviço *</Label>
            <select
              id="servico"
              name="servico"
              value={formData.servico}
              onChange={e => setFormData(prev => ({ ...prev, servico: e.target.value }))}
              className="w-full mt-2 bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm outline-none focus:border-blue-500 appearance-none cursor-pointer"
              required
            >
              <option value="" disabled>Selecione um serviço...</option>
              <option value="site-24h">🌐 Website em 24h</option>
              <option value="loja-online">🛒 Loja Online (E-commerce)</option>
              <option value="landing-page">📄 Landing Page</option>
              <option value="seo">🔍 SEO & Posicionamento Google</option>
              <option value="google-ads">📢 Google Ads</option>
              <option value="social-media">📱 Gestão de Redes Sociais</option>
              <option value="branding">🎨 Identidade Visual & Branding</option>
              <option value="outro">💬 Outro / Não tenho certeza</option>
            </select>
          </div>

          <div>
            <Label htmlFor="orcamento" className="text-gray-700 font-semibold text-xs tracking-widest uppercase">Orçamento</Label>
            <select
              id="orcamento"
              name="orcamento"
              value={formData.orcamento}
              onChange={e => setFormData(prev => ({ ...prev, orcamento: e.target.value }))}
              className="w-full mt-2 bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm outline-none focus:border-blue-500 appearance-none cursor-pointer"
            >
              <option value="" disabled>Selecione uma faixa...</option>
              <option value="ate-500">Até €500</option>
              <option value="500-1000">€500 – €1.000</option>
              <option value="1000-3000">€1.000 – €3.000</option>
              <option value="3000-5000">€3.000 – €5.000</option>
              <option value="acima-5000">Acima de €5.000</option>
              <option value="a-definir">A definir / Não sei ainda</option>
            </select>
          </div>

          <div>
            <Label htmlFor="prazo" className="text-gray-700 font-semibold text-xs tracking-widest uppercase">Prazo</Label>
            <select
              id="prazo"
              name="prazo"
              value={formData.prazo}
              onChange={e => setFormData(prev => ({ ...prev, prazo: e.target.value }))}
              className="w-full mt-2 bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm outline-none focus:border-blue-500 appearance-none cursor-pointer"
            >
              <option value="" disabled>Selecione o prazo...</option>
              <option value="urgente">⚡ Urgente (24–48h)</option>
              <option value="1-semana">📅 1 Semana</option>
              <option value="15-dias">🗓️ 15 Dias</option>
              <option value="1-mes">📆 1 Mês</option>
              <option value="sem-pressa">😌 Sem pressão</option>
            </select>
          </div>

          <div>
            <Label htmlFor="message" className="text-gray-700 font-semibold text-xs tracking-widest uppercase">Sobre o Projeto</Label>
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
