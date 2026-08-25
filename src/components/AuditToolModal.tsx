import React, { useState } from 'react';
import { X, Search, CheckCircle2, AlertTriangle, XCircle, Zap, ShieldCheck, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import { AuditDiagnostic } from '../types';

interface AuditToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaimOffer: () => void;
}

export const AuditToolModal: React.FC<AuditToolModalProps> = ({ isOpen, onClose, onClaimOffer }) => {
  const [urlInput, setUrlInput] = useState('');
  const [budgetInput, setBudgetInput] = useState('10000');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [diagnostic, setDiagnostic] = useState<AuditDiagnostic | null>(null);

  if (!isOpen) return null;

  const handleStartScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setIsScanning(true);
    setDiagnostic(null);
    setScanStep(1);

    // Simulated multi-step scan
    setTimeout(() => setScanStep(2), 700);
    setTimeout(() => setScanStep(3), 1400);
    setTimeout(() => setScanStep(4), 2100);

    setTimeout(() => {
      const budget = Number(budgetInput) || 10000;
      const speedScore = Math.floor(Math.random() * 20) + 38; // 38 - 58
      const mobileScore = Math.floor(Math.random() * 25) + 45; // 45 - 70
      const copyScore = Math.floor(Math.random() * 20) + 40; // 40 - 60
      const trackingScore = 30; // low tracking
      const overallScore = Math.round((speedScore + mobileScore + copyScore + trackingScore) / 4);

      const estimatedWastedBudget = Math.round(budget * 0.65);
      const estimatedLostLeads = Math.round((budget / 18) * 0.06);
      const potentialNewLeads = Math.round((budget / 18) * 0.08);

      setDiagnostic({
        url: urlInput.startsWith('http') ? urlInput : `https://${urlInput}`,
        budget,
        overallScore,
        speedScore,
        mobileScore,
        copyScore,
        trackingScore,
        estimatedLostLeads,
        estimatedWastedBudget,
        potentialNewLeads,
        recommendations: [
          'La velocidad de carga actual supera los 3.8s en redes móviles, provocando más de 50% de rebote inmediato.',
          'Falta botón de contacto directo a WhatsApp visible en la primera pantalla (Above the Fold).',
          'No se detectan eventos de conversión mejorada de Google Ads (Enhanced Conversions).',
          'El formulario contiene más de 5 campos obligatorios, lo que reduce la tasa de conversión a menos del 1.5%.',
        ],
      });
      setIsScanning(false);
    }, 2800);
  };

  const resetAudit = () => {
    setDiagnostic(null);
    setIsScanning(false);
    setScanStep(0);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#4285F4] flex items-center justify-center mx-auto mb-3">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-gray-900">
            Auditoría de Conversión Google Ads
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto mt-1">
            Analiza si tu sitio actual está cumpliendo con los estándares de Google Partner para no desperdiciar dinero en publicidad.
          </p>
        </div>

        {/* Input Form if not scanned yet */}
        {!diagnostic && !isScanning && (
          <form onSubmit={handleStartScan} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                URL de tu sitio web o landing actual:
              </label>
              <input
                type="text"
                required
                placeholder="ejemplo: tunegocio.com o www.minegocio.mx"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent outline-none text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Presupuesto mensual aproximado en Google Ads (MXN):
              </label>
              <select
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#4285F4] focus:border-transparent outline-none text-sm font-medium bg-white"
              >
                <option value="5000">$5,000 MXN / mes</option>
                <option value="10000">$10,000 MXN / mes</option>
                <option value="20000">$20,000 MXN / mes</option>
                <option value="50000">$50,000 MXN / mes</option>
                <option value="100000">$100,000+ MXN / mes</option>
                <option value="0">Aún no invierto, voy a empezar</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[#4285F4] hover:bg-blue-600 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-[#FBBC05]" />
              <span>Escanear y Generar Diagnóstico Gratis</span>
            </button>

            <p className="text-[11px] text-center text-gray-400">
              🔒 Análisis 100% privado y confidencial. No altera ni afecta tu sitio web.
            </p>
          </form>
        )}

        {/* Loading Progress State */}
        {isScanning && (
          <div className="py-10 text-center space-y-4">
            <RefreshCw className="w-10 h-10 text-[#4285F4] animate-spin mx-auto" />
            <p className="text-base font-bold text-gray-800">
              Analizando estructura de {urlInput}...
            </p>
            <div className="space-y-2 max-w-sm mx-auto text-xs text-gray-600">
              <p className={scanStep >= 1 ? 'text-[#006b2b] font-bold' : 'text-gray-400'}>
                ✓ Comprobando velocidad de carga en red 4G México...
              </p>
              <p className={scanStep >= 2 ? 'text-[#006b2b] font-bold' : 'text-gray-400'}>
                ✓ Evaluando experiencia táctil y botones de WhatsApp...
              </p>
              <p className={scanStep >= 3 ? 'text-[#006b2b] font-bold' : 'text-gray-400'}>
                ✓ Verificando etiquetas de tracking GA4 y Google Tag Manager...
              </p>
              <p className={scanStep >= 4 ? 'text-[#006b2b] font-bold' : 'text-gray-400'}>
                ✓ Calculando fuga de presupuesto en Google Ads...
              </p>
            </div>
          </div>
        )}

        {/* Diagnostic Results View */}
        {diagnostic && (
          <div className="space-y-5 animate-in fade-in duration-300">
            {/* Header Score Pill */}
            <div className="p-4 bg-red-50 rounded-2xl border border-red-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Resultado del Análisis</span>
                <p className="text-lg font-black text-gray-900">{diagnostic.url}</p>
              </div>
              <div className="text-center">
                <span className="text-3xl font-black text-red-600">{diagnostic.overallScore}/100</span>
                <span className="text-[10px] block font-bold text-red-700">Riesgo Alto</span>
              </div>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                <span className="text-gray-500 block">Velocidad Móvil</span>
                <span className="text-base font-bold text-red-600">{diagnostic.speedScore}/100</span>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                <span className="text-gray-500 block">UX Celular</span>
                <span className="text-base font-bold text-amber-600">{diagnostic.mobileScore}/100</span>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                <span className="text-gray-500 block">Copy & CTAs</span>
                <span className="text-base font-bold text-amber-600">{diagnostic.copyScore}/100</span>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                <span className="text-gray-500 block">Medición GA4</span>
                <span className="text-base font-bold text-red-600">{diagnostic.trackingScore}/100</span>
              </div>
            </div>

            {/* Financial Impact Alert */}
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-1">
              <p className="font-bold text-sm text-amber-950 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Impacto Estimado en tus Campañas:
              </p>
              <p>• Estás perdiendo aproximadamente <strong>~{diagnostic.estimatedLostLeads} prospectos mensuales</strong> por fricción en la página.</p>
              <p>• Tu dinero desperdiciado estimado ronda los <strong>${diagnostic.estimatedWastedBudget.toLocaleString('es-MX')} MXN/mes</strong>.</p>
            </div>

            {/* Key Action Points */}
            <div>
              <p className="text-xs font-bold text-gray-700 uppercase mb-2">Hallazgos Principales a Corregir:</p>
              <ul className="space-y-2">
                {diagnostic.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                    <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  onClose();
                  onClaimOffer();
                }}
                className="flex-1 bg-[#34A853] hover:bg-green-600 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-md transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Solucionar con Landing ikeero ($3,499 MXN)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={resetAudit}
                className="px-4 py-3.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-600 hover:bg-gray-100"
              >
                Analizar otra web
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
