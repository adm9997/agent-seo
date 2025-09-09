
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, MessageCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; phone: string }) => void;
}

const WhatsAppModal = ({ isOpen, onClose, onSubmit }: WhatsAppModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive"
      });
      return;
    }

    // Success message
    toast({
      title: "Obrigado! Redirecionando para o WhatsApp...",
      description: "Você será redirecionado em instantes."
    });

    // Submit data and close modal
    onSubmit(formData);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: ''
    });
  };

  const handleClose = () => {
    setFormData({
      name: '',
      email: '',
      phone: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-t-lg relative">
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-white hover:bg-white/20 rounded-full p-1 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
          <CardTitle className="flex items-center space-x-2">
            <MessageCircle className="w-6 h-6" />
            <span>Vamos Conversar no WhatsApp!</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="modal-name" className="text-gray-700 font-semibold">Nome Completo *</Label>
              <Input 
                id="modal-name" 
                type="text" 
                value={formData.name} 
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} 
                placeholder="Seu nome completo" 
                className="mt-2 border-gray-300 focus:border-green-500"
                required 
              />
            </div>
            
            <div>
              <Label htmlFor="modal-email" className="text-gray-700 font-semibold">Email *</Label>
              <Input 
                id="modal-email" 
                type="email" 
                value={formData.email} 
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))} 
                placeholder="seu@email.com" 
                className="mt-2 border-gray-300 focus:border-green-500"
                required 
              />
            </div>

            <div>
              <Label htmlFor="modal-phone" className="text-gray-700 font-semibold">Telefone/WhatsApp *</Label>
              <Input 
                id="modal-phone" 
                type="tel" 
                value={formData.phone} 
                onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))} 
                placeholder="+55 (47) 99719-4857" 
                className="mt-2 border-gray-300 focus:border-green-500"
                required 
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white py-3 font-semibold"
            >
              Enviar e Ir para WhatsApp
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default WhatsAppModal;
