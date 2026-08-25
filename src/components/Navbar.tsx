import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, CheckCircle2, ShieldCheck, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onOpenCheckout: () => void;
  onOpenAudit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCheckout, onOpenAudit }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Calculadora ROI', href: '#calculadora' },
    { label: 'Precios', href: '#precios' },
    { label: 'Preguntas', href: '#preguntas' },
  ];

  return (
    <>
      {/* Top Banner Notice */}
      <div id="top-announcement-bar" className="bg-[#191b22] text-white text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2 border-b border-gray-800">
        <span className="inline-flex items-center gap-1 text-[#FBBC05] font-semibold">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Oferta de Verano Google Ads:
        </span>
        <span>Landing Page Completa + Dominio + Hosting por solo <strong>$3,499 MXN/año</strong></span>
        <button 
          onClick={onOpenCheckout}
          className="ml-2 underline text-[#FBBC05] hover:text-yellow-300 transition-colors hidden sm:inline"
        >
          Aprovechar Ahora →
        </button>
      </div>

      <nav
        id="main-navbar"
        className={`sticky top-0 w-full z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-[#f9f9ff]/95 backdrop-blur-md shadow-sm border-b border-[#e1e2eb]'
            : 'bg-[#f9f9ff] border-b border-[#e1e2eb]/60'
        }`}
      >
        <div className="max-w-[1200px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            id="brand-logo-link"
            href="#"
            className="flex items-center gap-2.5 group transition-transform active:scale-95"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQYPQn-IopmMNjq4qQ284IiyqNOLlM3WgG9FZYhRwzA177hPSDM_VxtsyT-URqW1KrppB6MxmRDIdoAuKPNeoxLm_shRO-oz4AYXevBVuxDIl7x0fCu49r1Li2Fmds3SOQDCLfvB5Mz7zPeSZqGxYdcX8ONY5jxpkZhJSfSvUSx6lJFgBZeyJjcvX5HmI-0weDUOYtBgnoGdsWGFSktUHNhWSbchY_N8DNDLiivM2CpiXrRL9f9a0mCA"
              alt="ikeero logo"
              className="h-8 w-auto object-contain"
            />
            <span className="font-bold text-2xl tracking-tight text-[#4285F4]">
              ikeero
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 text-[11px] font-semibold text-[#006b2b] bg-[#e6f4ea] px-2 py-0.5 rounded-full border border-[#ceead6]">
              <ShieldCheck className="w-3 h-3 text-[#34A853]" />
              Partner
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                className="text-[15px] font-medium text-[#424753] hover:text-[#4285F4] transition-colors py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4285F4] transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
            
            {/* Free Audit Button in Nav */}
            <button
              id="nav-audit-button"
              onClick={onOpenAudit}
              className="text-xs font-semibold text-[#4285F4] bg-[#e8f0fe] hover:bg-[#d2e3fc] px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#4285F4] animate-ping"></span>
              Auditoría Gratis
            </button>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <button
              id="nav-cta-button"
              onClick={onOpenCheckout}
              className="bg-[#4285F4] hover:bg-[#1a73e8] text-white text-[14px] font-bold px-5 sm:px-6 py-2.5 rounded-lg transition-all shadow-[0px_4px_14px_rgba(66,133,244,0.35)] hover:shadow-[0px_6px_20px_rgba(66,133,244,0.45)] active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Crece Ahora</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 md:hidden rounded-lg hover:bg-gray-100 focus:outline-none"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-3 shadow-xl">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-base font-medium text-gray-800 hover:bg-blue-50 hover:text-[#4285F4] rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAudit();
                }}
                className="w-full text-center py-2.5 px-4 text-sm font-semibold text-[#4285F4] bg-[#e8f0fe] rounded-lg"
              >
                🔍 Escanear mi sitio web gratis
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCheckout();
                }}
                className="w-full text-center py-3 px-4 text-sm font-bold text-white bg-[#4285F4] rounded-lg shadow-md"
              >
                ¡Reclamar Oferta $3,499 MXN!
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
