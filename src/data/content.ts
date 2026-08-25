import { CaseStudy, ServiceItem, FaqItem } from '../types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dental-care',
    title: 'Clínica Dental Implantes y Ortodoncia',
    category: 'Salud y Medicina',
    industry: 'Odontología Especializada',
    client: 'DentCare Especialidades',
    description: 'Transformación de su sitio web saturado en una landing page de alta velocidad con agendamiento inmediato por WhatsApp y llamada con 1 clic.',
    beforeStats: {
      conversionRate: '1.4%',
      cpa: '$420 MXN',
      monthlyLeads: 24,
      bounceRate: '68%',
    },
    afterStats: {
      conversionRate: '8.6%',
      cpa: '$110 MXN',
      monthlyLeads: 148,
      bounceRate: '22%',
    },
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    keyFeatures: [
      'Carga ultrarrápida en 0.8s en 4G',
      'Botón flotante de WhatsApp con mensaje personalizado',
      'Testimonios con fotos reales y casos clínicos',
      'Integración con Google Ads Enhanced Conversions',
    ],
    testimonial: {
      quote: 'Pasamos de gastar casi $10,000 MXN en Google Ads con pocos pacientes a tener la agenda llena todos los martes y jueves.',
      author: 'Dr. Roberto Mendoza',
      role: 'Director Médico DentCare',
    },
  },
  {
    id: 'legal-firm',
    title: 'Despacho Jurídico Corporativo & Laboral',
    category: 'Servicios Profesionales',
    industry: 'Derecho Laboral y Mercantil',
    client: 'Vargas & Asociados Abogados',
    description: 'Estructuración de propuesta de valor clara, eliminando textos legales pesados por un embudo de consulta gratuita express.',
    beforeStats: {
      conversionRate: '0.9%',
      cpa: '$680 MXN',
      monthlyLeads: 12,
      bounceRate: '74%',
    },
    afterStats: {
      conversionRate: '7.2%',
      cpa: '$145 MXN',
      monthlyLeads: 96,
      bounceRate: '26%',
    },
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=900&q=80',
    keyFeatures: [
      'Formulario de calificación en 3 pasos',
      'Garantía de confidencialidad visible',
      'Prueba social y acreditaciones oficiales',
      'A/B Testing en titulares de urgencia',
    ],
    testimonial: {
      quote: 'El costo por cliente potencial se redujo un 78%. Ahora recibimos prospectos de empresas medianas listos para contratar.',
      author: 'Lic. Claudia Vargas',
      role: 'Socia Fundadora',
    },
  },
  {
    id: 'real-estate',
    title: 'Desarrollos Residenciales de Lujo',
    category: 'Bienes Raíces',
    industry: 'Inmobiliaria Premium',
    client: 'Altavista Residencial',
    description: 'Landing page visual interactiva enfocada en descarga de brochure y solicitud de visita a casa muestra para campañas de búsqueda y display.',
    beforeStats: {
      conversionRate: '1.8%',
      cpa: '$850 MXN',
      monthlyLeads: 31,
      bounceRate: '61%',
    },
    afterStats: {
      conversionRate: '9.4%',
      cpa: '$180 MXN',
      monthlyLeads: 162,
      bounceRate: '19%',
    },
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    keyFeatures: [
      'Galería virtual optimizada para smartphone',
      'Calculadora interactiva de enganche y mensualidades',
      'Filtro anti-leads falsos con validación telefónica',
      'Pixel GA4 sincronizado con CRM',
    ],
    testimonial: {
      quote: 'La landing page se pagó sola en las primeras 48 horas con la venta del primer departamento. ikeero superó todas nuestras expectativas.',
      author: 'Ing. Mauricio Garza',
      role: 'Gerente Comercial',
    },
  },
  {
    id: 'b2b-logistics',
    title: 'Transporte y Logística Industrial',
    category: 'B2B & Servicios',
    industry: 'Fletes y Distribución Nacional',
    client: 'LogisFlet Express',
    description: 'Optimizada para capturar cotizaciones inmediatas de empresas manufactureras que buscan transporte de carga pesada.',
    beforeStats: {
      conversionRate: '1.1%',
      cpa: '$510 MXN',
      monthlyLeads: 18,
      bounceRate: '70%',
    },
    afterStats: {
      conversionRate: '6.9%',
      cpa: '$125 MXN',
      monthlyLeads: 110,
      bounceRate: '24%',
    },
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
    keyFeatures: [
      'Cotizador rápido por tipo de unidad (Tortón, Caja Seca, Tráiler)',
      'Certificados ISO y permisos SCT destacados',
      'Integración con WhatsApp Business Multi-agente',
    ],
    testimonial: {
      quote: 'La claridad del mensaje y la velocidad de carga multiplicaron nuestras cotizaciones semanales por 5.',
      author: 'Rodrigo Santillán',
      role: 'Director de Operaciones',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'landing-google-ads',
    title: 'Landing Pages Diseñadas para Google Ads',
    description: 'Arquitectura psicológica orientada a la acción con estructura probada en más de 300 campañas para maximizar el Quality Score de Google.',
    iconName: 'Layout',
    color: 'google-blue',
    benefits: [
      'Estructura sin distracciones ni menús confusos',
      'Llamados a la acción estratégicos con alto contraste',
      'Redacción orientada a resolver el dolor del cliente',
      'Garantía de carga menor a 1.2 segundos',
    ],
    badge: 'Servicio Estrella',
  },
  {
    id: 'tracking-ga4',
    title: 'Tracking Avanzado & Medición GA4',
    description: 'Configuramos cada evento de conversión para que el algoritmo de Google Ads aprenda y atraiga a los usuarios con mayor intención de compra.',
    iconName: 'Activity',
    color: 'google-green',
    benefits: [
      'Google Tag Manager y Google Analytics 4',
      'Medición de clics a WhatsApp y llamadas telefónicas',
      'Envío de formularios y eventos de scroll profundo',
      'Conversiones Mejoradas (Enhanced Conversions)',
    ],
    badge: 'Esencial',
  },
  {
    id: 'hosting-infra',
    title: 'Dominio, Hosting Ultra-Rápido & Correo',
    description: 'Infraestructura en la nube de nivel corporativo con certificado de seguridad SSL incluido y correos corporativos profesionales.',
    iconName: 'Server',
    color: 'google-yellow',
    benefits: [
      'Dominio .com o .mx incluido por 1 año',
      'Hosting Cloud con 99.9% uptime garantizado',
      'Certificado SSL (https://) incluido',
      'Cuentas de correo profesional (@tunegocio.com)',
    ],
  },
  {
    id: 'copy-neuro',
    title: 'Neuromarketing & Copywriting Persuasivo',
    description: 'Escribimos textos que conectan con la emoción y necesidad inmediata del usuario cuando busca tu servicio en Google.',
    iconName: 'Sparkles',
    color: 'google-red',
    benefits: [
      'Titulares ganchos de alta retención',
      'Beneficios claros en lugar de jerga técnica',
      'Manejo de objeciones y elementos de confianza',
      'Adaptado a la jerga y modismos de México/Latam',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: '¿Por qué necesito una Landing Page en lugar de mi sitio web normal para Google Ads?',
    answer: 'Los sitios web tradicionales tienen demasiados menús, enlaces a redes sociales, historia de la empresa y páginas secundarias que distraen al usuario. En Google Ads, pagas por cada clic; una Landing Page enfoca 100% de la atención del visitante en un solo objetivo: contactarte o comprar. Esto triplica tu tasa de conversión.',
  },
  {
    id: 'faq-2',
    category: 'general',
    question: '¿En cuánto tiempo entregan mi Landing Page terminada?',
    answer: 'Entregamos tu landing page completamente funcional, probada y lista para recibir tráfico en un plazo de 48 a 72 horas hábiles tras recibir la información básica de tu negocio.',
  },
  {
    id: 'faq-3',
    category: 'pagos',
    question: '¿Qué incluye exactamente el precio de $3,499 MXN/año?',
    answer: 'Incluye: Diseño profesional a medida optimizado para Google Ads, Dominio .com/.com.mx por 1 año, Hosting de alta velocidad por 1 año, Certificado de Seguridad SSL, Cuentas de Correo Corporativo, Integración con WhatsApp y Formulario, Configuración de Google Tag Manager + GA4 para medir conversiones, y soporte técnico todo el año.',
  },
  {
    id: 'faq-4',
    category: 'ads',
    question: '¿Ustedes también pueden gestionar mis campañas en Google Ads?',
    answer: 'Sí. Además de la creación de la Landing Page, como Google Partner ofrecemos el servicio opcional de configuración, optimización y gestión mensual de campañas en Google Search, Display, Performance Max y YouTube.',
  },
  {
    id: 'faq-5',
    category: 'tecnico',
    question: '¿Qué pasa si ya tengo un dominio o hosting propio?',
    answer: 'Podemos conectar la nueva landing page a tu dominio actual (incluso en un subdominio como promo.tudominio.com o directo en tu dominio principal) sin ningún problema técnico.',
  },
  {
    id: 'faq-6',
    category: 'general',
    question: '¿Tengo alguna garantía sobre los resultados?',
    answer: 'Sí, ofrecemos garantía de satisfacción total: realizamos todas las revisiones necesarias hasta que la página quede 100% a tu gusto antes de publicarla, y garantizamos un puntaje de velocidad superior a 90/100 en Google PageSpeed Insights.',
  },
  {
    id: 'faq-7',
    category: 'pagos',
    question: '¿Cuáles son los métodos de pago disponibles?',
    answer: 'Aceptamos Tarjeta de Débito y Crédito (hasta 3 meses sin intereses), Transferencia electrónica SPEI (con confirmación inmediata), Pago en efectivo OXXO, y PayPal.',
  },
];

export const COMPARISON_DATA = [
  {
    feature: 'Velocidad de carga en móviles',
    traditional: '3.5 - 6.0 segundos (Lenta)',
    ikeero: '< 1.2 segundos (Ultra rápida)',
    advantage: true,
  },
  {
    feature: 'Tasa de conversión típica en Google Ads',
    traditional: '0.8% - 1.5%',
    ikeero: '5.5% - 11.2%',
    advantage: true,
  },
  {
    feature: 'Estructura psicológica y neuromarketing',
    traditional: 'Genérica e informativa',
    ikeero: '100% orientada a la acción / venta',
    advantage: true,
  },
  {
    feature: 'Tracking de conversiones (WhatsApp/Llamadas)',
    traditional: 'No configurado o básico',
    ikeero: 'GA4 + GTM + Enhanced Conversions',
    advantage: true,
  },
  {
    feature: 'Dominio, Hosting SSL y Correos',
    traditional: 'Cobros separados y caros',
    ikeero: 'Todo incluido por $3,499 MXN/año',
    advantage: true,
  },
  {
    feature: 'Tiempo de entrega',
    traditional: '3 a 6 semanas',
    ikeero: '48 a 72 horas hábiles',
    advantage: true,
  },
];
