import React from 'react';
import { CheckCircle2, ShieldCheck, TrendingUp, Zap, ArrowRight, Star } from 'lucide-react';

interface HeroSectionProps {
  onClaimOffer: () => void;
  onOpenAudit: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onClaimOffer, onOpenAudit }) => {
  return (
    <section id="hero-section" className="relative bg-[#0058bd] overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24 text-white">
      {/* Subtle background glow circles */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-10 left-10 w-80 h-80 bg-blue-300/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Copywriting & High Impact CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Google Partner Badge */}
            <div 
              id="hero-partner-badge"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/20 transition-colors px-3.5 py-1.5 rounded-full w-fit border border-white/25 backdrop-blur-md shadow-sm"
            >
              <div className="w-5 h-5 rounded-full bg-[#FBBC05] flex items-center justify-center text-slate-900 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="text-sm font-semibold tracking-wide text-white">
                Google Partner Certificado
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]"></span>
            </div>

            {/* Main Headline */}
            <h1 
              id="hero-headline"
              className="text-3xl sm:text-4xl lg:text-[50px] font-extrabold text-white leading-[1.15] tracking-tight"
            >
              ¿Cansado de tirar dinero en <span className="text-[#FBBC05] underline decoration-[#FBBC05]/40 decoration-wavy decoration-2">Google Ads</span>?
            </h1>

            {/* Sub-headline */}
            <p 
              id="hero-subtext"
              className="text-lg sm:text-xl text-blue-100/95 leading-relaxed max-w-[620px] font-normal"
            >
              Creamos landing pages diseñadas científicamente para convertir clics en clientes. Oferta exclusiva: Solo <strong className="text-white bg-blue-950/40 px-2 py-0.5 rounded border border-blue-400/30">$3,499 MXN/año</strong>.
            </p>

            {/* Quick value bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-blue-100 pt-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#34A853]"></span>
                <span>Entrega express en <strong>48 a 72 horas</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FBBC05]"></span>
                <span>Dominio, Hosting y Correo <strong>incluidos</strong></span>
              </div>
            </div>

            {/* CTA Buttons & Trust Proof */}
            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="hero-primary-cta"
                onClick={onClaimOffer}
                className="bg-[#FBBC05] hover:bg-[#f59e0b] text-[#191b22] text-lg font-extrabold px-8 py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-[0_8px_25px_rgba(251,188,5,0.4)] hover:shadow-[0_10px_30px_rgba(251,188,5,0.55)] text-center cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>¡Quiero vender más!</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center gap-2 justify-center sm:justify-start text-sm font-medium text-blue-100 bg-white/10 px-4 py-3 rounded-xl border border-white/15">
                <CheckCircle2 className="w-5 h-5 text-[#34A853] shrink-0" />
                <span>Resultados Garantizados</span>
              </div>
            </div>

            {/* Social Proof Mini Bar */}
            <div className="pt-2 flex items-center gap-3 text-xs text-blue-200">
              <div className="flex -space-x-1.5">
                <img className="w-6 h-6 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Client 1" />
                <img className="w-6 h-6 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Client 2" />
                <img className="w-6 h-6 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Client 3" />
              </div>
              <div className="flex items-center gap-1 text-[#FBBC05]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>Más de <strong>350+ negocios</strong> en México aumentando ventas</span>
            </div>

          </div>

          {/* Right Column: Hero Visual from User's Asset */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-4 border-white/20 group">
              <img
                id="hero-laptop-image"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6PgDa1eKWqLuYtBSVdD1hppiRW8qmnDcEXNB6p6aNYD01CnJr9BkTGjaLfx2ZaBxG1XXhNuHh-sAr6W4rz49o1YiZki-I2e-xjphWZNQaR72e9tK46iqyhOED2yjWCVUnBFml2Vk48EVqNlOh1su1WRbylz5q4lcwEY-KlOAXkKHfuRaErCU8JnaBIl5dg5Veh6xld8LpnxyKjNcD1QYiF0QFd79fnHTN7dDTM6lJ7IeDATDmWhh7Yw"
                alt="Dashboard showing high conversions on a laptop"
                className="w-full h-auto object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

              {/* Floating conversion badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between text-slate-900">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-green-100 text-green-700 flex items-center justify-center font-bold">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tasa de Conversión Promedio</p>
                    <p className="text-lg font-extrabold text-gray-900">8.4% <span className="text-xs text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded ml-1">+320% vs web normal</span></p>
                  </div>
                </div>
                <button
                  onClick={onOpenAudit}
                  className="text-xs font-bold text-[#4285F4] hover:underline cursor-pointer hidden sm:block"
                >
                  Auditar mi web →
                </button>
              </div>
            </div>

            {/* Decorative speed tag */}
            <div className="absolute -top-3 -right-3 bg-[#34A853] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 border-2 border-white animate-bounce">
              <Zap className="w-3.5 h-3.5 fill-current" />
              0.8s Carga Móvil
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
