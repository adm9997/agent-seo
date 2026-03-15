import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const PoliticaPrivacidade = () => {
  return (
    <>
      <Helmet>
        <title>Política de Privacidade — IAC Marketing Digital</title>
        <meta name="description" content="Política de privacidade da IAC Marketing Digital. Saiba como coletamos, usamos e protegemos seus dados conforme a LGPD." />
        <link rel="canonical" href="https://iacmarketing.digital/politica-de-privacidade" />
        <meta property="og:title" content="Política de Privacidade | IAC Marketing Digital" />
        <meta property="og:description" content="Política de privacidade da IAC Marketing Digital conforme a LGPD." />
        <meta property="og:url" content="https://iacmarketing.digital/politica-de-privacidade" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
              Política de Privacidade
            </h1>
            <p className="text-gray-500 text-sm">Última atualização: janeiro de 2025</p>
          </div>
        </section>

        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto prose prose-gray prose-lg max-w-none">
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">1. Quem Somos</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              A IAC Marketing Digital opera o site https://iacmarketing.digital/ e está comprometida com a proteção da privacidade e dos dados pessoais de seus visitantes, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e com as políticas do Google AdSense e Google Ads.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">2. Dados Coletados</h2>
            <p className="text-gray-600 leading-relaxed mb-3">Podemos coletar as seguintes informações:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Dados de navegação:</strong> endereço IP, tipo de navegador, provedor de internet, páginas visitadas, data e hora de acesso.</li>
              <li><strong>Dados de formulário:</strong> nome, e-mail e telefone quando preenchidos voluntariamente.</li>
              <li><strong>Cookies e tecnologias de rastreamento:</strong> conforme descrito na seção de Cookies.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">3. Arquivos de Log</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              A IAC Marketing Digital segue o procedimento padrão de uso de arquivos de log. Esses arquivos registram automaticamente as visitas ao site. As informações coletadas incluem endereços IP, tipo de navegador, provedor de serviço de internet, páginas de referência, data e hora de acesso e número de cliques. Estas informações são usadas para análise de tendências e administração do site, e não são vinculadas a dados pessoais identificáveis.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">4. Cookies e Web Beacons</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Nosso site utiliza cookies para melhorar a experiência do usuário. Os cookies armazenam preferências e registros de páginas visitadas. Tipos utilizados:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Cookies essenciais:</strong> necessários para o funcionamento básico do site.</li>
              <li><strong>Cookies analíticos:</strong> ajudam a entender como os visitantes interagem com o site (Google Analytics).</li>
              <li><strong>Cookies de publicidade:</strong> utilizados para exibir anúncios relevantes (Google AdSense / Google Ads).</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              Você pode controlar ou desativar cookies nas configurações do seu navegador. A desativação pode afetar sua experiência de navegação.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">5. Google DoubleClick DART Cookie</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              O Google é um dos fornecedores de anúncios em nosso site. O Google utiliza cookies DART para exibir anúncios com base em visitas anteriores a iacmarketing.digital e a outros sites. Para recusar cookies DART: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://policies.google.com/technologies/ads</a>
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">6. Google Analytics</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Este site utiliza o Google Analytics para análise de tráfego. Os dados são coletados de forma anonimizada. Para mais informações: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://policies.google.com/privacy</a>. Para recusar: <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://tools.google.com/dlpage/gaoptout</a>
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">7. Google Ads</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Este site pode ser utilizado como destino de campanhas do Google Ads. O Google pode usar cookies de remarketing para exibir anúncios em outros sites para visitantes desta página. Para gerenciar suas preferências de anúncios: <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://adssettings.google.com</a>
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">8. Parceiros Publicitários</h2>
            <p className="text-gray-600 leading-relaxed mb-3">Nossos parceiros publicitários podem usar cookies e web beacons:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Google: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://policies.google.com/technologies/ads</a></li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">9. Seus Direitos — LGPD (Lei nº 13.709/2018)</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Conforme a LGPD, você possui os seguintes direitos em relação aos seus dados pessoais:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Confirmação:</strong> saber se tratamos seus dados pessoais.</li>
              <li><strong>Acesso:</strong> obter cópia dos dados que tratamos sobre você.</li>
              <li><strong>Correção:</strong> solicitar a atualização de dados incompletos ou incorretos.</li>
              <li><strong>Anonimização ou bloqueio:</strong> de dados desnecessários ou tratados em desconformidade com a lei.</li>
              <li><strong>Eliminação:</strong> solicitar a exclusão dos seus dados pessoais.</li>
              <li><strong>Portabilidade:</strong> receber seus dados em formato estruturado.</li>
              <li><strong>Revogação de consentimento:</strong> retirar o consentimento dado a qualquer momento.</li>
              <li><strong>Informação sobre compartilhamento:</strong> saber com quem compartilhamos seus dados.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              Para exercer esses direitos, entre em contato: <a href="mailto:suport@iacmarketing.digital" className="text-blue-600 hover:underline">suport@iacmarketing.digital</a>. Atenderemos sua solicitação em até 15 dias úteis.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">10. Base Legal para Tratamento de Dados</h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Consentimento (Art. 7º, I):</strong> quando você aceita cookies ou preenche formulários.</li>
              <li><strong>Legítimo interesse (Art. 7º, IX):</strong> para análise de tráfego e melhoria do site.</li>
              <li><strong>Execução de contrato (Art. 7º, V):</strong> quando você solicita nossos serviços.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">11. Retenção de Dados</h2>
            <p className="text-gray-600 leading-relaxed mb-3">Mantemos seus dados pelo tempo necessário para as finalidades descritas:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Dados de contato:</strong> até 2 anos após o último contato.</li>
              <li><strong>Cookies analíticos (Google Analytics):</strong> 26 meses.</li>
              <li><strong>Cookies de sessão:</strong> encerram com o fechamento do navegador.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">12. Segurança</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados. Nosso site utiliza protocolo HTTPS com certificado SSL para criptografar a transmissão de dados.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">13. Alterações nesta Política</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Podemos atualizar esta Política periodicamente. Recomendamos revisá-la regularmente. Alterações significativas serão comunicadas por aviso no site.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">14. Contato e DPO</h2>
            <ul className="list-none text-gray-600 space-y-2 mb-6">
              <li>📧 E-mail: <a href="mailto:suport@iacmarketing.digital" className="text-blue-600 hover:underline">suport@iacmarketing.digital</a></li>
              <li>📱 WhatsApp: <a href="https://wa.me/5511952137004" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">+55 11 95213-7004</a></li>
              <li>🌐 Site: <Link to="/contato" className="text-blue-600 hover:underline">https://iacmarketing.digital/contato</Link></li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              Você também pode registrar reclamações junto à ANPD: <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.gov.br/anpd</a>
            </p>
          </div>
        </section>

        {/* Footer link back */}
        <section className="py-8 px-4 bg-gray-50 text-center">
          <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">← Voltar para a página inicial</Link>
        </section>
      </div>
    </>
  );
};

export default PoliticaPrivacidade;
