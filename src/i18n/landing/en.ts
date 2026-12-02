/** English copy. Mirrors the Spanish source (es.ts). */
import type { LandingText } from './es'

export const en: LandingText = {
  meta: {
    title: 'TechNoova | Custom software for companies in Cali and Valle del Cauca',
    description:
      'We build the software your company uses to run production, inventory, sales and customers, in Cali, Yumbo and all of Valle del Cauca. Free assessment and a working demo, no strings attached.',
  },
  ui: {
    skip: 'Skip to content',
    home: 'home',
    primaryNav: 'Main',
    footerNav: 'Footer',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    language: 'Language',
    includes: 'Includes',
    seeDemo: 'View demo',
    demoOf: 'of',
    step: 'Step',
  },
  nav: { services: 'Services', demos: 'Demos', process: 'Process', contact: 'Contact' },
  hero: {
    eyebrow: 'Technology to take you further.',
    title: 'Custom software for companies in Valle del Cauca.',
    titleBefore: 'Custom software for ',
    titleWord: 'companies',
    titleAfter: ' in Valle del Cauca.',
    titleWords: ['workshops', 'factories', 'carriers', 'hardware stores', 'clinics'],
    lead: 'We design and build the software your business uses to sell, stay organized and grow. No hassle: you run the business, and we make sure the technology just works.',
    primary: 'Try the demos',
    secondary: 'Let’s talk',
    facts: [
      { label: 'Delivery', value: 'In phases, from week 2' },
      { label: 'Infrastructure', value: 'In the cloud, maintained by us' },
      { label: 'Support', value: 'Direct, from the team that built it' },
    ],
  },
  marquee: [
    'Custom software',
    'Websites',
    'Automation',
    'Artificial intelligence',
    'ERP',
    'CRM',
    'Point of sale',
    'Digital transformation',
  ],
  servicesIntro: {
    eyebrow: '01 — Services',
    title: 'Innovation that drives business.',
    lead: 'Six fronts, one team. Every piece connects with the others, so your business runs as a single system.',
  },
  services: {
    software: {
      title: 'Business software development',
      summary:
        'Custom applications for the processes no off-the-shelf tool handles well: operations, logistics, production or customer service.',
      includes: ['Web and mobile apps', 'Integrations and APIs', 'Dashboards'],
    },
    web: {
      title: 'Website design and development',
      summary:
        'Fast, clear sites built to turn visitors into customers. Online stores included, with payments and orders connected to your inventory.',
      includes: ['Landing pages', 'Online stores', 'Technical SEO and performance'],
    },
    automation: {
      title: 'Process automation',
      summary:
        'Repetitive tasks take care of themselves: supplier orders, alerts, reconciliations or reports. Fewer mistakes and more hours for what matters.',
      includes: ['Workflows between systems', 'Alerts and notifications', 'Automatic reports'],
    },
    ai: {
      title: 'Artificial intelligence for business',
      summary:
        'Assistants that serve customers on WhatsApp or the web, answer with your company’s real data and help you decide with information, not gut feeling.',
      includes: ['Assistants and chatbots', 'Questions about your data', 'Document classification'],
    },
    erp: {
      title: 'ERP, CRM and POS systems',
      summary:
        'Inventory, sales, invoicing, customers and accounting in one place. Shaped around the way you work, not the other way round.',
      includes: ['Point of sale and invoicing', 'CRM with sales pipeline', 'Accounting and inventory'],
    },
    digital: {
      title: 'Digital transformation',
      summary:
        'We help you move from paper and spreadsheets to digital processes, step by step, training your team along the way.',
      includes: ['Process assessment', 'Data migration', 'Team training'],
    },
  },
  demosIntro: {
    eyebrow: '02 — Demos',
    title: 'Your growth, our technology.',
    lead: 'These aren’t screenshots: it’s a real system running in your browser. Sell at the point of sale or in the online store and watch inventory, CRM, accounting and the dashboard update.',
    note: 'The data is sample data and is stored only in this browser.',
  },
  processIntro: {
    eyebrow: '03 — Process',
    title: 'Great solutions for companies that want to grow.',
  },
  process: [
    {
      title: 'Assessment',
      text: 'We listen to how your team works, spot where time and money are being lost and propose a plan at a fixed price.',
    },
    {
      title: 'Design',
      text: 'A clickable prototype before any code is written. You try it, you adjust it, and only then do we build.',
    },
    {
      title: 'Phased development',
      text: 'Deliveries every two weeks that you can already use. You see real progress and set the priorities with us.',
    },
    {
      title: 'Ongoing support',
      text: 'Hosting, backups, updates and direct support. Your system keeps improving alongside you.',
    },
  ],
  guarantees: [
    { title: 'Always online', text: 'Cloud infrastructure with daily backups.' },
    { title: 'Your data is yours', text: 'Export it at any time, no strings attached.' },
    { title: 'Works on any device', text: 'Computer, tablet or phone, nothing to install.' },
  ],
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'What people ask us most.',
    items: [
      {
        q: 'How much does a website cost?',
        a: 'From COP 59,900 a month. It includes the website, your WhatsApp Business and your Google listing. The first month is paid when we start.',
      },
      {
        q: 'Can I see how it would look before paying?',
        a: 'Yes. We prepare a free sample of your website for you, no strings attached. Ask for it in the contact form.',
      },
      {
        q: 'Which cities do you work in?',
        a: 'We are based in Yumbo and work with businesses in Cali, Yumbo, Palmira, Jamundí and all of Valle del Cauca. Everything is done online.',
      },
      {
        q: 'What kinds of businesses do you work with?',
        a: 'Restaurants, opticians, workshops, clinics, shops and any business that wants to sell more online.',
      },
      {
        q: 'Do you also build custom software?',
        a: 'Yes: point-of-sale (POS) systems, inventory, CRM, automations and artificial intelligence for your company.',
      },
    ],
  },
  contact: {
    eyebrow: '04 — Contact',
    title: 'Get your free sample.',
    lead: 'Tell us about your business and we’ll prepare a free sample, no strings attached. We reply on WhatsApp.',
    response: 'We reply during business hours, usually in under an hour.',
    direct: 'Message us directly',
    whatsappDefault: 'Hi, I’ve seen your website and I’d like information about a solution for my business.',
    form: {
      name: 'Your name',
      business: 'Your business name',
      phone: 'Your WhatsApp',
      email: 'Email (optional)',
      city: 'City (optional)',
      sector: 'Sector (optional)',
      message: 'Tell us a little more (optional)',
      messagePlaceholder: 'E.g.: our inventory lives in Excel and we want to sell online.',
      accept: 'I agree that my details are stored to answer my request. What we do with them is in our',
      privacy: 'privacy policy',
      submit: 'Request my free sample',
      sending: 'Sending…',
      thanks: 'We got your request. We’ll message you on WhatsApp during business hours.',
      error: 'We couldn’t send your request. Please try again or message us on WhatsApp.',
      whatsappLink: 'Message us on WhatsApp',
    },
  },
  footer: {
    slogan: 'We turn businesses into opportunities.',
    rights: 'All rights reserved.',
    location: 'TechNoova · Yumbo, Valle del Cauca, Colombia',
  },
  notFound: {
    title: 'Page not found',
    label: 'Error 404',
    heading: 'This isn’t the way.',
    text: 'The page you’re looking for doesn’t exist or has been moved.',
    back: 'Back to home',
  },
}
