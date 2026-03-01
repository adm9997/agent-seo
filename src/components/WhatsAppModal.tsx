import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, MessageCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from '@/contexts/LanguageContext';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; phone: string }) => void;
}

const WhatsAppModal = ({ isOpen, onClose, onSubmit }: WhatsAppModalProps) => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    siteType: '',
    extraService: '',
    details: '',
  });

  const siteTypes = [
    t('form.siteType.institutional'),
    t('form.siteType.landing'),
    t('form.siteType.ecommerce'),
    t('form.siteType.blog'),
  ];

  const extraServices = [
    t('form.extra.traffic'),
    t('form.extra.seo'),
    t('form.extra.whatsapp'),
    t('form.extra.media'),
    t('form.extra.content'),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: t('form.validation.title'),
        description: t('form.validation.required'),
        variant: "destructive"
      });
      return;
    }

    toast({
      title: t('form.success.title'),
      description: t('form.success.desc')
    });

    const parts = [
      `🚀 *${t('form.whatsapp.header')}*`,
      ``,
      `👤 *${t('form.label.name')}:* ${formData.name}`,
      `📧 *${t('form.label.email')}:* ${formData.email}`,
      `📱 *WhatsApp:* ${formData.phone}`,
    ];
    if (formData.siteType) parts.push(`🌐 *${t('form.label.siteType')}:* ${formData.siteType}`);
    if (formData.extraService) parts.push(`📌 *${t('form.label.extraService')}:* ${formData.extraService}`);
    if (formData.details) parts.push(`💬 *${t('form.label.details')}:* ${formData.details}`);
    parts.push(``, `_${t('form.whatsapp.footer')}_`);

    const message = parts.join('\n');
    const whatsappUrl = `https://wa.me/5511952137004?text=${encodeURIComponent(message)}`;

    onSubmit({ name: formData.name, email: formData.email, phone: formData.phone });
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
            aria-label={t('form.close')}
          >
            <X className="w-5 h-5" />
          </button>
          <CardTitle className="text-2xl font-bold text-center">
            {t('form.title')}
          </CardTitle>
          <p className="text-center text-muted-foreground text-sm mt-1">
            {t('form.subtitle')}
          </p>
        </CardHeader>
        <CardContent className="px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder={t('form.placeholder.name')}
              className="h-12 text-base"
              required
            />
            <Input
              type="email"
              value={formData.email}
              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder={t('form.placeholder.email')}
              className="h-12 text-base"
              required
            />
            <Input
              type="tel"
              value={formData.phone}
              onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="WhatsApp"
              className="h-12 text-base"
              required
            />
            <Select
              value={formData.siteType}
              onValueChange={val => setFormData(prev => ({ ...prev, siteType: val }))}
            >
              <SelectTrigger className="h-12 text-base">
                <SelectValue placeholder={t('form.placeholder.siteType')} />
              </SelectTrigger>
              <SelectContent>
                {siteTypes.map(st => (
                  <SelectItem key={st} value={st}>{st}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={formData.extraService}
              onValueChange={val => setFormData(prev => ({ ...prev, extraService: val }))}
            >
              <SelectTrigger className="h-12 text-base">
                <SelectValue placeholder={t('form.placeholder.extraService')} />
              </SelectTrigger>
              <SelectContent>
                {extraServices.map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Textarea
              value={formData.details}
              onChange={e => setFormData(prev => ({ ...prev, details: e.target.value }))}
              placeholder={t('form.placeholder.details')}
              className="text-base min-h-[100px]"
              rows={4}
            />
            <Button
              type="submit"
              className="w-full h-14 text-lg font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-full"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              {t('form.submit')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default WhatsAppModal;
