import React, { useState } from 'react';
import { Timer, AlertTriangle, MousePointerClick, ArrowRight, CheckCircle, XCircle } from 'lucide-react';

interface PainPointsSectionProps {
  onOpenAudit: () => void;
}

export const PainPointsSection: React.FC<PainPointsSectionProps> = ({ onOpenAudit }) => {
  const [activeTab, setActiveTab] = useState<'problems' | 'solutions'>('problems');

  const painPoints = [
    {
      id: 'pain-slow',
      icon: Timer,
      color: 'google-red',
      iconBg: 'bg-[#EA4335]/10 text-[#EA4335]',
      borderHover: 'hover:border-[#EA4335]',
      textHover: 'group-hover:text-[#EA4335]',
      title: 'Carga Lenta',
      statBadge: '53% de abandono',
      description: 'El 53% de los usuarios abandona una página si tarda más de 3 segundos en cargar. Estás perdiendo clientes antes de que vean tu oferta.',
      solutionTitle: 'Carga Ultrarrápida (<1.2s)',
      solutionDesc: 'Optimizamos código, imágenes de última generación WebP y servidores CDN en México para respuesta instantánea.',
    },
    {
      id: 'pain-confusing',
      icon: AlertTriangle,
      color: 'google-yellow',
      iconBg: 'bg-[#FBBC05]/15 text-[#B45309]',
      borderHover: 'hover:border-[#FBBC05]',
      textHover: 'group-hover:text-[#B45309]',
      title: 'Diseño Confuso',
      statBadge: '80% tráfico móvil',
      description: 'Un diseño no optimizado para móviles o difícil de navegar frustra al usuario, enviándolo directamente a la competencia.',
      solutionTitle: 'Diseño Mobile-First Intuitivo',
      solutionDesc: 'Jerarquía visual limpia, tipografía legible y navegación pensada 100% para la pantalla táctil de un smartphone.',
    },
    {
      id: 'pain-no-cta',
      icon: MousePointerClick,
      color: 'google-blue',
      iconBg: 'bg-[#4285F4]/10 text-[#4285F4]',
      borderHover: 'hover:border-[#4285F4]',
      textHover: 'group-hover:text-[#4285F4]',
      title: 'Sin Llamados a la Acción',
      statBadge: '0 clics en contacto',
      description: 'Si el visitante no sabe qué hacer a continuación, no hará nada. Falta de botones claros significa falta de conversiones.',
      solutionTitle: 'CTAs Magnéticos con 1 Clic',
      solutionDesc: 'Botones llamativos y directos a WhatsApp, llamada inmediata o formulario corto con mínima fricción.',
    },
  ];

  return (
    <section id="pain-points-section" className="bg-[#f2f3fd] py-16 lg:py-24 border-b border-[#e1e2eb]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#b51b15] bg-[#ffdad5] px-3 py-1 rounded-full inline-block mb-3">
            El Problema Oculto
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191b22] mb-4 tracking-tight">
            ¿Tu sitio web espanta a tus clientes?
          </h2>
          <p className="text-base sm:text-lg text-[#424753] leading-relaxed">
            Los clics no sirven de nada si tu página web no está preparada para recibir visitas y convertirlas en ventas reales.
          </p>

          {/* Quick Problem vs Solution Toggle */}
          <div className="mt-6 inline-flex items-center p-1 bg-[#e7e7f1] rounded-xl">
            <button
              onClick={() => setActiveTab('problems')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'problems'
                  ? 'bg-white text-[#191b22] shadow-sm'
                  : 'text-[#424753] hover:text-[#191b22]'
              }`}
            >
              ⚠️ Lo que pasa hoy (Fuga de dinero)
            </button>
            <button
              onClick={() => setActiveTab('solutions')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'solutions'
                  ? 'bg-[#0058bd] text-white shadow-sm'
                  : 'text-[#424753] hover:text-[#191b22]'
              }`}
            >
              ✨ Cómo lo soluciona ikeero
            </button>
          </div>
        </div>

        {/* 3 Main Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {painPoints.map((item) => {
            const Icon = item.icon;
            const isSolution = activeTab === 'solutions';

            return (
              <div
                key={item.id}
                id={item.id}
                className={`bg-[#ffffff] p-7 sm:p-8 rounded-2xl border transition-all duration-300 group shadow-level-1 hover:shadow-level-2 ${
                  isSolution 
                    ? 'border-[#34A853]/40 bg-gradient-to-b from-white to-green-50/20' 
                    : `border-[#c2c6d5]/50 ${item.borderHover}`
                }`}
              >
                {/* Header with Icon and Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isSolution ? 'bg-[#34A853]/15 text-[#006b2b]' : item.iconBg
                  }`}>
                    {isSolution ? <CheckCircle className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    isSolution ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {isSolution ? '100% Optimizado' : item.statBadge}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className={`text-xl font-bold mb-3 transition-colors ${
                  isSolution ? 'text-[#006b2b]' : `text-[#191b22] ${item.textHover}`
                }`}>
                  {isSolution ? item.solutionTitle : item.title}
                </h3>

                {/* Card Description */}
                <p className="text-sm sm:text-base text-[#424753] leading-relaxed mb-4">
                  {isSolution ? item.solutionDesc : item.description}
                </p>

                {/* Micro metric bullet */}
                <div className="pt-4 border-t border-gray-100 flex items-center text-xs font-semibold text-gray-500 gap-1.5">
                  {isSolution ? (
                    <span className="text-[#34A853] flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Estándar Google Partner cumplido
                    </span>
                  ) : (
                    <span className="text-red-500 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Reduce tu Quality Score en Google Ads
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Free Audit Banner Trigger */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-[#c2c6d5]/60 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-[#4285F4] flex items-center justify-center font-bold shrink-0">
              📊
            </div>
            <div>
              <h4 className="font-bold text-[#191b22] text-base">¿Sospechas que tu página actual está perdiendo ventas?</h4>
              <p className="text-xs sm:text-sm text-[#424753]">Realiza un análisis gratuito de velocidad y conversión con recomendaciones de Google Ads en menos de 1 minuto.</p>
            </div>
          </div>
          <button
            onClick={onOpenAudit}
            className="whitespace-nowrap bg-[#4285F4] hover:bg-[#1a73e8] text-white font-bold text-sm px-5 py-3 rounded-xl transition-all shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>Analizar mi web gratis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
