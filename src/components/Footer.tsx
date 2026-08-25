import React, { useState } from 'react';
import { ShieldCheck, MessageCircle, Mail, Phone, ExternalLink, X } from 'lucide-react';

interface FooterProps {
  onOpenCheckout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCheckout }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer id="main-footer" className="bg-[#f2f3fd] w-full border-t border-[#c2c6d5]/40 py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Brand & Partner Info */}
            <div className="md:col-span-5 space-y-3">
              <a href="#" className="font-bold text-2xl tracking-tight text-[#4285F4] flex items-center gap-2">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQYPQn-IopmMNjq4qQ284IiyqNOLlM3WgG9FZYhRwzA177hPSDM_VxtsyT-URqW1KrppB6MxmRDIdoAuKPNeoxLm_shRO-oz4AYXevBVuxDIl7x0fCu49r1Li2Fmds3SOQDCLfvB5Mz7zPeSZqGxYdcX8ONY5jxpkZhJSfSvUSx6lJFgBZeyJjcvX5HmI-0weDUOYtBgnoGdsWGFSktUHNhWSbchY_N8DNDLiivM2CpiXrRL9f9a0mCA"
                  alt="ikeero logo"
                  className="h-7 w-auto object-contain"
                />
                <span>ikeero</span>
              </a>
              <p className="text-xs sm:text-sm text-[#424753] leading-relaxed max-w-sm">
                © 2024 - 2026 ikeero. Partner de Google Certificado. Especialistas en páginas de aterrizaje de alto rendimiento publicitario. Todos los derechos reservados.
              </p>
              
              <div className="flex items-center gap-2 text-xs text-[#006b2b] font-semibold bg-[#e6f4ea] px-3 py-1.5 rounded-lg w-fit border border-[#ceead6]">
                <ShieldCheck className="w-4 h-4 text-[#34A853]" />
                Google Premier Partner Network Member
              </div>
            </div>

            {/* Quick Navigation / Legal Links */}
            <div className="md:col-span-7 flex flex-wrap gap-6 sm:gap-8 justify-start md:justify-end text-sm font-medium text-[#424753]">
              <button
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#4285F4] transition-colors cursor-pointer"
              >
                Privacidad
              </button>
              <button
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#4285F4] transition-colors cursor-pointer"
              >
                Términos del Servicio
              </button>
              <a
                href="#preguntas"
                className="hover:text-[#4285F4] transition-colors"
              >
                Soporte
              </a>
              <button
                onClick={onOpenCheckout}
                className="hover:text-[#4285F4] transition-colors cursor-pointer font-bold text-[#0058bd]"
              >
                Contacto Directo
              </button>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-gray-200/60 text-center text-xs text-gray-400">
            Diseñado para cumplir los requisitos de experiencia de página de destino de Google Ads (Puntaje de calidad 10/10).
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action Button */}
      <a
        id="floating-whatsapp-button"
        href="https://wa.me/525500000000?text=Hola%20ikeero,%20quiero%20informaci%C3%B3n%20sobre%20la%20landing%20page%20de%20$3,499%20MXN"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:shadow-[0_10px_35px_rgba(37,211,102,0.6)] flex items-center gap-2.5 transition-all duration-300 transform hover:scale-105 active:scale-95 group cursor-pointer"
        aria-label="Hablar por WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="text-sm font-extrabold hidden sm:inline">
          ¿Dudas? Chatea con un Asesor
        </span>
        <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping hidden sm:block"></span>
      </a>

      {/* Legal Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-black text-gray-900 mb-4">
              {legalModal === 'privacy' ? 'Aviso de Privacidad' : 'Términos y Condiciones del Servicio'}
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>En <strong>ikeero</strong> nos comprometemos a proteger la información personal y datos de contacto de tu negocio conforme a la legislación aplicable en México (LFPDPPP).</p>
                  <p>1. <strong>Uso de datos:</strong> Los datos recabados en los formularios se emplean exclusivamente para la creación, configuración técnica y entrega de tu landing page, así como la facturación del servicio.</p>
                  <p>2. <strong>Confidencialidad:</strong> Nunca vendemos, compartimos ni divulgamos tus datos de tráfico o conversiones a terceros.</p>
                  <p>3. <strong>Seguridad:</strong> Todas las conexiones y pagos se procesan con cifrado SSL bancario.</p>
                </>
              ) : (
                <>
                  <p>1. <strong>Plazo de Entrega:</strong> ikeero se compromete a entregar la primera versión funcional de la landing page en un lapso de 48 a 72 horas hábiles tras recibir los accesos e información básica del cliente.</p>
                  <p>2. <strong>Dominio y Hosting:</strong> La cuota anual de $3,499 MXN incluye registro de dominio .com o .mx y servicio de hospedaje cloud administrado por un periodo de 12 meses renovables.</p>
                  <p>3. <strong>Revisiones ilimitadas previas a lanzamiento:</strong> Se realizarán los ajustes necesarios hasta que la estructura cumpla plenamente las especificaciones acordadas.</p>
                  <p>4. <strong>Compatibilidad Google Ads:</strong> La landing page se entrega optimizada para cumplir con los estándares técnicos y de medición de Google Ads.</p>
                </>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setLegalModal(null)}
                className="bg-[#0058bd] hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all"
              >
                Entendido y de acuerdo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
