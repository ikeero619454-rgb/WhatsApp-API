import React from 'react';
import { COMPARISON_DATA } from '../data/content';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';

interface ComparisonSectionProps {
  onClaimOffer: () => void;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({ onClaimOffer }) => {
  return (
    <section id="comparativa" className="bg-[#ffffff] py-16 lg:py-24 border-b border-[#e1e2eb]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0058bd] bg-[#d8e2ff] px-3.5 py-1 rounded-full inline-block mb-3">
            Comparativa Directa
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#191b22] mb-4 tracking-tight">
            Sitio Web Tradicional vs. Landing Page ikeero
          </h2>
          <p className="text-base sm:text-lg text-[#424753] leading-relaxed">
            Entiende por qué las empresas que usan páginas estándar pierden hasta el 80% de su presupuesto de pauta en Google.
          </p>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <div className="min-w-[640px] bg-white rounded-3xl border border-[#c2c6d5]/70 shadow-level-1 overflow-hidden">
            
            {/* Table Header */}
            <div className="grid grid-cols-12 bg-[#f2f3fd] border-b border-[#c2c6d5]/50 p-4 sm:p-5 text-sm font-bold text-gray-700 items-center">
              <div className="col-span-4 sm:col-span-5 text-gray-900 font-extrabold">
                Característica / Métrica
              </div>
              <div className="col-span-4 sm:col-span-3 text-center text-gray-500">
                Página Web Común
              </div>
              <div className="col-span-4 sm:col-span-4 text-center bg-[#0058bd] text-white py-2 px-3 rounded-xl font-black shadow-sm flex items-center justify-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FBBC05]" />
                Landing Page ikeero
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-100">
              {COMPARISON_DATA.map((row, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-12 p-4 sm:p-5 text-sm items-center transition-colors ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f9f9ff]'
                  }`}
                >
                  <div className="col-span-4 sm:col-span-5 font-semibold text-gray-900 flex items-center gap-2">
                    <span>{row.feature}</span>
                  </div>

                  <div className="col-span-4 sm:col-span-3 text-center text-gray-500 flex items-center justify-center gap-1.5 text-xs sm:text-sm">
                    <X className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{row.traditional}</span>
                  </div>

                  <div className="col-span-4 sm:col-span-4 text-center text-[#006b2b] font-bold flex items-center justify-center gap-1.5 text-xs sm:text-sm bg-green-50/60 py-2 rounded-lg">
                    <Check className="w-4 h-4 text-[#34A853] shrink-0 stroke-[3]" />
                    <span>{row.ikeero}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Table Footer CTA bar */}
            <div className="p-5 sm:p-6 bg-[#f0fdf4] border-t border-green-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-gray-900">¿Listo para cambiar tus resultados?</p>
                <p className="text-xs text-gray-600">Comienza hoy mismo con nuestra oferta promocional de $3,499 MXN/año.</p>
              </div>
              <button
                onClick={onClaimOffer}
                className="bg-[#34A853] hover:bg-green-600 text-white font-extrabold text-sm py-3 px-6 rounded-xl transition-all shadow-sm active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Adquirir Paquete Completo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
