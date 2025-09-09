import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, CheckCircle, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface EbookFormProps {
  title?: string;
  description?: string;
}

const EbookForm: React.FC<EbookFormProps> = ({ 
  title = "📧 Ebook Exclusivo: Identidade Online Forte",
  description = "Receba grátis nosso guia completo com estratégias para fortalecer sua identidade digital e atrair mais clientes em 2025."
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting || isSubmitted) return; // Prevent multiple submissions
    
    setIsSubmitting(true);

    // Validação básica
    if (!formData.name?.trim() || !formData.phone?.trim() || !formData.email?.trim()) {
      toast({
        title: "Atenção",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast({
        title: "Email inválido",
        description: "Por favor, insira um email válido.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
      toast({
        title: "Sucesso!",
        description: "Ebook enviado para seu email. Verifique sua caixa de entrada.",
      });

      // Opcional: Redirecionar para WhatsApp
      const whatsappMessage = `Olá! Acabei de baixar o ebook sobre identidade digital. Gostaria de saber mais sobre os serviços da IAC Marketing.`;
      const whatsappUrl = `https://wa.me/5547997194857?text=${encodeURIComponent(whatsappMessage)}`;
      
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 3000);

    } catch (error) {
      toast({
        title: "Erro",
        description: "Houve um problema ao enviar. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-6 text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-green-800 mb-2">Ebook Enviado!</h3>
          <p className="text-green-700 mb-4">
            Verifique seu email. O ebook foi enviado e em breve você será redirecionado para nosso WhatsApp.
          </p>
          <p className="text-sm text-green-600">
            Dúvidas? Fale conosco no WhatsApp: (47) 99719-4857
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
      <CardHeader className="text-center">
        <CardTitle className="text-xl font-bold text-gray-900 flex items-center justify-center gap-2">
          <Download className="w-6 h-6 text-blue-600" />
          {title}
        </CardTitle>
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="text"
              name="name"
              placeholder="Seu nome completo *"
              value={formData.name}
              onChange={handleChange}
              required
              className="border-blue-200 focus:border-blue-400"
            />
          </div>
          
          <div>
            <Input
              type="tel"
              name="phone"
              placeholder="Seu telefone/WhatsApp *"
              value={formData.phone}
              onChange={handleChange}
              required
              className="border-blue-200 focus:border-blue-400"
            />
          </div>
          
          <div>
            <Input
              type="email"
              name="email"
              placeholder="Seu melhor email *"
              value={formData.email}
              onChange={handleChange}
              required
              className="border-blue-200 focus:border-blue-400"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Quero Meu Ebook Grátis!
              </>
            )}
          </Button>
          
          <p className="text-xs text-gray-500 text-center">
            * Campos obrigatórios. Seus dados estão seguros conosco.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default EbookForm;