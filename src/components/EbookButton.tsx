import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Download, User, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface EbookButtonProps {
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
  buttonText?: string;
}

const EbookButton: React.FC<EbookButtonProps> = ({ 
  className = "", 
  variant = "default",
  size = "default",
  buttonText = "📚 Baixe Seu E-book Grátis"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: ''
  });
  const { toast } = useToast();

  const ebookURL = "https://docs.google.com/presentation/d/1uqShEmiZHghOdx-xZpOMa7i1KTsB8dHP/export/pdf";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nome.trim() || !formData.email.trim()) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha nome e email.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const params = new URLSearchParams({
        nome: formData.nome.trim(),
        email: formData.email.trim(),
        telefone: '',
        mensagem: 'Download E-book via botão'
      }).toString();
      
      const url = `https://script.google.com/macros/s/AKfycbzkjTsFxt3SGjspYgcwo-M86-jfyqwtr5hXfo_tdD-5WSPc_NjxpQjHg2DfU74wqmnz/exec?${params}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.status === "success") {
        toast({
          title: "🎉 Sucesso!",
          description: "E-book liberado para download!",
        });
        
        setFormData({ nome: '', email: '' });
        setIsOpen(false);
        
        // Abre o eBook após 1 segundo
        setTimeout(() => {
          window.open(ebookURL, "_blank");
        }, 1000);
      } else {
        throw new Error(data.message || 'Erro no envio');
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      toast({
        title: "Erro no envio",
        description: "Tente novamente em alguns instantes.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant={variant} 
          size={size} 
          className={`bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 transition-all duration-200 hover:scale-105 ${className}`}
        >
          {buttonText}
          <Download className="ml-2 w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-900">
            📚 Baixe Seu E-book Grátis!
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            Descubra como atrair 10x mais clientes em menos de 7 dias 🚀
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-sm font-medium">
              Nome completo *
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="nome"
                name="nome"
                type="text"
                placeholder="Seu nome completo"
                value={formData.nome}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              E-mail *
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>
          
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
          >
            {isSubmitting ? "Liberando..." : "🎯 Liberar E-book Agora"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EbookButton;