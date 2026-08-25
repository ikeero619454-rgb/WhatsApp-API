import React, { useState, useEffect } from 'react';
import { CheckCircle2, Rocket, ShieldCheck, Zap, Clock, HelpCircle, Gift, Sparkles } from 'lucide-react';

interface OfferPricingSectionProps {
  onClaimOffer: () => void;
  onOpenAudit: () => void;
}

export const OfferPricingSection: React.FC<OfferPricingSectionProps> = ({ onClaimOffer, onOpenAudit }) => {
  // Urgency Countdown Timer (simulated 14 hours countdown)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <section id="precios" className="bg-[#f0fdf4] py-16 lg:py-24 border-b border-[#dcfce7] relative overflow-hidden">
      {/* Decorative background blur shapes */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-green-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Countdown Banner */}
        <div className="mb-12 bg-white rounded-2xl p-4 sm:p-5 border border-green-200 shadow-sm max-w-[850px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-[#EA4335]/10 text-[#EA4335] flex items-center justify-center font-bold shrink-0">
              <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#EA4335]">¡Precio promocional por tiempo limitado!</p>
              <p className="text-sm font-semibold text-gray-800">Esta oferta para nuevos clientes de Google Ads expira pronto:</p>
            </div>
          </div>

          {/* Clock digits */}
          <div className="flex items-center gap-2">
            <div className="bg-gray-900 text-white font-mono font-bold text-base px-3 py-1.5 rounded-lg shadow-inner">
              {formatNumber(timeLeft.hours)}h
            </div>
            <span className="text-gray-500 font-bold">:</span>
            <div className="bg-gray-900 text-white font-mono font-bold text-base px-3 py-1.5 rounded-lg shadow-inner">
              {formatNumber(timeLeft.minutes)}m
            </div>
            <span className="text-gray-500 font-bold">:</span>
            <div className="bg-[#EA4335] text-white font-mono font-bold text-base px-3 py-1.5 rounded-lg shadow-inner">
              {formatNumber(timeLeft.seconds)}s
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Solution & Feature List (Faithful to Screenshot) */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#006b2b] bg-[#dcfce7] px-3.5 py-1 rounded-full inline-block mb-3">
              Solución Llave en Mano
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#191b22] mb-4 tracking-tight leading-tight">
              La solución completa para tu negocio
            </h2>
            
            <p className="text-base sm:text-lg text-[#424753] mb-8 leading-relaxed">
              Todo lo que necesitas para lanzar campañas rentables en Google Ads, empaquetado en una sola solución optimizada.
            </p>

            {/* Feature List exactly matching prompt */}
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3.5 group">
                <span className="text-[#34A853] mt-0.5 shrink-0 bg-white p-1 rounded-full shadow-sm border border-green-200">
                  <CheckCircle2 className="w-5 h-5 fill-[#34A853] text-white" />
                </span>
                <span className="text-base text-[#191b22]">
                  <strong>Dominio y Hosting</strong> incluidos por un año.
                </span>
              </li>

              <li className="flex items-start gap-3.5 group">
                <span className="text-[#34A853] mt-0.5 shrink-0 bg-white p-1 rounded-full shadow-sm border border-green-200">
                  <CheckCircle2 className="w-5 h-5 fill-[#34A853] text-white" />
                </span>
                <span className="text-base text-[#191b22]">
                  <strong>Correo Corporativo</strong> para proyectar profesionalismo.
                </span>
              </li>

              <li className="flex items-start gap-3.5 group">
                <span className="text-[#34A853] mt-0.5 shrink-0 bg-white p-1 rounded-full shadow-sm border border-green-200">
                  <CheckCircle2 className="w-5 h-5 fill-[#34A853] text-white" />
                </span>
                <span className="text-base text-[#191b22]">
                  <strong>Diseño UX Estratégico</strong> enfocado 100% en conversión.
                </span>
              </li>

              <li className="flex items-start gap-3.5 group bg-blue-50/80 p-3 rounded-xl border border-blue-200/80">
                <span className="text-[#4285F4] mt-0.5 shrink-0 bg-white p-1 rounded-full shadow-sm border border-blue-200">
                  <Rocket className="w-5 h-5 text-[#4285F4]" />
                </span>
                <span className="text-base text-[#0058bd] font-medium">
                  <strong>Diseñado específicamente para Google Ads</strong> (Máxima compatibilidad con algoritmos Smart Bidding).
                </span>
              </li>
            </ul>

            {/* Extra Trust Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-[#34A853]" />
                Certificado SSL Incluido
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-2xs">
                <Zap className="w-4 h-4 text-[#FBBC05]" />
                Entrega en 48-72h
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-2xs">
                <Gift className="w-4 h-4 text-[#4285F4]" />
                Pixel GA4 y WhatsApp Listos
              </div>
            </div>
          </div>

          {/* Right Column: Highlighted Price Card (Faithful to Screenshot) */}
          <div className="lg:col-span-5">
            <div 
              id="main-pricing-card"
              className="bg-white rounded-3xl p-8 sm:p-9 border-2 border-[#34A853]/40 relative shadow-[0_15px_40px_rgba(52,168,83,0.12)] hover:shadow-[0_20px_50px_rgba(52,168,83,0.2)] transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Limited Offer Tag */}
              <div className="absolute -top-3.5 right-6 sm:right-8 bg-[#EA4335] text-white px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Oferta Limitada
              </div>

              {/* Price Header */}
              <div className="text-center mb-6 pt-2">
                <p className="text-[#424753] line-through text-lg mb-1 font-medium">
                  Antes $4,500 MXN
                </p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-[#0058bd] tracking-tight">
                    $3,499
                  </span>
                  <span className="text-lg font-semibold text-[#424753]">
                    MXN/año
                  </span>
                </div>
                <p className="text-xs text-[#006b2b] font-bold mt-2 bg-green-50 py-1 px-3 rounded-full inline-block border border-green-200">
                  Ahorras $1,001 MXN hoy (-22% Descuento)
                </p>
              </div>

              {/* Package Summary Box */}
              <div className="bg-[#f9f9ff] rounded-2xl p-4 mb-6 border border-[#e1e2eb] text-xs space-y-2 text-gray-700">
                <div className="flex justify-between items-center py-1 border-b border-gray-200/60">
                  <span className="font-medium">Landing Page 100% a medida</span>
                  <span className="font-bold text-green-700">Incluido</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-200/60">
                  <span className="font-medium">Dominio .com/.mx + Hosting Cloud 1 año</span>
                  <span className="font-bold text-green-700">Incluido</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-200/60">
                  <span className="font-medium">Correos Corporativos & SSL</span>
                  <span className="font-bold text-green-700">Incluido</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="font-medium">Soporte y Mantenimiento Anual</span>
                  <span className="font-bold text-green-700">Incluido</span>
                </div>
              </div>

              {/* Primary Green CTA Button */}
              <button
                id="claim-offer-button"
                onClick={onClaimOffer}
                className="w-full bg-[#34A853] hover:bg-[#2d9249] text-white text-lg font-extrabold px-6 py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-[0_8px_20px_rgba(52,168,83,0.35)] hover:shadow-[0_10px_25px_rgba(52,168,83,0.5)] mb-3 text-center cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Reclamar Oferta Ahora</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <p className="text-center text-xs text-[#424753] font-medium">
                Sin costos ocultos. Renovación transparente.
              </p>

              {/* Payment Methods Mini Icons */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center gap-3 text-xs text-gray-400">
                <span>Aceptamos:</span>
                <span className="font-semibold text-gray-600">💳 Tarjeta</span>
                <span>•</span>
                <span className="font-semibold text-gray-600">🏦 SPEI</span>
                <span>•</span>
                <span className="font-semibold text-gray-600">🏪 OXXO</span>
                <span>•</span>
                <span className="font-semibold text-gray-600">PayPal</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
