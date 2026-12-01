// Privacy policy text (Spanish only: it is the legal reference, and the URL Meta asks for when connecting Facebook,
// Instagram and WhatsApp). Strings only; the page in src/pages/privacidad.astro lays them out.

export const PRIVACY_EMAIL = 'contacto@technoova.es'
export const DATA_DELETION_ANCHOR = 'borrar-datos'

export const privacyText = {
  title: 'Política de privacidad',
  label: 'Legal',
  updated: 'Última actualización: 30 de noviembre de 2026',
  intro:
    'En TechNoova (Cali, Valle del Cauca, Colombia) tratamos los datos personales según la Ley 1581 de 2012 y sus decretos. Aquí explicamos qué datos usamos, para qué y cómo puede consultarlos, corregirlos o pedir que los borremos.',
  sections: [
    {
      id: 'que-datos',
      heading: 'Qué datos tratamos',
      paragraphs: [
        'Datos públicos de negocios tomados de su ficha de Google Maps: nombre, dirección, teléfono, horario, calificación y sitio web.',
        'Los mensajes que usted nos envía por WhatsApp, Facebook Messenger, Instagram o correo electrónico, junto con su nombre de perfil y número o usuario.',
        'Si visita una página de muestra (demo) que le enviamos, registramos que se abrió, cuánto tiempo y desde qué tipo de dispositivo. No guardamos su dirección IP: la convertimos en un código que no permite identificarla.',
        'El formulario de muestra gratis de la web guarda su nombre, el de su negocio, su WhatsApp, correo, ciudad, sector y mensaje para responder su solicitud, en nuestro propio servidor.',
      ],
    },
    {
      id: 'para-que',
      heading: 'Para qué los usamos',
      paragraphs: [
        'Para contactar a su negocio con una propuesta, responder sus mensajes y darle soporte si es cliente.',
        'Para preparar páginas de muestra para su negocio, que se retiran automáticamente en pocas horas.',
        'No vendemos ni cedemos sus datos a terceros, ni los usamos para publicidad.',
      ],
    },
    {
      id: 'servicios',
      heading: 'Servicios que usamos',
      paragraphs: [
        'Los mensajes pasan por las plataformas de Meta (WhatsApp, Facebook e Instagram) y se gestionan en nuestro propio servidor. El correo usa Zoho Mail. Las páginas se publican a través de Cloudflare y Vercel. Cada uno trata los datos según su propia política.',
      ],
    },
    {
      id: 'conservacion',
      heading: 'Cuánto tiempo los guardamos',
      paragraphs: [
        'Mientras haya una conversación o relación comercial activa. Si nos pide no ser contactado, dejamos de escribirle de inmediato y guardamos solo lo necesario para no volver a hacerlo.',
      ],
    },
    {
      id: DATA_DELETION_ANCHOR,
      heading: 'Cómo consultar, corregir o borrar sus datos',
      paragraphs: [
        `Escríbanos a ${PRIVACY_EMAIL}, o por el mismo chat de WhatsApp, Facebook o Instagram, con el asunto «Borrar mis datos» (o «Consultar» o «Corregir»). Indique su nombre o el de su negocio y el número o usuario con el que nos escribió.`,
        'Respondemos en un máximo de 10 días hábiles para consultas y 15 días hábiles para correcciones o borrado, como pide la ley. Al borrarlos eliminamos sus mensajes y datos de contacto de nuestros sistemas.',
      ],
    },
    {
      id: 'contacto',
      heading: 'Contacto',
      paragraphs: [`Responsable: TechNoova · Cali, Valle del Cauca, Colombia · ${PRIVACY_EMAIL} · www.technoova.es`],
    },
  ],
  back: 'Volver al inicio',
} as const
