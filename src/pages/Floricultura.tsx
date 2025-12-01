import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, XCircle, MessageSquare, Clock, TrendingUp, Users, Calendar, CreditCard } from 'lucide-react';

const Floricultura = () => {
  const whatsappNumber = "5547997194857";
  const demoMessage = encodeURIComponent("Olá! Quero agendar uma demonstração gratuita da Secretária IA para minha floricultura.");
  const salesMessage = encodeURIComponent("Olá! Quero aumentar as vendas da minha floricultura com a Secretária IA. Quero mais informações!");

  return (
    <>
      <Helmet>
        <title>Secretária IA para Floricultura - Atendimento 24h no WhatsApp</title>
        <meta name="description" content="Transforme seu WhatsApp em máquina de vendas 24h. IA que atende, mostra catálogo, fecha pedidos e organiza entregas para floriculturas. Demo gratuita." />
        <link rel="canonical" href="https://iacmarketing.digital/floricultura" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navigation />

        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto max-w-6xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Sua Floricultura Está Perdendo Vendas Neste Exato Momento
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-4xl mx-auto">
              Transforme seu WhatsApp em uma máquina de vendas 24h com nossa Secretária Inteligente de IA. Nunca mais perca um cliente!
            </p>
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 mb-4"
              onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${demoMessage}`, '_blank')}
            >
              Agende Sua Demonstração Gratuita
            </Button>
            <p className="text-sm text-muted-foreground mb-8">
              Implementação em 24h • Sem mensalidade fixa • Suporte completo incluso
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">+47%</div>
                  <p className="text-muted-foreground">Aumento em vendas</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <p className="text-muted-foreground">Atendimento ativo</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">0%</div>
                  <p className="text-muted-foreground">Mensagens perdidas</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Problemas Comuns */}
        <section className="py-16 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Reconhece Esses Problemas?</h2>
            <p className="text-center text-muted-foreground mb-12 text-lg">
              Você não está sozinho. 89% das floriculturas enfrentam os mesmos desafios diariamente.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="border-destructive/50">
                <CardContent className="pt-6 flex items-start gap-4">
                  <XCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Mensagens não respondidas no WhatsApp</h3>
                    <p className="text-sm text-muted-foreground">Clientes desistem quando não recebem resposta rápida</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/50">
                <CardContent className="pt-6 flex items-start gap-4">
                  <XCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Vendas perdidas fora do horário comercial</h3>
                    <p className="text-sm text-muted-foreground">Pedidos de última hora e madrugada perdidos</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/50">
                <CardContent className="pt-6 flex items-start gap-4">
                  <XCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Flores não vendidas indo para o lixo</h3>
                    <p className="text-sm text-muted-foreground">Prejuízo constante com estoque não vendido</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/50">
                <CardContent className="pt-6 flex items-start gap-4">
                  <XCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Equipe interrompida durante a produção</h3>
                    <p className="text-sm text-muted-foreground">Perda de produtividade com atendimento manual</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/50 md:col-span-2">
                <CardContent className="pt-6 flex items-start gap-4">
                  <XCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Perda de clientes para quem tem atendimento 24h</h3>
                    <p className="text-sm text-muted-foreground">Concorrência com atendimento automatizado rouba seus clientes</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Solução */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">A Solução Que Você Estava Esperando</h2>
            <p className="text-center text-muted-foreground mb-12 text-lg max-w-3xl mx-auto">
              Imagine ter uma funcionária perfeita que nunca dorme, nunca erra pedidos e aumenta suas vendas em até 47% no primeiro mês.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <Clock className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Atende clientes 24h por dia</h3>
                  <p className="text-sm text-muted-foreground">Nunca mais perca vendas fora do horário comercial</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Libera equipe para produção</h3>
                  <p className="text-sm text-muted-foreground">Sua equipe foca no que realmente importa</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <MessageSquare className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Mostra catálogo e fecha pedidos</h3>
                  <p className="text-sm text-muted-foreground">Atendimento completo do início ao fim</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Calendar className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Organiza pedidos e entregas</h3>
                  <p className="text-sm text-muted-foreground">Gestão automática de toda operação</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <CreditCard className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Envia link de pagamento automático</h3>
                  <p className="text-sm text-muted-foreground">Receba pagamentos instantaneamente</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <TrendingUp className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Aprende com seu negócio</h3>
                  <p className="text-sm text-muted-foreground">Melhora continuamente o atendimento</p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-card p-8 rounded-lg text-center max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Funciona no WhatsApp Que Você Já Usa</h3>
              <p className="text-muted-foreground">
                Não precisa trocar de aplicativo, treinar equipe ou complicar sua rotina. Nossa IA se integra perfeitamente ao seu WhatsApp atual.
              </p>
            </div>
          </div>
        </section>

        {/* Demonstração de Funcionamento */}
        <section className="py-16 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Veja Como Funciona Na Prática</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <CardContent className="pt-8">
                  <h3 className="font-semibold mb-2">Cliente envia mensagem às 22h</h3>
                  <p className="text-sm text-muted-foreground">Fora do horário comercial, quando você já está descansando</p>
                </CardContent>
              </Card>

              <Card className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <CardContent className="pt-8">
                  <h3 className="font-semibold mb-2">IA responde instantaneamente</h3>
                  <p className="text-sm text-muted-foreground">Mostra opções, catálogo e tira dúvidas em segundos</p>
                </CardContent>
              </Card>

              <Card className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <CardContent className="pt-8">
                  <h3 className="font-semibold mb-2">Venda fechada automaticamente</h3>
                  <p className="text-sm text-muted-foreground">Link de pagamento enviado e pedido confirmado</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-primary text-primary-foreground max-w-2xl mx-auto">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold mb-2">Resultado:</div>
                <p className="text-xl">
                  Venda de <span className="font-bold">R$ 159,90</span> fechada às 22h sem você precisar sair da cama
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Antes vs Depois */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Sua Vida Antes vs Depois</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Antes */}
              <Card className="border-destructive/50">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold mb-6 text-destructive">ANTES (Sem a IA)</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                      <span className="text-sm">Mensagens perdidas e clientes irritados</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                      <span className="text-sm">Vendas perdidas fora do horário</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                      <span className="text-sm">Equipe interrompida o tempo todo</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                      <span className="text-sm">Erros em pedidos por comunicação falha</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                      <span className="text-sm">Sem tempo para focar no negócio</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                      <span className="text-sm">Concorrência roubando clientes</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Depois */}
              <Card className="border-primary">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold mb-6 text-primary">DEPOIS (Com a IA)</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm">Todas as mensagens respondidas instantaneamente</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm">Vendas 24h por dia, todos os dias</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm">Equipe focada na produção e qualidade</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm">Zero erros em pedidos e entregas</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm">Mais tempo para crescer o negócio</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm">Sua floricultura à frente da concorrência</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="py-16 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">O Que Nossos Clientes Estão Falando</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="mb-4">
                    <div className="flex text-primary mb-2">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4">
                      "Em apenas 2 semanas, nossas vendas aumentaram 47%! A IA atende melhor que muitos funcionários e nunca erra um pedido. Melhor investimento que já fiz!"
                    </p>
                    <div className="font-semibold">Maria Helena Silva</div>
                    <div className="text-sm text-muted-foreground">Floricultura Encanto das Flores</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="mb-4">
                    <div className="flex text-primary mb-2">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4">
                      "Agora vendo até de madrugada! Minha equipe trabalha mais feliz porque não é mais interrompida. E o melhor: zero mensagens perdidas. Simplesmente incrível!"
                    </p>
                    <div className="font-semibold">João Carlos Mendes</div>
                    <div className="text-sm text-muted-foreground">Flores & Momentos</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 px-4 bg-gradient-to-b from-primary/5 to-primary/10">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Sua Floricultura Merece Vender Mais!</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Não espere mais para transformar seu WhatsApp em uma máquina de vendas. A cada dia que passa, você está perdendo dinheiro.
            </p>

            <Button 
              size="lg" 
              className="text-lg px-8 py-6 mb-4 w-full md:w-auto"
              onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${salesMessage}`, '_blank')}
            >
              SIM! Quero Aumentar Minhas Vendas Agora
            </Button>

            <p className="text-sm text-muted-foreground mb-6">
              Implementação em 24h • Dados seguros • Suporte limitado
            </p>

            <Card className="bg-primary text-primary-foreground mb-6 max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <div className="text-xl font-bold mb-2">🎁 Oferta Limitada</div>
                <p>
                  Primeiros 50 clientes ganham setup completo gratuito (valor R$ 497)
                </p>
              </CardContent>
            </Card>

            <Button 
              variant="outline" 
              size="lg"
              className="w-full md:w-auto"
              onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${demoMessage}`, '_blank')}
            >
              Falar com Especialista Via WhatsApp
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-card py-8 px-4 border-t">
          <div className="container mx-auto max-w-6xl text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} IAC Marketing Digital. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Floricultura;