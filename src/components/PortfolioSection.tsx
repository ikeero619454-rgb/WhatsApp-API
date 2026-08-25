import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/content';
import { CaseStudy } from '../types';
import { TrendingUp, ArrowUpRight, CheckCircle2, Star, Quote, ChevronRight, X } from 'lucide-react';

interface PortfolioSectionProps {
  onClaimOffer: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onClaimOffer }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalStudy, setActiveModalStudy] = useState<CaseStudy | null>(null);

  const categories = [
    { id: 'all', label: 'Todos los casos' },
    { id: 'Salud y Medicina', label: 'Salud & Dental' },
    { id: 'Servicios Profesionales', label: 'Legal & Finanzas' },
    { id: 'Bienes Raíces', label: 'Inmobiliaria' },
    { id: 'B2B & Servicios', label: 'B2B & Logística' },
  ];

  const filteredStudies = selectedCategory === 'all'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((item) => item.category === selectedCategory);

  return (
    <section id="portafolio" className="bg-[#f2f3fd] py-16 lg:py-24 border-b border-[#e1e2eb]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#006b2b] bg-[#dcfce7] px-3.5 py-1 rounded-full inline-block mb-3">
            Resultados Comprobados
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#191b22] mb-4 tracking-tight">
            Casos de Éxito: Más clientes con menos inversión
          </h2>
          <p className="text-base sm:text-lg text-[#424753] leading-relaxed">
            Descubre cómo empresas en México transformaron sus campañas de Google Ads aumentando hasta un 400% sus prospectos calificados.
          </p>

          {/* Industry Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0058bd] text-white shadow-md'
                    : 'bg-white text-[#424753] hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              id={`portfolio-${study.id}`}
              className="bg-white rounded-3xl overflow-hidden border border-[#c2c6d5]/60 shadow-level-1 hover:shadow-level-2 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image & Overlay Header */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent"></div>
                
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                  {study.industry}
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-semibold text-blue-200 mb-0.5">{study.client}</p>
                  <h3 className="text-xl font-bold leading-snug">{study.title}</h3>
                </div>
              </div>

              {/* Body Content & Stats */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <p className="text-sm text-[#424753] leading-relaxed">
                  {study.description}
                </p>

                {/* Before vs After Metric Grid */}
                <div className="bg-[#f9f9ff] rounded-2xl p-4 border border-[#e1e2eb] grid grid-cols-2 gap-3 text-center">
                  <div className="p-2.5 bg-red-50/60 rounded-xl border border-red-100">
                    <span className="text-[11px] font-bold text-red-600 block uppercase">Antes (Sitio Web)</span>
                    <p className="text-lg font-black text-gray-800">{study.beforeStats.conversionRate}</p>
                    <p className="text-[11px] text-gray-500">{study.beforeStats.monthlyLeads} leads/mes ({study.beforeStats.cpa})</p>
                  </div>

                  <div className="p-2.5 bg-green-50 rounded-xl border border-green-200">
                    <span className="text-[11px] font-bold text-green-700 block uppercase">Con ikeero</span>
                    <p className="text-lg font-black text-[#006b2b]">{study.afterStats.conversionRate}</p>
                    <p className="text-[11px] text-green-800 font-bold">{study.afterStats.monthlyLeads} leads/mes ({study.afterStats.cpa})</p>
                  </div>
                </div>

                {/* Testimonial Quote */}
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100/70 relative">
                  <Quote className="w-5 h-5 text-blue-300 absolute top-3 right-3" />
                  <p className="text-xs italic text-gray-700 leading-relaxed mb-2 pr-6">
                    "{study.testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#4285F4] text-white flex items-center justify-center text-[10px] font-bold">
                      {study.testimonial.author[0]}
                    </div>
                    <span className="text-xs font-bold text-gray-900">{study.testimonial.author}</span>
                    <span className="text-[11px] text-gray-500">• {study.testimonial.role}</span>
                  </div>
                </div>

                {/* Action button */}
                <button
                  onClick={() => setActiveModalStudy(study)}
                  className="w-full py-3 px-4 rounded-xl border border-[#4285F4]/40 text-[#0058bd] hover:bg-[#0058bd] hover:text-white font-bold text-sm transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Ver detalles y características técnicas</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Case Study Detail */}
        {activeModalStudy && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
              
              <button
                onClick={() => setActiveModalStudy(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-bold uppercase tracking-wider text-[#0058bd] bg-blue-50 px-3 py-1 rounded-full inline-block mb-2">
                {activeModalStudy.industry}
              </span>

              <h3 className="text-2xl font-black text-gray-900 mb-2">
                {activeModalStudy.title}
              </h3>
              <p className="text-sm text-gray-500 mb-6">Cliente: {activeModalStudy.client}</p>

              <div className="rounded-2xl overflow-hidden mb-6 h-48 sm:h-64">
                <img src={activeModalStudy.image} alt={activeModalStudy.title} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-4 mb-6 text-sm text-gray-700">
                <h4 className="font-bold text-gray-900 text-base">Estrategia Implementada:</h4>
                <p>{activeModalStudy.description}</p>

                <h4 className="font-bold text-gray-900 text-base pt-2">Optimizaciones Clave Realizadas:</h4>
                <ul className="space-y-2">
                  {activeModalStudy.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-800">
                      <CheckCircle2 className="w-4 h-4 text-[#34A853] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-2xl border border-green-200 mb-6">
                <p className="text-xs font-bold text-green-800 uppercase mb-1">Impacto Final en el Negocio</p>
                <p className="text-sm text-green-950">
                  Aumento de <strong>{activeModalStudy.beforeStats.monthlyLeads}</strong> a <strong>{activeModalStudy.afterStats.monthlyLeads} contactos mensuales</strong>, reduciendo el costo por adquisición de {activeModalStudy.beforeStats.cpa} a <strong>{activeModalStudy.afterStats.cpa}</strong>.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setActiveModalStudy(null);
                    onClaimOffer();
                  }}
                  className="flex-1 bg-[#34A853] hover:bg-green-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all text-center"
                >
                  Quiero resultados así en mi negocio ($3,499 MXN)
                </button>
                <button
                  onClick={() => setActiveModalStudy(null)}
                  className="px-5 py-3.5 rounded-xl border border-gray-300 font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cerrar
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
