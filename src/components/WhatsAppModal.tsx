
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
  });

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

    const parts = [
      `🚀 *${t('form.whatsappHeader')}*`,
      ``,
      `👤 *${t('form.namePlaceholder')}:* ${formData.name}`,
      `📧 *${t('form.emailPlaceholder')}:* ${formData.email}`,
      `📱 *WhatsApp:* ${formData.phone}`,
      ``,
      `_${t('form.sentFrom')}_`,
    ];

    const message = parts.join('\n');
    const whatsappUrl = `https://wa.me/5511952137004?text=${encodeURIComponent(message)}`;

    onSubmit({ name: formData.name, email: formData.email, phone: formData.phone });
    setFormData({ name: '', email: '', phone: '' });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1200);
  };

  const handleClose = () => {
    setFormData({ name: '', email: '', phone: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-end sm:items-center justify-center overflow-y-auto">
      <Card className="w-full max-w-lg border-0 shadow-2xl sm:my-4 rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-y-auto">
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
        <CardContent className="px-5 sm:px-6 pb-6 pt-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder={t('form.namePlaceholder')}
              className="h-12 text-base w-full"
              required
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
