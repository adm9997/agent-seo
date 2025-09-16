import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, Bot, Clock, Users, TrendingUp, CheckCircle, 
  MessageSquare, Calendar, FileText, UserCheck, HeartHandshake,
  Database, Star, Target, Zap, Shield, Phone
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navigation from '../components/Navigation';
import { useFormSubmissionContext } from '../contexts/FormSubmissionContext';
import { useToast } from "@/hooks/use-toast";
import WhatsAppButton from '../components/WhatsAppButton';

const AgenteIA = () => {
  const { toast } = useToast();
  const { markFormAsSubmitted } = useFormSubmissionContext();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    empresa: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.email) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha nome, telefone e email.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Perfeito! 🚀",
      description: "Redirecionando para o WhatsApp para sua cotação personalizada..."
    });

    markFormAsSubmitted();

    const message = `
🤖 *QUERO COTAÇÃO AGENTE IA - IAC MARKETING*

👤 *Nome:* ${formData.name}
🏢 *Empresa:* ${formData.empresa}
📱 *WhatsApp:* ${formData.phone}
📧 *Email:* ${formData.email}

*Quero descobrir quanto meu Agente IA vai economizar!*

_Enviado pelo site IAC Marketing_
    `;
    
    const whatsappUrl = `https://wa.me/5547997194857?text=${encodeURIComponent(message)}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsPopupOpen(false);
    }, 1500);

    setFormData({ name: '', empresa: '', phone: '', email: '' });
  };

  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 text-lg font-bold mb-6">
              🤖 AGENTE IA COMPLETO
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Transforme cada lead em cliente
              <span className="text-blue-600 block">24 horas por dia</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-700 mb-4 font-semibold">
              Seu Agente IA fecha vendas sem salário, férias ou café
            </p>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-12">
              Implementamos seu Agente IA completo em 72 horas. Você economiza no mínimo R$ 30.396 por ano. 
              Tudo pronto para usar, sem complicação.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={openPopup} size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg group">
                Receber Cotação Personalizada
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mt-12 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">72h</div>
                <div className="text-sm text-gray-500">Implementação</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">R$ 30.396</div>
                <div className="text-sm text-gray-500">Economia Mínima/Ano</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">24/7</div>
                <div className="text-sm text-gray-500">Funcionamento</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O que é um Agente IA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Seu funcionário digital que nunca para
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Um Agente IA é um assistente inteligente que trabalha 24 horas por dia capturando leads, 
              qualificando clientes e fechando vendas pelo WhatsApp automaticamente.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <MessageSquare className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl font-bold">Agente Secretária</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Responde perguntas frequentes</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Agenda consultas e reuniões</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Coleta dados dos clientes</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Qualifica leads automaticamente</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Target className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl font-bold">Agente Vendedor</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Apresenta produtos e serviços</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Gera propostas personalizadas</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Faz follow-up dos interessados</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Fecha vendas automaticamente</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Box Explicativo Especial */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 text-center max-w-2xl mx-auto">
            <Bot className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🤖 O que é um Agente IA?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold">Secretária</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold">Vendedora</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold">Ambos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Você está perdendo <span className="text-red-600">NO MÍNIMO R$ 30.396</span> por ano
            </h2>
            <p className="text-xl text-gray-600">E provavelmente muito mais que isso</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border border-red-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Custo funcionário</h3>
                <div className="text-3xl font-bold text-red-600 mb-2">R$ 2.830/mês</div>
                <p className="text-gray-600">Salário + encargos + benefícios</p>
              </CardContent>
            </Card>

            <Card className="text-center border border-orange-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Trabalha só</h3>
                <div className="text-3xl font-bold text-orange-600 mb-2">176h</div>
                <p className="text-gray-600">Por mês (8h/dia útil)</p>
              </CardContent>
            </Card>

            <Card className="text-center border border-yellow-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Perde</h3>
                <div className="text-3xl font-bold text-yellow-600 mb-2">70%</div>
                <p className="text-gray-600">Dos leads por demora</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solução */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Seu Agente IA trabalha <span className="text-blue-600">720 horas por R$ 297/mês</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border border-blue-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">24/7/365</h3>
                <p className="text-gray-600 text-sm">Nunca para, nunca dorme</p>
              </CardContent>
            </Card>

            <Card className="text-center border border-green-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Resposta Imediata</h3>
                <p className="text-gray-600 text-sm">Atende em segundos</p>
              </CardContent>
            </Card>

            <Card className="text-center border border-purple-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">100% Qualifica</h3>
                <p className="text-gray-600 text-sm">Todos os leads são trabalhados</p>
              </CardContent>
            </Card>

            <Card className="text-center border border-yellow-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Mais Vendas</h3>
                <p className="text-gray-600 text-sm">Conversão até 300% maior</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ROI - Tabela Comparativa */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Compare os Custos e Resultados
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-lg font-bold text-gray-900">Aspecto</th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-red-600">Funcionário Humano</th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-blue-600">Agente IA</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-6 py-4 font-semibold">Custo Mensal</td>
                  <td className="px-6 py-4 text-center text-red-600 font-bold">R$ 2.830</td>
                  <td className="px-6 py-4 text-center text-blue-600 font-bold">R$ 297</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-6 py-4 font-semibold">Horas Trabalhadas/Mês</td>
                  <td className="px-6 py-4 text-center">176h</td>
                  <td className="px-6 py-4 text-center text-blue-600 font-bold">720h</td>
                </tr>
                <tr className="border-b">
                  <td className="px-6 py-4 font-semibold">Disponibilidade</td>
                  <td className="px-6 py-4 text-center">Horário Comercial</td>
                  <td className="px-6 py-4 text-center text-blue-600 font-bold">24/7/365</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-6 py-4 font-semibold">Taxa de Conversão</td>
                  <td className="px-6 py-4 text-center">30% dos leads</td>
                  <td className="px-6 py-4 text-center text-blue-600 font-bold">90% dos leads</td>
                </tr>
                <tr className="border-b">
                  <td className="px-6 py-4 font-semibold">Custo Anual</td>
                  <td className="px-6 py-4 text-center text-red-600 font-bold">R$ 33.960</td>
                  <td className="px-6 py-4 text-center text-blue-600 font-bold">R$ 3.564</td>
                </tr>
                <tr className="bg-green-50">
                  <td className="px-6 py-4 font-bold text-lg">Economia Anual</td>
                  <td className="px-6 py-4 text-center">-</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold text-xl">R$ 30.396</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-center mt-8">
            <p className="text-lg text-gray-600 mb-4">
              <strong>Com 2 funcionários → Economia de R$ 60.792 por ano</strong>
            </p>
            <Button onClick={openPopup} size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4">
              Quero Economizar R$ 30.396/Ano
            </Button>
          </div>
        </div>
      </section>

      {/* Funções do Agente */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              O que seu Agente IA faz automaticamente
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">FAQ Inteligente</h3>
                <p className="text-gray-600">Responde perguntas frequentes instantaneamente</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <UserCheck className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Qualificação de Leads</h3>
                <p className="text-gray-600">Identifica leads quentes automaticamente</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Calendar className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Agendamento</h3>
                <p className="text-gray-600">Agenda consultas e reuniões direto na agenda</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <FileText className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Propostas Automáticas</h3>
                <p className="text-gray-600">Gera e envia propostas personalizadas</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <HeartHandshake className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Follow-up Inteligente</h3>
                <p className="text-gray-600">Segue clientes até fecharem negócio</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Database className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Coleta de Dados</h3>
                <p className="text-gray-600">Organiza informações de todos os clientes</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Como Funciona em <span className="text-blue-600">72 Horas</span>
            </h2>
            <p className="text-xl text-blue-600 font-semibold">Do início ao funcionamento completo</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border border-blue-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-lg">
                  1
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Dia 1: Análise</h3>
                <p className="text-gray-600">
                  Analisamos seu negócio, público-alvo e processo de vendas para personalizar o agente
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border border-green-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-lg">
                  2
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Dia 2-3: Configuração</h3>
                <p className="text-gray-600">
                  Configuramos e treinamos o agente com suas informações e processos específicos
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border border-purple-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-lg">
                  3
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Dia 3: Funcionando</h3>
                <p className="text-gray-600">
                  Seu agente está pronto e funcionando 24/7, capturando e convertendo leads
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-24 h-24 text-blue-600 mx-auto mb-8" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Garantia de 30 dias ou dinheiro de volta
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Testamos por 30 dias. Se não economizar pelo menos R$ 2.000 no primeiro mês, 
            devolvemos 100% do seu investimento.
          </p>
          <Button onClick={openPopup} size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Quero Testar Sem Risco
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Perguntas Frequentes
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left font-semibold">
                Como funciona a implementação em 72 horas?
              </AccordionTrigger>
              <AccordionContent>
                Nossa equipe especializada analisa seu negócio no primeiro dia, configura e treina o agente 
                nos dias 2 e 3. No terceiro dia, seu Agente IA já está funcionando e capturando leads 24/7.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left font-semibold">
                Preciso de conhecimento técnico para usar?
              </AccordionTrigger>
              <AccordionContent>
                Não! Entregamos tudo 100% pronto e funcionando. Você só precisa acompanhar os resultados 
                através do painel que fornecemos. É plug-and-play.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left font-semibold">
                O agente funciona em qualquer tipo de negócio?
              </AccordionTrigger>
              <AccordionContent>
                Sim! Já implementamos em restaurantes, clínicas, escritórios, lojas, consultórios, 
                prestadores de serviços e muitos outros segmentos com excelentes resultados.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left font-semibold">
                Como é calculada a economia de R$ 30.396?
              </AccordionTrigger>
              <AccordionContent>
                É o custo médio anual de 1 funcionário (R$ 33.960) menos o custo do Agente IA (R$ 3.564). 
                Isso considerando apenas salário, encargos e benefícios básicos. Com produtividade maior, 
                a economia real é muito superior.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left font-semibold">
                E se eu não ficar satisfeito com os resultados?
              </AccordionTrigger>
              <AccordionContent>
                Oferecemos 30 dias de garantia total. Se o Agente IA não economizar pelo menos R$ 2.000 
                no primeiro mês ou você não ficar satisfeito, devolvemos 100% do investimento.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-500 px-6 py-2 text-base font-bold mb-6">
            🔥 APENAS 2 VAGAS ESTE MÊS
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Pare de Perder R$ 30.396 por Ano
          </h2>
          <p className="text-xl mb-8">
            Implemente seu Agente IA em 72 horas e comece a economizar hoje mesmo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button onClick={openPopup} size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 font-bold">
              Receber Cotação Agora
            </Button>
          </div>
          <div className="flex items-center justify-center text-blue-100">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
            <span>🟢 12 pessoas online agora</span>
          </div>
        </div>
      </section>

      {/* Footer placeholder */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-8">
            <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="w-10 h-10" />
            <span className="text-2xl font-bold">IAC Marketing</span>
          </div>
          <p className="text-gray-400 mb-4">
            Especialistas em Agentes IA para Pequenas e Médias Empresas
          </p>
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <Phone className="w-4 h-4" />
            <span>(47) 99719-4857</span>
          </div>
        </div>
      </footer>

      {/* Modal Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-scale-in">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <span className="sr-only">Fechar</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="text-center mb-6">
              <Bot className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Descubra quanto seu Agente IA vai economizar
              </h3>
              <p className="text-gray-600">
                Receba uma cotação personalizada em minutos
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="popup-name" className="text-gray-700 font-medium">Nome completo *</Label>
                <Input
                  id="popup-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Seu nome completo"
                  className="mt-1"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="popup-empresa" className="text-gray-700 font-medium">Empresa</Label>
                <Input
                  id="popup-empresa"
                  type="text"
                  value={formData.empresa}
                  onChange={(e) => setFormData({...formData, empresa: e.target.value})}
                  placeholder="Nome da sua empresa"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="popup-phone" className="text-gray-700 font-medium">WhatsApp *</Label>
                <Input
                  id="popup-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="(47) 99999-9999"
                  className="mt-1"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="popup-email" className="text-gray-700 font-medium">Email *</Label>
                <Input
                  id="popup-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="seu@email.com"
                  className="mt-1"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 mt-6">
                Receber Cotação Personalizada
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgenteIA;