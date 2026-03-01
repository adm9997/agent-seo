import React, { useState } from 'react';
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha nome, email e telefone.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Mensagem enviada! 🚀",
      description: "Recebemos seus dados. Entraremos em contato em breve!"
    });

    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-white/70 text-xs font-semibold tracking-widest uppercase mb-2">
          Nome Completo *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
          placeholder="Seu nome completo"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm outline-none focus:border-blue-500/60 transition-all"
          required
        />
      </div>

      <div>
        <label className="block text-white/70 text-xs font-semibold tracking-widest uppercase mb-2">
          Email *
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
          placeholder="seu@exemplo.com"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm outline-none focus:border-blue-500/60 transition-all"
          required
        />
      </div>

      <div>
        <label className="block text-white/70 text-xs font-semibold tracking-widest uppercase mb-2">
          Telefone / WhatsApp *
        </label>
        <input
          type="tel"
          value={formData.phone}
          onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
          placeholder="+351 9xx xxx xxx"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm outline-none focus:border-blue-500/60 transition-all"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full mt-6 py-4 bg-blue-600 text-white font-black text-sm tracking-[3px] uppercase rounded-xl transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] active:scale-[0.98] cursor-pointer"
      >
        Enviar Mensagem →
      </button>
    </form>
  );
};

export default ContactForm;
