import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLocalizedPath } from '@/hooks/useLocalizedPath';

interface QuizOption {
  text: string;
  value: number;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

interface LeadData {
  name: string;
  email: string;
  phone: string;
  company: string;
}

const Quiz = () => {
  const navigate = useNavigate();
  const localePath = useLocalizedPath();
  const { locale } = useLanguage();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [leadData, setLeadData] = useState<LeadData>({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: "1. Seu negócio possui um site próprio?",
      options: [
        { text: "❌ Não temos site", value: 0 },
        { text: "🏗️ Estamos criando/reformulando", value: 1 },
        { text: "✅ Temos um site básico", value: 2 },
        { text: "🚀 Site profissional e otimizado", value: 3 }
      ]
    },
    {
      id: 2,
      question: "2. Seu site aparece no Google?",
      options: [
        { text: "❌ Não aparece", value: 0 },
        { text: "🤔 Às vezes, muito abaixo", value: 1 },
        { text: "⭐ Aparece pelo nome exato", value: 2 },
        { text: "🏆 Aparece em buscas relacionadas", value: 3 }
      ]
    },
    {
      id: 3,
      question: "3. Presença nas redes sociais?",
      options: [
        { text: "❌ Não temos perfis", value: 0 },
        { text: "📱 Temos perfis, postamos raramente", value: 1 },
        { text: "📈 Postamos regularmente 1-2 redes", value: 2 },
        { text: "🚀 Estratégia ativa em múltiplas redes", value: 3 }
      ]
    },
    {
      id: 4,
      question: "4. Captura de contatos?",
      options: [
        { text: "❌ Apenas telefone ou presencial", value: 0 },
        { text: "📧 E-mail no site", value: 1 },
        { text: "📋 Formulários/WhatsApp", value: 2 },
        { text: "🎯 Landing pages, chatbots e automação", value: 3 }
      ]
    },
    {
      id: 5,
      question: "5. Anúncios pagos?",
      options: [
        { text: "❌ Não fazemos", value: 0 },
        { text: "🎯 Testamos esporadicamente (até R$10.000/mês)", value: 1 },
        { text: "💰 Facebook/Instagram ou Google", value: 2 },
        { text: "📊 Campanhas estruturadas com ROI", value: 3 }
      ]
    },
    {
      id: 6,
      question: "6. Presença no Google?",
      options: [
        { text: "❌ Não aparecemos nas buscas", value: 0 },
        { text: "🤔 Aparecemos só pelo nome", value: 1 },
        { text: "📈 Temos Google Meu Negócio ativo", value: 2 },
        { text: "🚀 Aparecemos bem em buscas locais", value: 3 }
      ]
    }
  ];

  const totalQuestions = questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const selectOption = (value: number) => {
    setSelectedOption(value);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(answers[currentQuestion + 1] || null);
    } else {
      setShowResult(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] || null);
    }
  };

  const calculateScore = () => {
    const total = answers.reduce((sum, answer) => sum + (answer || 0), 0);
    return Math.round((total / (totalQuestions * 3)) * 100);
  };

  const getResultData = (percentage: number) => {
    if (percentage <= 25) {
      return {
        className: 'score-iniciante',
        description: 'Iniciante: Sua presença digital ainda é baixa.'
      };
    } else if (percentage <= 50) {
      return {
        className: 'score-intermediario',
        description: 'Intermediário: Está no caminho, mas precisa melhorar.'
      };
    } else if (percentage <= 75) {
      return {
        className: 'score-avancado',
        description: 'Avançado: Bom nível digital, mas há oportunidades.'
      };
    } else {
      return {
        className: 'score-expert',
        description: 'Expert: Excelente maturidade digital!'
      };
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const score = answers.reduce((sum, answer) => sum + (answer || 0), 0);
    
    try {
      await fetch("https://script.google.com/macros/s/AKfycbwNWLtZh0_U9uEiiQZ14KQNUDieN-kwWOaunQlVkLSmU_cvEdY6Ey3h2SPXAQK0nquA/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: leadData.name,
          email: leadData.email,
          phone: leadData.phone,
          company: leadData.company || 'Não informado',
          score: score
        })
      });
      
      setShowSuccess(true);
    } catch (error) {
      console.error('Error sending lead data:', error);
      setShowSuccess(true); // Show success anyway due to no-cors mode
    }
  };

  if (showResult) {
    const percentage = calculateScore();
    const resultData = getResultData(percentage);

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
                onClick={() => navigate(localePath('/'))}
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

            <div style={{ padding: '40px 30px', textAlign: 'center' }} className="result show">
              <div style={{ fontSize: '80px', marginBottom: '20px' }}>🎯</div>
              <h2 style={{ fontSize: '28px', marginBottom: '15px', color: '#333' }}>Seu Resultado</h2>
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
                {percentage}%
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
                padding: 'clamp(1.25rem, 4vw, 1.875rem)',
                borderRadius: '15px',
                marginTop: '1.875rem'
              }}>
                <h3 style={{ 
                  color: '#333', 
                  marginBottom: '1rem', 
                  fontSize: 'clamp(1.25rem, 4vw, 1.375rem)' 
                }}>
                  Quer melhorar sua presença digital?
                </h3>
                <p style={{ 
                  color: '#666', 
                  marginBottom: '1.5rem', 
                  fontSize: 'clamp(0.875rem, 3vw, 1rem)' 
                }}>
                  Receba um diagnóstico personalizado e descubra as melhores estratégias para o seu negócio!
                </p>
                
                {!showSuccess ? (
                  <form onSubmit={handleLeadSubmit} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    maxWidth: '100%',
                    width: '100%',
                    margin: '0 auto'
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                      <label style={{ marginBottom: '0.375rem', color: '#333', fontWeight: '500' }}>
                        Nome completo
                      </label>
                      <input
                        type="text"
                        value={leadData.name}
                        onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                        required
                        style={{
                          padding: '0.75rem 1rem',
                          border: '2px solid #e9ecef',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          transition: 'border-color 0.3s',
                          width: '100%',
                          boxSizing: 'border-box'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#2196F3'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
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
                          fontSize: '16px',
                          transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#2196F3'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                      <label style={{ marginBottom: '5px', color: '#333', fontWeight: '500' }}>
                        Telefone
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
                          fontSize: '16px',
                          transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#2196F3'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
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
                          fontSize: '16px',
                          transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#2196F3'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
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
                        letterSpacing: '1px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(33,150,243,0.3)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      Receber Diagnóstico Grátis
                    </button>
                  </form>
                ) : (
                  <p style={{ color: 'green', marginTop: '15px', fontSize: '18px', fontWeight: '600' }}>
                    Obrigado! Entraremos em contato em breve.
                  </p>
                )}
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
            .result.show {
              animation: fadeIn 0.8s ease;
            }
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Quiz de Maturidade Digital | Descubra o Nível do Seu Negócio</title>
        <meta name="description" content="Responda ao quiz gratuito e descubra como melhorar a presença digital do seu negócio para vender mais." />
        <meta name="keywords" content="quiz diagnóstico marketing, maturidade digital, quiz marketing digital, diagnóstico empresa, presença digital" />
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
          overflow: 'hidden',
          position: 'relative'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
            color: 'white',
            padding: '40px 30px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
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
              Descubra o Potencial de Automação da Sua Empresa
            </h1>
            <p style={{ fontSize: '16px', opacity: '0.9' }}>
              Responda ao Quiz em Menos de 2 Minutos
            </p>
          </div>

          <div style={{
            background: '#f8f9fa',
            padding: '20px 30px',
            borderBottom: '1px solid #e9ecef'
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

          <div style={{ padding: '40px 30px' }}>
            <div className="question active" style={{ animation: 'fadeIn 0.5s ease' }}>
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
                  <div
                    key={index}
                    onClick={() => selectOption(option.value)}
                    style={{
                      background: selectedOption === option.value ? '#e3f2fd' : '#f8f9fa',
                      border: selectedOption === option.value ? '2px solid #2196F3' : '2px solid #e9ecef',
                      borderRadius: '12px',
                      padding: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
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
                    <div style={{
                      fontSize: '16px',
                      color: '#333',
                      fontWeight: '500',
                      position: 'relative',
                      zIndex: 1
                    }}>
                      {option.text}
                    </div>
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
                style={{
                  padding: '15px 30px',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  background: '#6c757d',
                  color: 'white',
                  minWidth: '120px',
                  display: currentQuestion === 0 ? 'none' : 'inline-block',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#545b62';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = '#6c757d';
                  e.currentTarget.style.transform = 'translateY(0)';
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
                  letterSpacing: '1px',
                  transition: 'all 0.3s ease',
                  opacity: selectedOption === null ? 0.6 : 1
                }}
                onMouseOver={(e) => {
                  if (selectedOption !== null) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(33,150,243,0.3)';
                  }
                }}
                onMouseOut={(e) => {
                  if (selectedOption !== null) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                {currentQuestion === totalQuestions - 1 ? 'Finalizar' : 'Próxima'}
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
            .quiz-buttons { flex-direction: column; }
          }
        `}</style>
      </div>
    </>
  );
};

export default Quiz;