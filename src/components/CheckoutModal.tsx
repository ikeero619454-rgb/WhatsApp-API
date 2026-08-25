import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, CreditCard, Building, Phone, Mail, Sparkles, Lock, ArrowRight, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { OrderFormData } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<OrderFormData>({
    businessName: '',
    websiteUrl: '',
    industry: 'Servicios Profesionales',
    contactName: '',
    email: '',
    whatsapp: '',
    monthlyAdsBudget: '$10,000 - $25,000 MXN',
    mainGoal: 'Captar mensajes de WhatsApp y llamadas',
    billingFrequency: 'annual',
    paymentMethod: 'card',
    needCampaignSetup: true,
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.businessName || !formData.contactName || !formData.whatsapp || !formData.email) {
        alert('Por favor completa los datos obligatorios para continuar.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        const randomOrder = 'IK-' + Math.floor(100000 + Math.random() * 900000);
        setOrderNumber(randomOrder);
        setStep(3);

        // Confetti celebration
        try {
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#4285F4', '#34A853', '#FBBC05', '#EA4335'],
          });
        } catch {
          // ignore
        }
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative my-6 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Stepper Indicator */}
        {step < 3 && (
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex items-center gap-1.5">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 1 ? 'bg-[#0058bd] text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                1
              </span>
              <span className="text-xs font-bold text-gray-800">Negocio</span>
            </div>
            <div className="w-8 h-0.5 bg-gray-200"></div>
            <div className="flex items-center gap-1.5">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 2 ? 'bg-[#0058bd] text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                2
              </span>
              <span className="text-xs font-bold text-gray-800">Pago & Plan</span>
            </div>
          </div>
        )}

        {/* STEP 1: Datos del Negocio */}
        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div className="text-center mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#006b2b] bg-[#dcfce7] px-3 py-1 rounded-full inline-block mb-1">
                Oferta Especial $3,499 MXN/año
              </span>
              <h3 className="text-2xl font-black text-gray-900">
                Impulsa tus ventas en Google Ads
              </h3>
              <p className="text-xs text-gray-500">
                Paso 1: Cuéntanos sobre tu negocio para preparar la estructura ideal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Nombre del Negocio *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Clínica Dental Polanco"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Giro / Industria *
                </label>
                <select
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent text-sm bg-white"
                >
                  <option value="Salud y Medicina">Salud, Dental y Medicina</option>
                  <option value="Servicios Profesionales">Legal, Contable y Asesoría</option>
                  <option value="Bienes Raíces">Inmobiliaria y Construcción</option>
                  <option value="Servicios Locales">Mantenimiento, Fletes y Hogar</option>
                  <option value="B2B & Industrial">B2B, Maquinaria e Industria</option>
                  <option value="Educación y Cursos">Educación y Cursos</option>
                  <option value="Otro">Otro giro</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Nombre de Contacto *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Roberto Sánchez"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  WhatsApp (para avisos de leads) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ej: +52 55 1234 5678"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Correo Electrónico *
              </label>
              <input
                type="email"
                required
                placeholder="contacto@tunegocio.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Sitio web actual (opcional si ya tienes uno):
              </label>
              <input
                type="text"
                placeholder="www.ejemplo.com (o déjalo vacío si empezaremos desde cero)"
                value={formData.websiteUrl}
                onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0058bd] hover:bg-[#1a73e8] text-white font-extrabold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Continuar al Paso 2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: Pago & Resumen */}
        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div className="text-center mb-3">
              <h3 className="text-2xl font-black text-gray-900">
                Confirmación de Orden
              </h3>
              <p className="text-xs text-gray-500">
                Revisa tu paquete y selecciona tu forma de pago preferida.
              </p>
            </div>

            {/* Order Summary Box */}
            <div className="p-4 bg-green-50 rounded-2xl border border-green-200 text-xs space-y-2">
              <div className="flex justify-between items-center font-bold text-gray-900 text-sm">
                <span>Landing Page Anual ikeero Google Ads</span>
                <span className="text-[#0058bd]">$3,499 MXN</span>
              </div>
              <ul className="text-gray-600 space-y-1 pt-1 border-t border-green-200">
                <li className="flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  Dominio .com/.mx + Hosting Cloud de Alta Velocidad por 1 año
                </li>
                <li className="flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  Diseño UX y Copywriting especializado para Google Ads
                </li>
                <li className="flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  Configuración de GA4, Tag Manager y WhatsApp
                </li>
                <li className="flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  Garantía de satisfacción y entrega en 48-72h
                </li>
              </ul>
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                Método de Pago Preferido:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'card', label: 'Tarjeta Débito/Crédito', desc: 'Hasta 3 MSI', icon: '💳' },
                  { id: 'spei', label: 'Transferencia SPEI', desc: 'Confirmación inmediata', icon: '🏦' },
                  { id: 'oxxo', label: 'Efectivo en OXXO', desc: 'Ficha de pago', icon: '🏪' },
                  { id: 'paypal', label: 'PayPal Seguro', desc: 'Protección al comprador', icon: '🅿️' },
                ].map((pm) => (
                  <button
                    type="button"
                    key={pm.id}
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.id as any })}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.paymentMethod === pm.id
                        ? 'border-[#0058bd] bg-blue-50/70 shadow-sm ring-1 ring-[#0058bd]'
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{pm.icon}</span>
                      <div>
                        <p className="text-xs font-bold text-gray-900">{pm.label}</p>
                        <p className="text-[10px] text-gray-500">{pm.desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Campaign Assistance checkbox */}
            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-blue-50 border border-blue-100 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.needCampaignSetup}
                onChange={(e) => setFormData({ ...formData, needCampaignSetup: e.target.checked })}
                className="mt-0.5 rounded text-[#0058bd] focus:ring-[#0058bd]"
              />
              <span className="text-xs text-gray-800">
                <strong>¿Deseas asesoría gratuita de un estratega Google Partner</strong> para revisar tu cuenta de Google Ads y palabras clave sin costo extra?
              </span>
            </label>

            {/* Trust and SSL badge */}
            <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500">
              <Lock className="w-3.5 h-3.5 text-green-600" />
              <span>Transacción encriptada con certificado de seguridad SSL de 256 bits</span>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                ← Regresar
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-[#34A853] hover:bg-green-600 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Procesando solicitud...</span>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Confirmar y Reclamar Oferta ($3,499 MXN)</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Order Completed Celebratory State */}
        {step === 3 && (
          <div className="text-center py-4 space-y-4 animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 rounded-full bg-green-100 text-[#34A853] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <span className="text-xs font-bold text-[#006b2b] uppercase tracking-wider bg-green-100 px-3 py-1 rounded-full inline-block">
              ¡Felicidades! Orden Reservada Exitosamente
            </span>

            <h3 className="text-2xl font-black text-gray-900">
              ¡Tu oferta ha sido bloqueada!
            </h3>

            <p className="text-xs text-gray-600 max-w-md mx-auto">
              Folio de pedido: <strong className="text-gray-900 font-mono text-sm">{orderNumber}</strong>. Hemos enviado los detalles y comprobante a <strong>{formData.email}</strong>.
            </p>

            {/* Next Steps Box */}
            <div className="p-4 bg-blue-50/80 rounded-2xl border border-blue-200 text-left text-xs space-y-2 text-gray-800">
              <p className="font-bold text-sm text-[#0058bd] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Siguientes Pasos Inmediatos:
              </p>
              <p>1. Un Project Manager certificado de ikeero te contactará por WhatsApp al <strong>{formData.whatsapp}</strong> en los próximos 15 minutos para iniciar el brief creativo.</p>
              <p>2. En <strong>48 a 72 horas hábiles</strong> recibirás el enlace privado de tu landing page lista para revisión.</p>
              <p>3. Conectaremos tu dominio, correos y pixel de Google Ads para comenzar a recibir prospectos.</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/525500000000?text=Hola%20ikeero,%20acabo%20de%20reservar%20mi%20landing%20page%20folio%20${orderNumber}%20para%20${encodeURIComponent(formData.businessName)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#25D366] hover:bg-[#1eb956] text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all text-center flex items-center justify-center gap-2"
              >
                <span>💬 Abrir WhatsApp de Onboarding</span>
              </a>

              <button
                onClick={onClose}
                className="px-5 py-3.5 rounded-xl border border-gray-300 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Finalizar
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
