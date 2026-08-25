import React from 'react';
import { SERVICES } from '../data/content';
import { Layout, Activity, Server, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onClaimOffer: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onClaimOffer }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return Layout;
      case 'Activity':
        return Activity;
      case 'Server':
        return Server;
      case 'Sparkles':
        return Sparkles;
      default:
        return Layout;
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'google-blue':
        return {
          badge: 'bg-[#e8f0fe] text-[#1a73e8] border-[#aecbfa]',
          icon: 'bg-[#4285F4]/10 text-[#4285F4]',
          border: 'hover:border-[#4285F4]',
        };
      case 'google-green':
        return {
          badge: 'bg-[#e6f4ea] text-[#137333] border-[#ceead6]',
          icon: 'bg-[#34A853]/10 text-[#34A853]',
          border: 'hover:border-[#34A853]',
        };
      case 'google-yellow':
        return {
          badge: 'bg-[#fef7e0] text-[#b06000] border-[#feefc3]',
          icon: 'bg-[#FBBC05]/15 text-[#b06000]',
          border: 'hover:border-[#FBBC05]',
        };
      case 'google-red':
        return {
          badge: 'bg-[#fce8e6] text-[#c5221f] border-[#fad2cf]',
          icon: 'bg-[#EA4335]/10 text-[#EA4335]',
          border: 'hover:border-[#EA4335]',
        };
      default:
        return {
          badge: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: 'bg-blue-100 text-blue-600',
          border: 'hover:border-blue-500',
        };
    }
  };

  return (
    <section id="servicios" className="bg-[#ffffff] py-16 lg:py-24 border-b border-[#e1e2eb]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0058bd] bg-[#d8e2ff] px-3.5 py-1 rounded-full inline-block mb-3">
            Nuestros Servicios Especializados
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#191b22] mb-4 tracking-tight">
            Ingeniería de Conversión para cada clic de Google
          </h2>
          <p className="text-base sm:text-lg text-[#424753] leading-relaxed">
            No hacemos páginas web decorativas; construimos máquinas de captación de clientes respaldadas por estándares oficiales de Google Partner.
          </p>
        </div>

        {/* 4 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => {
            const Icon = getIcon(service.iconName);
            const style = getColorClasses(service.color);

            return (
              <div
                key={service.id}
                id={`service-${service.id}`}
                className={`bg-[#f9f9ff] p-8 rounded-3xl border border-[#e1e2eb] transition-all duration-300 shadow-level-1 hover:shadow-level-2 ${style.border} flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${style.icon} transition-transform group-hover:scale-110 duration-200`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    {service.badge && (
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border ${style.badge}`}>
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#191b22] mb-3 group-hover:text-[#0058bd] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#424753] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet points */}
                  <ul className="space-y-2.5 mb-6">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm text-[#191b22]">
                        <CheckCircle2 className="w-4 h-4 text-[#34A853] shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#e1e2eb]/60 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500">
                    Incluido en el paquete anual
                  </span>
                  <button
                    onClick={onClaimOffer}
                    className="text-sm font-bold text-[#0058bd] hover:text-[#4285F4] flex items-center gap-1 group/btn cursor-pointer"
                  >
                    <span>Contratar ahora</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
