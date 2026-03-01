
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, MessageCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; phone: string }) => void;
}

const siteTypes = [
  'Site Institucional',
  'Landing Page',
  'E-commerce',
  'Blog',
];

const extraServices = [
  'Gestão de Tráfego Pago',
  'SEO e Posicionamento',
  'Automação WhatsApp com I.A.',
  'Produção de Mídia',
  'Marketing de Conteúdo',
];

const WhatsAppModal = ({ isOpen, onClose, onSubmit }: WhatsAppModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    siteType: '',
    extraService: '',
    details: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha nome, e-mail e WhatsApp.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Obrigado! Redirecionando para o WhatsApp...",
      description: "Você será redirecionado em instantes."
    });

    // Build enriched message for WhatsApp
    const parts = [
      `🚀 *SOLICITAR ORÇAMENTO - IAC Marketing*`,
      ``,
      `👤 *Nome:* ${formData.name}`,
      `📧 *E-mail:* ${formData.email}`,
      `📱 *WhatsApp:* ${formData.phone}`,
    ];
    if (formData.siteType) parts.push(`🌐 *Tipo de site:* ${formData.siteType}`);
    if (formData.extraService) parts.push(`📌 *Serviço adicional:* ${formData.extraService}`);
    if (formData.details) parts.push(`💬 *Detalhes:* ${formData.details}`);
    parts.push(``, `_Enviado pelo formulário do site IAC Marketing_`);

    const message = parts.join('\n');
    const whatsappUrl = `https://wa.me/5511952137004?text=${encodeURIComponent(message)}`;

    // Pass data to parent handler (marks as submitted)
    onSubmit({ name: formData.name, email: formData.email, phone: formData.phone });

    // Reset
    setFormData({ name: '', email: '', phone: '', siteType: '', extraService: '', details: '' });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1200);
  };

  const handleClose = () => {
    setFormData({ name: '', email: '', phone: '', siteType: '', extraService: '', details: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <Card className="w-full max-w-lg border-0 shadow-2xl my-4">
        <CardHeader className="relative pb-4 pt-6 px-6">
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-muted-foreground hover:text-foreground rounded-full p-1 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
          <CardTitle className="text-2xl font-bold text-center">
            Solicite Seu Orçamento
          </CardTitle>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Após enviar, você será redirecionado para o WhatsApp
          </p>
        </CardHeader>
        <CardContent className="px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                type="text"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Nome Completo"
                className="h-12 text-base"
                required
              />
            </div>

            <div>
              <Input
                type="email"
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="E-mail"
                className="h-12 text-base"
                required
              />
            </div>

            <div>
              <Input
                type="tel"
                value={formData.phone}
                onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="WhatsApp"
                className="h-12 text-base"
                required
              />
            </div>

            <div>
              <Select
                value={formData.siteType}
                onValueChange={val => setFormData(prev => ({ ...prev, siteType: val }))}
              >
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Tipo de site desejado" />
                </SelectTrigger>
                <SelectContent>
                  {siteTypes.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select
                value={formData.extraService}
                onValueChange={val => setFormData(prev => ({ ...prev, extraService: val }))}
              >
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Outros Serviços (Opcional)" />
                </SelectTrigger>
                <SelectContent>
                  {extraServices.map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Textarea
                value={formData.details}
                onChange={e => setFormData(prev => ({ ...prev, details: e.target.value }))}
                placeholder="Conte mais detalhes sobre seu projeto..."
                className="text-base min-h-[100px]"
                rows={4}
              />
            </div>

            <Button
              type="submit"
              className="w-full h-14 text-lg font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-full"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              ENVIAR PARA WHATSAPP
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default WhatsAppModal;
