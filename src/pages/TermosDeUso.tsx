import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const TermosDeUso = () => {
  return (
    <>
      <Helmet>
        <title>Termos de Uso — IAC Marketing Digital</title>
        <meta name="description" content="Termos e condições de uso do site iacmarketing.digital." />
        <link rel="canonical" href="https://iacmarketing.digital/termos-de-uso" />
        <meta property="og:title" content="Termos de Uso | IAC Marketing Digital" />
        <meta property="og:description" content="Termos e condições de uso do site iacmarketing.digital." />
        <meta property="og:url" content="https://iacmarketing.digital/termos-de-uso" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
              Termos de Uso
            </h1>
            <p className="text-gray-500 text-sm">Última atualização: janeiro de 2025</p>
          </div>
        </section>

        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">1. Aceitação dos Termos</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Ao acessar o site https://iacmarketing.digital/, você declara ter lido, compreendido e concordado integralmente com estes Termos de Uso e com nossa <Link to="/politica-de-privacidade" className="text-blue-600 hover:underline">Política de Privacidade</Link>. Caso não concorde, por favor não utilize este site.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">2. Uso do Site</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              O site da IAC Marketing Digital é disponibilizado para fins informativos e comerciais. Ao utilizá-lo, você concorda em:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Utilizar o conteúdo apenas para fins lícitos, de acordo com a legislação brasileira.</li>
              <li>Não reproduzir, distribuir ou modificar qualquer conteúdo sem autorização expressa e por escrito.</li>
              <li>Não tentar acessar áreas restritas ou comprometer a segurança do site.</li>
              <li>Não utilizar robôs, scrapers ou ferramentas automatizadas para extrair dados.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">3. Licença de Uso</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              É concedida uma licença limitada, não exclusiva e intransferível para visualizar o conteúdo do site para uso pessoal e não comercial. Esta licença não autoriza:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Modificar ou copiar os materiais do site.</li>
              <li>Usar os materiais para finalidade comercial sem autorização prévia.</li>
              <li>Realizar engenharia reversa de qualquer software presente no site.</li>
              <li>Remover notações de direitos autorais dos materiais.</li>
              <li>Transferir os materiais para terceiros ou espelhá-los em outros servidores.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">4. Propriedade Intelectual</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Todo o conteúdo presente no site — textos, imagens, logotipos, vídeos, layouts e código — é de propriedade da IAC Marketing Digital ou de seus licenciantes, protegido pelas leis de direitos autorais e propriedade intelectual vigentes.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">5. Isenção de Responsabilidade</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Os materiais são fornecidos 'no estado em que se encontram', sem garantias de qualquer espécie. A IAC Marketing Digital não garante que o site estará sempre disponível, que o conteúdo seja sempre preciso ou que o site esteja livre de vulnerabilidades.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">6. Limitação de Responsabilidade</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              A IAC Marketing Digital não será responsável por danos diretos, indiretos, incidentais ou consequentes decorrentes do uso ou impossibilidade de uso deste site.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">7. Links para Terceiros</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Nosso site pode conter links para sites de terceiros. Esses links são fornecidos para sua conveniência. A IAC Marketing Digital não endossa nem se responsabiliza pelo conteúdo ou práticas de sites externos.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">8. Anúncios</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Este site exibe anúncios veiculados pelo Google AdSense e pode ser destino de campanhas do Google Ads. Os anunciantes são responsáveis pelo conteúdo de seus anúncios. Ao clicar em anúncios, você será redirecionado para sites de terceiros, sujeitos às suas próprias políticas.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">9. Modificações</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              A IAC Marketing Digital reserva-se o direito de modificar estes Termos a qualquer momento. O uso continuado após qualquer modificação constitui aceitação dos novos termos.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">10. Lei Aplicável e Foro</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo/SP para dirimir quaisquer controvérsias.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-10">11. Contato</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Dúvidas: <a href="mailto:suport@iacmarketing.digital" className="text-blue-600 hover:underline">suport@iacmarketing.digital</a> | WhatsApp: <a href="https://wa.me/5511952137004" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">+55 11 95213-7004</a>
            </p>
          </div>
        </section>

        <section className="py-8 px-4 bg-gray-50 text-center">
          <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">← Voltar para a página inicial</Link>
        </section>
      </div>
    </>
  );
};

export default TermosDeUso;
