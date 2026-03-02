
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
    company: '',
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
        title: t('form.requiredTitle'),
        description: t('form.requiredDesc'),
        variant: "destructive"
      });
      return;
    }

    toast({
      title: t('form.successTitle'),
      description: t('form.successDesc')
    });

    const companyPart = formData.company ? ` ${t('form.whatsapp.fromCompany')} ${formData.company}` : '';
    const parts = [
      `${t('form.whatsapp.greeting')} ${formData.name}${companyPart}.`,
      ``,
      `${t('form.whatsapp.wantQuote')}`,
    ];
    if (formData.siteType) parts.push(`🌐 ${t('form.siteTypePlaceholder')}: ${formData.siteType}`);
    if (formData.extraService) parts.push(`📌 ${t('form.extraPlaceholder')}: ${formData.extraService}`);
    if (formData.details) parts.push(`💬 ${formData.details}`);
    parts.push(
      ``,
      `📱 WhatsApp: ${formData.phone}`,
      `📧 E-mail: ${formData.email}`,
    );

    const message = parts.join('\n');
    const whatsappUrl = `https://wa.me/5511952137004?text=${encodeURIComponent(message)}`;

    onSubmit({ name: formData.name, email: formData.email, phone: formData.phone });
    setFormData({ name: '', company: '', email: '', phone: '', siteType: '', extraService: '', details: '' });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1200);
  };

  const handleClose = () => {
    setFormData({ name: '', company: '', email: '', phone: '', siteType: '', extraService: '', details: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-end sm:items-center justify-center">
      <Card className="w-full max-w-lg border-0 shadow-2xl sm:my-4 rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-y-auto" style={{ overflow: 'visible' }}>
        <CardHeader className="relative pb-3 pt-5 px-5 sm:px-6 sticky top-0 bg-white z-10 border-b border-gray-100">
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-muted-foreground hover:text-foreground rounded-full p-1 transition-colors"
            aria-label={t('form.close')}
          >
            <X className="w-5 h-5" />
          </button>
          <CardTitle className="text-xl sm:text-2xl font-bold text-center pr-6">
            {t('form.title')}
          </CardTitle>
          <p className="text-center text-muted-foreground text-sm mt-1">
            {t('form.subtitle')}
          </p>
        </CardHeader>
        <CardContent className="px-5 sm:px-6 pb-6 pt-4" style={{ overflow: 'visible' }}>
          <form onSubmit={handleSubmit} className="space-y-4" style={{ overflow: 'visible' }}>
            <Input
              type="text"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder={t('form.namePlaceholder')}
              className="h-12 text-base w-full"
              required
            />
            <Input
              type="text"
              value={formData.company}
              onChange={e => setFormData(prev => ({ ...prev, company: e.target.value }))}
              placeholder={t('form.companyPlaceholder')}
              className="h-12 text-base w-full"
            />
            <Input
              type="email"
              value={formData.email}
              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder={t('form.emailPlaceholder')}
              className="h-12 text-base w-full"
              required
            />
            <Input
              type="tel"
              value={formData.phone}
              onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="WhatsApp"
              className="h-12 text-base w-full"
              required
            />
            <Select
              value={formData.siteType}
              onValueChange={val => setFormData(prev => ({ ...prev, siteType: val }))}
            >
              <SelectTrigger className="h-12 text-base w-full">
                <SelectValue placeholder={t('form.siteTypePlaceholder')} />
              </SelectTrigger>
              <SelectContent>
                {siteTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={formData.extraService}
              onValueChange={val => setFormData(prev => ({ ...prev, extraService: val }))}
            >
              <SelectTrigger className="h-12 text-base w-full">
                <SelectValue placeholder={t('form.extraPlaceholder')} />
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
              placeholder={t('form.detailsPlaceholder')}
              className="text-base min-h-[80px] w-full"
              rows={3}
            />
            <div className="sticky bottom-0 bg-white pt-3 -mx-5 px-5 sm:-mx-6 sm:px-6 pb-1">
              <Button
                type="submit"
                className="w-full h-14 text-lg font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-full"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                {t('form.submit')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default WhatsAppModal;
