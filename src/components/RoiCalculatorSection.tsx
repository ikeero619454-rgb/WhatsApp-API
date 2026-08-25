import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Users, Sparkles, ArrowRight, ShieldAlert } from 'lucide-react';

interface RoiCalculatorProps {
  onClaimOffer: () => void;
}

export const RoiCalculatorSection: React.FC<RoiCalculatorProps> = ({ onClaimOffer }) => {
  // Budget in MXN
  const [monthlyBudget, setMonthlyBudget] = useState<number>(15000);
  const [cpc, setCpc] = useState<number>(18); // Average cost per click in MXN

  // Calculations
  const estimatedClicks = Math.floor(monthlyBudget / (cpc || 1));
  
  // Traditional site vs ikeero
  const standardConversionRate = 1.4; // 1.4% typical for bad site
  const ikeeroConversionRate = 7.5; // 7.5% typical for ikeero landing page

  const standardLeads = Math.max(1, Math.round((estimatedClicks * standardConversionRate) / 100));
  const ikeeroLeads = Math.max(1, Math.round((estimatedClicks * ikeeroConversionRate) / 100));
  
  const additionalLeads = ikeeroLeads - standardLeads;
  const leadMultiplier = (ikeeroLeads / standardLeads).toFixed(1);

  const standardCpa = Math.round(monthlyBudget / standardLeads);
  const ikeeroCpa = Math.round(monthlyBudget / ikeeroLeads);
  const wastedBudget = Math.round(monthlyBudget * (1 - standardConversionRate / ikeeroConversionRate));

  return (
    <section id="calculadora" className="bg-[#f9f9ff] py-16 lg:py-24 border-b border-[#e1e2eb]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0058bd] bg-[#d8e2ff] px-3.5 py-1 rounded-full inline-block mb-3">
            Calculadora Interactiva
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#191b22] mb-4 tracking-tight">
            ¿Cuánto dinero estás dejando sobre la mesa en Google Ads?
          </h2>
          <p className="text-base sm:text-lg text-[#424753] leading-relaxed">
            Mueve los controles para simular cuántos clientes potenciales nuevos ganarías cada mes al reemplazar tu sitio web lento por una landing page optimizada.
          </p>
        </div>

        {/* Interactive Calculator Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#c2c6d5]/70 shadow-level-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
              <Calculator className="w-6 h-6 text-[#4285F4]" />
              <h3 className="text-xl font-bold text-gray-900">Ingresa tus datos de Google Ads</h3>
            </div>

            {/* Monthly Budget Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Presupuesto mensual en Google Ads:
                </label>
                <span className="text-lg font-bold text-[#0058bd] bg-blue-50 px-3 py-0.5 rounded-lg border border-blue-200">
                  ${monthlyBudget.toLocaleString('es-MX')} MXN
                </span>
              </div>
              <input
                type="range"
                min="3000"
                max="100000"
                step="1000"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                className="w-full h-2.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-[#4285F4]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>$3,000 MXN</span>
                <span>$50,000 MXN</span>
                <span>$100,000+ MXN</span>
              </div>
            </div>

            {/* CPC Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Costo por Clic Promedio (CPC Estimado):
                </label>
                <span className="text-lg font-bold text-gray-800 bg-gray-100 px-3 py-0.5 rounded-lg">
                  ${cpc} MXN / clic
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="1"
                value={cpc}
                onChange={(e) => setCpc(Number(e.target.value))}
                className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#4285F4]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>$5 MXN (Bajo)</span>
                <span>$30 MXN (Medio)</span>
                <span>$60 MXN (Competido)</span>
              </div>
            </div>

            {/* Summary metrics note */}
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#FBBC05] shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold block mb-0.5">Diagnóstico actual con tu tráfico ({estimatedClicks.toLocaleString()} clics/mes):</strong>
                Con un sitio web no optimizado, estás desperdiciando aproximadamente <strong>${wastedBudget.toLocaleString('es-MX')} MXN</strong> mensuales en clics de usuarios que se van sin contactarte.
              </div>
            </div>

            <div className="text-xs text-gray-500 italic">
              * Datos basados en el promedio de más de 300 landing pages construidas por ikeero para PYMES en México y Latinoamérica.
            </div>
          </div>

          {/* Results Comparison Column */}
          <div className="lg:col-span-6 bg-gradient-to-br from-blue-50/80 to-indigo-50/40 rounded-2xl p-6 sm:p-8 border border-blue-100 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0058bd] bg-white px-3 py-1 rounded-full shadow-2xs inline-block mb-4">
                Proyección de Resultados Mensuales
              </span>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Traditional site column */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
                  <p className="text-xs text-gray-500 font-semibold mb-1">Sitio Web Normal (1.4%)</p>
                  <p className="text-2xl font-bold text-gray-700">{standardLeads}</p>
                  <p className="text-xs text-gray-500">Contactos / mes</p>
                  <p className="text-[11px] text-red-600 font-medium mt-2 pt-2 border-t border-gray-100">
                    Costo: ${standardCpa.toLocaleString('es-MX')} por lead
                  </p>
                </div>

                {/* ikeero Landing Page column */}
                <div className="bg-gradient-to-b from-[#0058bd] to-[#1a73e8] p-4 rounded-xl text-white text-center shadow-lg transform scale-105 border-2 border-[#FBBC05]">
                  <div className="text-[10px] font-extrabold uppercase bg-[#FBBC05] text-slate-900 px-2 py-0.5 rounded-full inline-block mb-1">
                    Con ikeero (7.5%)
                  </div>
                  <p className="text-3xl font-black">{ikeeroLeads}</p>
                  <p className="text-xs text-blue-100">Contactos / mes</p>
                  <p className="text-[11px] text-green-300 font-bold mt-2 pt-2 border-t border-blue-400/50">
                    Costo: ${ikeeroCpa.toLocaleString('es-MX')} por lead
                  </p>
                </div>
              </div>

              {/* Big Highlight Box */}
              <div className="bg-white p-5 rounded-2xl border-2 border-[#34A853] shadow-sm mb-6 text-center">
                <p className="text-xs font-bold text-[#006b2b] uppercase tracking-wider mb-1">
                  Ganancia Neta Estimada para tu Negocio:
                </p>
                <p className="text-3xl sm:text-4xl font-black text-[#191b22]">
                  +{additionalLeads} clientes potenciales <span className="text-sm font-normal text-gray-500">/mes</span>
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  ¡Multiplicas tus contactos por <strong className="text-[#34A853]">{leadMultiplier}x</strong> con el mismo presupuesto de Google Ads!
                </p>
              </div>
            </div>

            {/* CTA to get offer */}
            <button
              onClick={onClaimOffer}
              className="w-full bg-[#FBBC05] hover:bg-[#f59e0b] text-gray-900 font-extrabold text-base py-3.5 px-6 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Multiplicar mis leads por solo $3,499 MXN</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
