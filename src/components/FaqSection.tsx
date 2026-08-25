import React, { useState } from 'react';
import { FAQS } from '../data/content';
import { ChevronDown, HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';

interface FaqSectionProps {
  onClaimOffer: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onClaimOffer }) => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  const categories = [
    { id: 'all', label: 'Todas las dudas' },
    { id: 'general', label: 'General' },
    { id: 'pagos', label: 'Precios y Pagos' },
    { id: 'ads', label: 'Google Ads' },
    { id: 'tecnico', label: 'Dominio y Hosting' },
  ];

  const filteredFaqs = activeCategory === 'all'
    ? FAQS
    : FAQS.filter((f) => f.category === activeCategory);

  return (
    <section id="preguntas" className="bg-[#f9f9ff] py-16 lg:py-24 border-b border-[#e1e2eb]">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0058bd] bg-[#d8e2ff] px-3.5 py-1 rounded-full inline-block mb-3">
            Transparencia Total
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#191b22] mb-4 tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="text-base sm:text-lg text-[#424753] leading-relaxed">
            Resolvemos todas tus dudas sobre tiempos de entrega, dominio, hosting y compatibilidad con tus anuncios de Google Ads.
          </p>

          {/* Category tabs */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#0058bd] text-white shadow-sm'
                    : 'bg-white text-[#424753] hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#0058bd]/50 shadow-level-1'
                    : 'bg-white border-[#c2c6d5]/50 hover:border-gray-300'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-bold text-base sm:text-lg text-[#191b22]">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen ? 'bg-blue-50 text-[#0058bd] rotate-180' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#424753] leading-relaxed border-t border-gray-100 animate-in fade-in duration-150">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-base">¿Tienes una duda específica sobre tu campaña?</h4>
              <p className="text-xs sm:text-sm text-gray-500">Chatea en vivo por WhatsApp con un asesor técnico de ikeero.</p>
            </div>
          </div>
          <button
            onClick={onClaimOffer}
            className="whitespace-nowrap bg-[#34A853] hover:bg-green-600 text-white font-bold text-sm px-5 py-3 rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
          >
            Aprovechar Oferta $3,499 MXN
          </button>
        </div>

      </div>
    </section>
  );
};
