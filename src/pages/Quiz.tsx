import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';

interface OptimizedQuestionOption {
  text: string;
  value: number;
  feedback: string;
}

interface OptimizedQuestion {
  id: number;
  question: string;
  options: OptimizedQuestionOption[];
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
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timer, setTimer] = useState(15);
  const [leadData, setLeadData] = useState<LeadData>({
    name: '',
    email: '',
    phone: '',
    company: ''
  });

  const questions: OptimizedQuestion[] = [
    {
      id: 1,
      question: "1. Seu negócio possui um site próprio?",
      options: [
        { text: "❌ Não temos site", value: 0, feedback: "Considere criar seu primeiro site." },
        { text: "🏗️ Estamos criando/reformulando", value: 1, feedback: "Ótimo, finalize com SEO e responsividade." },
        { text: "✅ Temos um site básico", value: 2, feedback: "Invista em SEO e otimização de conteúdo." },
        { text: "🚀 Site profissional e otimizado", value: 3, feedback: "Excelente, continue expandindo presença online." }
      ]
    },
    {
      id: 2,
      question: "2. Qual seu conhecimento sobre SEO orgânico?",
      options: [
        { text: "❌ Não sei o que é SEO", value: 0, feedback: "Aprenda o básico para melhorar visibilidade." },
        { text: "📄 Conheço superficialmente", value: 1, feedback: "Comece aplicando em títulos, descrições e conteúdo." },
        { text: "📈 Tenho SEO básico implementado", value: 2, feedback: "Otimize continuamente palavras-chave e performance." },
        { text: "🚀 SEO avançado e monitorado", value: 3, feedback: "Excelente! Monitore rankings e backlinks." }
      ]
    },
    {
      id: 3,
      question: "3. Orçamento de anúncios digitais mensal?",
      options: [
        { text: "❌ Nenhum", value: 0, feedback: "Comece testando anúncios pequenos (R$40-80)." },
        { text: "R$40-80", value: 1, feedback: "Perfeito para testar e aprender." },
        { text: "R$100-500", value: 2, feedback: "Bom, foque em otimizar ROI e segmentação." },
        { text: "Até R$10.000", value: 3, feedback: "Excelente! Analise ROI e escalabilidade." }
      ]
    }
  ];

  const totalQuestions = questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  useEffect(() => {
    startTimer();
    return () => {
      if (timer > 0) {
        clearInterval(timer);
      }
    };
  }, [currentQuestion]);

  const startTimer = () => {
    let timeLeft = 15;
    const interval = setInterval(() => {
      timeLeft--;
      setTimer(timeLeft);
      if (timeLeft <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  };

  const selectOption = (value: number, feedback: string) => {
    setSelectedOption(value);
    setShowFeedback(true);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowFeedback(false);
      setTimer(15);
    } else {
      setShowResult(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] || null);
      setShowFeedback(false);
      setTimer(15);
    }
  };

  const calculateScore = () => {
    return answers.reduce((sum, answer) => sum + (answer || 0), 0);
  };

  const getResultData = (score: number) => {
    if (score <= 5) {
      return {
        className: 'score-iniciante',
        description: 'Iniciante: precisa começar no digital.'
      };
    } else if (score <= 10) {
      return {
        className: 'score-intermediario',
        description: 'Intermediário: passos digitais iniciados.'
      };
    } else if (score <= 15) {
      return {
        className: 'score-avancado',
        description: 'Avançado: presença digital consistente.'
      };
    } else {
      return {
        className: 'score-expert',
        description: 'Expert: presença digital muito bem estruturada.'
      };
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const score = calculateScore();
    
    // Show loading state
    const submitButton = e.currentTarget.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;
    
    try {
      await fetch("https://script.google.com/macros/s/AKfycbwNWLtZh0_U9uEiiQZ14KQNUDieN-kwWOaunQlVkLSmU_cvEdY6Ey3h2SPXAQK0nquA/exec", {
        method: "POST",
        body: JSON.stringify({
          name: leadData.name,
          email: leadData.email,
          phone: leadData.phone,
          company: leadData.company || 'Não informado',
          score: score,
          timestamp: new Date().toISOString()
        }),
        headers: {
          "Content-Type": "application/json"
        }
      });
      
      // Show success message
      submitButton.textContent = '✅ Dados enviados com sucesso!';
      submitButton.style.backgroundColor = '#10ac84';
      
      // Wait 2 seconds before continuing
      setTimeout(() => {
        console.log('Lead data sent successfully');
      }, 2000);
      
    } catch (error) {
      console.error('Error sending lead data:', error);
      submitButton.textContent = '❌ Erro ao enviar. Tente novamente.';
      submitButton.style.backgroundColor = '#ff6b6b';
      submitButton.disabled = false;
      
      setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.style.backgroundColor = '';
        submitButton.disabled = false;
      }, 3000);
    }
  };

  if (showResult) {
    const score = calculateScore();
    const resultData = getResultData(score);

    return (
      <>
        <Helmet>
          <title>Resultado do Quiz de Maturidade Digital - IAC Marketing</title>
          <meta name="description" content="Descubra seu nível de maturidade digital e receba diagnóstico personalizado para melhorar a presença online do seu negócio." />
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <div style={{ 
          fontFamily: 'Inter, sans-serif',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          maxWidth: '700px',
          width: '100%',
          overflow: 'hidden'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
            color: 'white',
            padding: '40px 30px',
            textAlign: 'center'
          }}>
            <button 
              onClick={() => navigate('/')}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '20px',
                cursor: 'pointer',
                marginBottom: '20px'
              }}
            >
              ← Voltar ao site
            </button>
            <h1 style={{ fontSize: '28px', marginBottom: '10px', fontWeight: '700' }}>
              Quiz de Maturidade Digital
            </h1>
          </div>

          <div style={{ padding: '40px 30px', textAlign: 'center' }}>
            <div 
              className={`result-score ${resultData.className}`}
              style={{
                fontSize: '48px',
                fontWeight: 'bold',
                margin: '20px 0',
                padding: '20px',
                borderRadius: '15px',
                display: 'inline-block'
              }}
            >
              {score} pontos
            </div>
            <div style={{
              fontSize: '18px',
              color: '#666',
              lineHeight: '1.6',
              margin: '20px 0',
              maxWidth: '500px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              {resultData.description}
            </div>

            <div style={{
              background: '#f8f9fa',
              padding: '30px',
              borderRadius: '15px',
              marginTop: '30px'
            }}>
              <h3 style={{ color: '#333', marginBottom: '15px', fontSize: '22px' }}>
                Receba diagnóstico completo!
              </h3>
              <p style={{ color: '#666', marginBottom: '25px', fontSize: '16px' }}>
                Aprenda a melhorar SEO, anúncios e geração de leads no seu negócio.
              </p>
              
              <form onSubmit={handleLeadSubmit} style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                maxWidth: '400px',
                margin: '0 auto'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <label style={{ marginBottom: '5px', color: '#333', fontWeight: '500' }}>
                    Nome completo
                  </label>
                  <input
                    type="text"
                    value={leadData.name}
                    onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                    required
                    style={{
                      padding: '12px 15px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <label style={{ marginBottom: '5px', color: '#333', fontWeight: '500' }}>
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={leadData.email}
                    onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                    required
                    style={{
                      padding: '12px 15px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <label style={{ marginBottom: '5px', color: '#333', fontWeight: '500' }}>
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={leadData.phone}
                    onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                    required
                    style={{
                      padding: '12px 15px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <label style={{ marginBottom: '5px', color: '#333', fontWeight: '500' }}>
                    Empresa
                  </label>
                  <input
                    type="text"
                    value={leadData.company}
                    onChange={(e) => setLeadData({ ...leadData, company: e.target.value })}
                    style={{
                      padding: '12px 15px',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    padding: '15px 30px',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    background: 'linear-gradient(135deg, #2196F3, #1976D2)',
                    color: 'white',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                >
                  Receber Diagnóstico Grátis
                </button>
              </form>
            </div>
          </div>
        </div>

        <style>{`
          .score-iniciante {
            background: linear-gradient(135deg, #ff6b6b, #ee5a52);
            color: white;
          }
          .score-intermediario {
            background: linear-gradient(135deg, #feca57, #ff9ff3);
            color: white;
          }
          .score-avancado {
            background: linear-gradient(135deg, #48dbfb, #0abde3);
            color: white;
          }
          .score-expert {
            background: linear-gradient(135deg, #1dd1a1, #10ac84);
            color: white;
          }
        `}</style>
      </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Quiz de Maturidade Digital - IAC Marketing</title>
        <meta name="description" content="Descubra em que nível está a presença digital do seu negócio com nosso quiz gratuito. Avalie seu site, SEO, anúncios e estratégias online." />
        <meta name="keywords" content="maturidade digital, quiz digital, marketing digital, SEO, anúncios online, presença digital" />
        <meta property="og:title" content="Quiz de Maturidade Digital - IAC Marketing" />
        <meta property="og:description" content="Descubra em que nível está a presença digital do seu negócio com nosso quiz gratuito." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://iacmarketing.digital/quiz" />
      </Helmet>
      <div style={{ 
        fontFamily: 'Inter, sans-serif',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        maxWidth: '700px',
        width: '100%',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
          color: 'white',
          padding: '40px 30px',
          textAlign: 'center'
        }}>
          <button 
            onClick={() => navigate('/')}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '20px',
              cursor: 'pointer',
              marginBottom: '20px'
            }}
          >
            ← Voltar ao site
          </button>
          <h1 style={{ fontSize: '28px', marginBottom: '10px', fontWeight: '700' }}>
            Quiz de Maturidade Digital
          </h1>
          <p style={{ fontSize: '16px', opacity: '0.9' }}>
            Descubra em que nível está a presença digital do seu negócio
          </p>
        </div>

        {/* Progress */}
        <div style={{
          background: '#f8f9fa',
          padding: '20px 30px',
          borderBottom: '1px solid #e9ecef',
          position: 'relative'
        }}>
          <div style={{
            width: '100%',
            height: '8px',
            background: '#e9ecef',
            borderRadius: '20px',
            overflow: 'hidden',
            marginBottom: '10px'
          }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #4CAF50, #45a049)',
              borderRadius: '20px',
              transition: 'width 0.5s ease',
              width: `${progress}%`
            }} />
          </div>
          <div style={{
            fontSize: '14px',
            color: '#666',
            textAlign: 'center'
          }}>
            Pergunta {currentQuestion + 1} de {totalQuestions}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '40px 30px' }}>
          <div style={{ animation: 'fadeIn 0.5s ease' }}>
            <h2 style={{
              fontSize: '24px',
              marginBottom: '25px',
              color: '#333',
              fontWeight: '600',
              lineHeight: '1.3'
            }}>
              {questions[currentQuestion].question}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {questions[currentQuestion].options.map((option, index) => (
                <div key={index}>
                  <button
                    onClick={() => selectOption(option.value, option.feedback)}
                    style={{
                      width: '100%',
                      background: selectedOption === option.value ? '#e3f2fd' : '#f8f9fa',
                      border: selectedOption === option.value ? '2px solid #2196F3' : '2px solid #e9ecef',
                      borderRadius: '12px',
                      padding: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      textAlign: 'left',
                      fontSize: '16px',
                      color: '#333',
                      fontWeight: '500'
                    }}
                    onMouseOver={(e) => {
                      if (selectedOption !== option.value) {
                        e.currentTarget.style.borderColor = '#2196F3';
                        e.currentTarget.style.background = '#e3f2fd';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (selectedOption !== option.value) {
                        e.currentTarget.style.borderColor = '#e9ecef';
                        e.currentTarget.style.background = '#f8f9fa';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }
                    }}
                  >
                    {option.text}
                  </button>
                  {showFeedback && selectedOption === option.value && (
                    <div style={{
                      fontSize: '14px',
                      marginTop: '5px',
                      color: '#2196F3',
                      paddingLeft: '20px'
                    }}>
                      {option.feedback}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '40px',
            gap: '15px'
          }}>
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              style={{
                padding: '15px 30px',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer',
                background: '#6c757d',
                color: 'white',
                minWidth: '120px',
                opacity: currentQuestion === 0 ? '0.5' : '1',
                display: currentQuestion === 0 ? 'none' : 'block'
              }}
            >
              Anterior
            </button>

            <button
              onClick={nextQuestion}
              disabled={selectedOption === null}
              style={{
                padding: '15px 30px',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: selectedOption === null ? 'not-allowed' : 'pointer',
                background: selectedOption === null ? 'rgba(33, 150, 243, 0.6)' : 'linear-gradient(135deg, #2196F3, #1976D2)',
                color: 'white',
                flex: '1',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              {timer > 0 ? `Próxima (${timer}s)` : 'Próxima'}
            </button>
          </div>
        </div>
        </div>

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @media(max-width: 768px) {
            .quiz-container { margin: 10px; }
            .quiz-header { padding: 30px 20px; }
            .quiz-header h1 { font-size: 24px; }
            .quiz-content { padding: 30px 20px; }
            .question h2 { font-size: 20px; }
          }
        `}</style>
      </div>
    </>
  );
};

export default Quiz;