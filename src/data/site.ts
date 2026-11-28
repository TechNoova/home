import { CONTACT_CONFIG } from '@/constants'

/**
 * All visible copy and data for the landing page.
 * Components only render what is here; no text is written inside a component.
 */

export type DemoId = 'panel' | 'pos' | 'shop' | 'crm' | 'accounting' | 'automation' | 'assistant'

export const BRAND = {
  name: 'TechNoova',
  tagline: 'Tecnología para llegar más lejos.',
  description:
    'Desarrollo de software empresarial, páginas web, automatización, inteligencia artificial y sistemas ERP, CRM y POS para empresas que quieren crecer.',
} as const


export function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_DEFAULT = whatsappUrl(
  'Hola, he visto su página y me gustaría información sobre una solución para mi negocio.',
)

export const NAV = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#demos', label: 'Demos' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#contacto', label: 'Contacto' },
] as const

export const HERO = {
  eyebrow: 'Software · Web · Automatización · IA',
  title: BRAND.tagline,
  lead: 'Diseñamos y construimos el software con el que tu empresa vende, organiza y crece. Sin complicaciones: tú te ocupas del negocio y nosotros de que la tecnología funcione.',
  primary: { href: '#demos', label: 'Probar las demos' },
  secondary: { href: '#contacto', label: 'Hablemos' },
  facts: [
    { label: 'Entrega', value: 'Por fases, desde la semana 2' },
    { label: 'Infraestructura', value: 'En la nube, mantenida por nosotros' },
    { label: 'Soporte', value: 'Directo, con el equipo que lo construyó' },
  ],
} as const

export interface Service {
  id: string
  title: string
  summary: string
  includes: readonly string[]
  demo: DemoId
}

export const SERVICES_INTRO = {
  eyebrow: '01 — Servicios',
  title: 'Innovación que impulsa empresas.',
  lead: 'Seis frentes, un mismo equipo. Cada pieza se conecta con las demás para que tu negocio funcione como un solo sistema.',
} as const

export const SERVICES: readonly Service[] = [
  {
    id: 'software',
    title: 'Desarrollo de software empresarial',
    summary:
      'Aplicaciones a medida para los procesos que ninguna herramienta genérica resuelve bien: operaciones, logística, producción o atención al cliente.',
    includes: ['Aplicaciones web y móviles', 'Integraciones y APIs', 'Paneles de control'],
    demo: 'panel',
  },
  {
    id: 'web',
    title: 'Diseño y desarrollo de páginas web',
    summary:
      'Sitios rápidos, claros y pensados para convertir visitas en clientes. Tiendas online incluidas, con pagos y pedidos conectados a tu inventario.',
    includes: ['Landing pages', 'Tiendas online', 'SEO técnico y rendimiento'],
    demo: 'shop',
  },
  {
    id: 'automation',
    title: 'Automatización de procesos',
    summary:
      'Las tareas repetitivas se hacen solas: pedidos a proveedores, avisos, conciliaciones o informes. Menos errores y más horas para lo importante.',
    includes: ['Flujos entre sistemas', 'Alertas y avisos', 'Informes automáticos'],
    demo: 'automation',
  },
  {
    id: 'ai',
    title: 'Inteligencia artificial aplicada a negocios',
    summary:
      'Asistentes que atienden por WhatsApp o web, responden con los datos reales de tu empresa y te ayudan a decidir con información, no con intuición.',
    includes: ['Asistentes y chatbots', 'Consultas sobre tus datos', 'Clasificación de documentos'],
    demo: 'assistant',
  },
  {
    id: 'erp',
    title: 'Sistemas ERP, CRM y POS',
    summary:
      'Inventario, ventas, facturación, clientes y contabilidad en un mismo lugar. A la medida de cómo trabajas, no al revés.',
    includes: ['Punto de venta y facturas', 'CRM con embudo de ventas', 'Contabilidad e inventario'],
    demo: 'pos',
  },
  {
    id: 'digital',
    title: 'Transformación digital',
    summary:
      'Te acompañamos a pasar del papel y las hojas de cálculo a procesos digitales, paso a paso y formando a tu equipo por el camino.',
    includes: ['Diagnóstico de procesos', 'Migración de datos', 'Formación del equipo'],
    demo: 'crm',
  },
]

export const DEMOS_INTRO = {
  eyebrow: '02 — Demos',
  title: 'Tu crecimiento, nuestra tecnología.',
  lead: 'No son capturas: es un sistema real funcionando en tu navegador. Vende en el punto de venta o en la tienda y mira cómo se actualizan el inventario, el CRM, la contabilidad y el panel.',
  note: 'Los datos son de prueba y se guardan solo en este navegador.',
} as const

export const PROCESS_INTRO = {
  eyebrow: '03 — Proceso',
  title: 'Grandes soluciones para empresas que quieren crecer.',
} as const

export const PROCESS = [
  {
    title: 'Diagnóstico',
    text: 'Escuchamos cómo trabaja tu equipo, detectamos dónde se pierde tiempo y dinero y te proponemos un plan con precio cerrado.',
  },
  {
    title: 'Diseño',
    text: 'Prototipo navegable antes de escribir código. Lo pruebas, lo corriges y solo entonces construimos.',
  },
  {
    title: 'Desarrollo por fases',
    text: 'Entregas cada dos semanas que ya puedes usar. Ves el avance real y decides las prioridades con nosotros.',
  },
  {
    title: 'Acompañamiento',
    text: 'Alojamiento, copias de seguridad, actualizaciones y soporte directo. Tu sistema sigue mejorando contigo.',
  },
] as const

export const GUARANTEES = [
  { title: 'Siempre en línea', text: 'Infraestructura en la nube con copias de seguridad diarias.' },
  { title: 'Tus datos son tuyos', text: 'Exportables en cualquier momento, sin ataduras.' },
  { title: 'Funciona en cualquier dispositivo', text: 'Ordenador, tablet o móvil, sin instalar nada.' },
] as const

export const CONTACT = {
  eyebrow: '04 — Contacto',
  title: 'Hacemos crecer tu negocio.',
  lead: 'Cuéntanos qué necesitas y te respondemos por WhatsApp con una propuesta sin compromiso.',
  response: 'Respondemos en horario laboral, normalmente en menos de una hora.',
  form: {
    name: 'Tu nombre',
    company: 'Empresa',
    service: 'Qué te interesa',
    message: 'Cuéntanos un poco más',
    messagePlaceholder: 'Ej.: tenemos el inventario en Excel y queremos vender online.',
    submit: 'Enviar por WhatsApp',
    anyService: 'Aún no lo sé',
  },
} as const

export const FOOTER = {
  slogan: 'Transformamos negocios en oportunidades.',
  rights: 'Todos los derechos reservados.',
} as const
