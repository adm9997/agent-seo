import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, Target, TrendingUp, Award, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface Question {
  id: number;
  question: string;
  options: Array<{
    text: string;
    value: number;
  }>;
}

interface LeadData {
  name: string;
  email: string;
  phone: string;
  company: string;
}

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [leadData, setLeadData] = useState<LeadData>({
    name: '',
    email: '',
    phone: '',
    company: ''
  });

  const questions: Question[] = [
    {
      id: 1,
      question: "Seu negócio possui um site profissional?",
      options: [
        { text: "Não, ainda não temos site", value: 0 },
        { text: "Sim, mas está desatualizado", value: 1 },
        { text: "Sim, temos um site básico", value: 2 },
        { text: "Sim, temos um site moderno e otimizado", value: 3 }
      ]
    },
    {
      id: 2,
      question: "Como está a presença da sua empresa nas redes sociais?",
      options: [
        { text: "Não temos perfis nas redes sociais", value: 0 },
        { text: "Temos perfis, mas pouco ativos", value: 1 },
        { text: "Postamos regularmente, mas sem estratégia", value: 2 },
        { text: "Temos estratégia definida e conteúdo planejado", value: 3 }
      ]
    },
    {
      id: 3,
      question: "Você investe em Google Ads ou Facebook Ads?",
      options: [
        { text: "Nunca investi em anúncios online", value: 0 },
        { text: "Já testei, mas sem sucesso", value: 1 },
        { text: "Invisto ocasionalmente", value: 2 },
        { text: "Invisto regularmente com bons resultados", value: 3 }
      ]
    },
    {
      id: 4,
      question: "Como você acompanha os resultados do marketing digital?",
      options: [
        { text: "Não acompanho métricas", value: 0 },
        { text: "Olho apenas curtidas e comentários", value: 1 },
        { text: "Acompanho algumas métricas básicas", value: 2 },
        { text: "Uso ferramentas profissionais de análise", value: 3 }
      ]
    },
    {
      id: 5,
      question: "Seu negócio aparece no Google quando alguém pesquisa por seu segmento na sua região?",
      options: [
        { text: "Não sei / Não aparece", value: 0 },
        { text: "Aparece apenas na segunda página", value: 1 },
        { text: "Aparece na primeira página às vezes", value: 2 },
        { text: "Sempre aparece entre os primeiros resultados", value: 3 }
      ]
    },
    {
      id: 6,
      question: "Como você captura leads (potenciais clientes) online?",
      options: [
        { text: "Não tenho estratégia para capturar leads", value: 0 },
        { text: "Apenas através de contato no site/redes sociais", value: 1 },
        { text: "Uso formulários básicos", value: 2 },
        { text: "Tenho múltiplas estratégias (formulários, chatbots, ímãs digitais)", value: 3 }
      ]
    },
    {
      id: 7,
      question: "Você tem uma estratégia de email marketing?",
      options: [
        { text: "Não envio emails para clientes", value: 0 },
        { text: "Envio emails esporadicamente", value: 1 },
        { text: "Envio newsletters regulares", value: 2 },
        { text: "Tenho sequências automatizadas e segmentadas", value: 3 }
      ]
    },
    {
      id: 8,
      question: "Como você gerencia o relacionamento com clientes online?",
      options: [
        { text: "Não tenho gestão organizada", value: 0 },
        { text: "Uso apenas WhatsApp ou telefone", value: 1 },
        { text: "Tenho algumas ferramentas básicas", value: 2 },
        { text: "Uso CRM e automação de relacionamento", value: 3 }
      ]
    },
    {
      id: 9, 
      question: "Qual é a origem da maioria dos seus clientes atualmente?",
      options: [
        { text: "Indicação boca a boca", value: 0 },
        { text: "Clientes que passam na frente da loja", value: 1 },
        { text: "Mix entre online e offline", value: 2 },
        { text: "Principalmente canais digitais", value: 3 }
      ]
    },
    {
      id: 10,
      question: "Você acompanha o que falam da sua marca online?",
      options: [
        { text: "Não monitoro comentários ou avaliações", value: 0 },
        { text: "Olho ocasionalmente", value: 1 },
        { text: "Acompanho regularmente as principais plataformas", value: 2 },
        { text: "Tenho monitoramento automático e respondo rapidamente", value: 3 }
      ]
    },
    {
      id: 11,
      question: "Como você se mantém atualizado com as tendências digitais do seu setor?",
      options: [
        { text: "Não acompanho tendências digitais", value: 0 },
        { text: "Leio sobre o assunto ocasionalmente", value: 1 },
        { text: "Sigo alguns perfis e blogs do setor", value: 2 },
        { text: "Participo de cursos, eventos e tenho mentores", value: 3 }
      ]
    },
    {
      id: 12,
      question: "Qual é o seu orçamento mensal destinado ao marketing digital?",
      options: [
        { text: "Não tenho orçamento definido", value: 0 },
        { text: "Menos de R$ 500/mês", value: 1 },
        { text: "Entre R$ 500 e R$ 2.000/mês", value: 2 },
        { text: "Mais de R$ 2.000/mês", value: 3 }
      ]
    }
  ];

  const totalQuestions = questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleOptionSelect = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowLeadCapture(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!leadData.name || !leadData.email || !leadData.phone) {
      toast.error('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    // Aqui você pode adicionar a lógica para enviar os dados para o CRM
    console.log('Lead data:', leadData);
    console.log('Answers:', answers);

    setShowResult(true);
    setShowLeadCapture(false);
    
    toast.success('Obrigado! Seu resultado está pronto!');
  };

  const calculateScore = () => {
    const totalScore = answers.reduce((sum, answer) => sum + answer, 0);
    const maxScore = totalQuestions * 3;
    return Math.round((totalScore / maxScore) * 100);
  };

  const getResultData = () => {
    const percentage = calculateScore();
    
    if (percentage <= 25) {
      return {
        title: "Iniciante Digital",
        icon: <Target className="w-16 h-16 text-red-500" />,
        color: "from-red-500 to-orange-500",
        description: "Você está começando sua jornada digital. É hora de dar os primeiros passos para estabelecer uma presença online sólida!",
        recommendations: [
          "Criar um site profissional",
          "Definir presença nas redes sociais",
          "Configurar Google Meu Negócio",
          "Desenvolver estratégia básica de conteúdo"
        ]
      };
    } else if (percentage <= 50) {
      return {
        title: "Em Desenvolvimento",
        icon: <TrendingUp className="w-16 h-16 text-yellow-500" />,
        color: "from-yellow-500 to-orange-500",
        description: "Você já tem alguma presença digital, mas há muito espaço para melhorar e otimizar seus resultados.",
        recommendations: [
          "Otimizar site para SEO",
          "Implementar estratégia de conteúdo",
          "Começar com anúncios pagos",
          "Automatizar processos básicos"
        ]
      };
    } else if (percentage <= 75) {
      return {
        title: "Avançado",
        icon: <Award className="w-16 h-16 text-blue-500" />,
        color: "from-blue-500 to-purple-500",
        description: "Sua presença digital está evoluída, mas pode ser ainda mais estratégica e orientada a resultados.",
        recommendations: [
          "Implementar automação avançada",
          "Otimizar campanhas publicitárias",
          "Desenvolver funis de vendas",
          "Análise aprofundada de métricas"
        ]
      };
    } else {
      return {
        title: "Expert Digital",
        icon: <CheckCircle className="w-16 h-16 text-green-500" />,
        color: "from-green-500 to-teal-500",
        description: "Parabéns! Você está no topo da maturidade digital! Continue refinando e inovando suas estratégias.",
        recommendations: [
          "Explorar novas tecnologias",
          "Expandir para novos canais",
          "Mentorar outras empresas",
          "Desenvolver parcerias estratégicas"
        ]
      };
    }
  };

  if (showResult) {
    const resultData = getResultData();
    const percentage = calculateScore();

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao site
            </Button>
          </div>

          <Card className="text-center p-8">
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {resultData.icon}
                <h1 className="text-3xl font-bold text-gray-900">
                  Seu Nível: {resultData.title}
                </h1>
                <div className={`text-6xl font-bold bg-gradient-to-r ${resultData.color} bg-clip-text text-transparent`}>
                  {percentage}%
                </div>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {resultData.description}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 text-left">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Próximos Passos Recomendados:
                </h3>
                <ul className="space-y-2">
                  {resultData.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
                <h3 className="text-xl font-bold mb-2">
                  Quer acelerar seus resultados?
                </h3>
                <p className="mb-4">
                  Nossa equipe pode ajudar você a implementar essas melhorias e muito mais!
                </p>
                <Button
                  onClick={() => {
                    const message = `Olá! Acabei de fazer o quiz de maturidade digital e meu resultado foi ${percentage}% (${resultData.title}). Gostaria de saber como vocês podem me ajudar a melhorar meus resultados digitais.`;
                    window.open(`https://wa.me/5547997194857?text=${encodeURIComponent(message)}`, '_blank');
                  }}
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  Falar com Especialista
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (showLeadCapture) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  Antes de ver seu resultado:
                </h2>
                <p className="text-gray-600">
                  Preencha os dados para receber seu diagnóstico completo e recomendações personalizadas.
                </p>
              </div>

              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nome completo *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={leadData.name}
                    onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={leadData.email}
                    onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">WhatsApp *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={leadData.phone}
                    onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="company">Empresa</Label>
                  <Input
                    id="company"
                    type="text"
                    value={leadData.company}
                    onChange={(e) => setLeadData({ ...leadData, company: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Ver Meu Resultado
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao site
          </Button>
          
          <Badge className="bg-gradient-to-r from-blue-600 to-blue-800 text-white mb-4">
            Quiz de Maturidade Digital
          </Badge>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Qual o Nível de Maturidade Digital do Seu Negócio?
          </h1>
          <p className="text-lg text-gray-600">
            Descubra em que estágio está a presença digital da sua empresa
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <Progress value={progress} className="h-3 mb-2" />
          <div className="text-center text-sm text-gray-600">
            Pergunta {currentQuestion + 1} de {totalQuestions}
          </div>
        </div>

        {/* Question Card */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              {questions[currentQuestion].question}
            </h2>
            
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(option.value)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    answers[currentQuestion] === option.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  {option.text}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={answers[currentQuestion] === undefined}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {currentQuestion === totalQuestions - 1 ? 'Continuar' : 'Próxima'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;