/** French copy. Mirrors the Spanish source (es.ts). */
import type { LandingText } from './es'

export const fr: LandingText = {
  meta: {
    title: 'TechNoova | Logiciels sur mesure pour les entreprises de Cali et du Valle del Cauca',
    description:
      'Nous construisons le logiciel avec lequel votre entreprise pilote production, stock, ventes et clients, à Cali, Yumbo et dans tout le Valle del Cauca. Diagnostic gratuit et démo fonctionnelle, sans engagement.',
  },
  ui: {
    skip: 'Aller au contenu',
    home: 'accueil',
    primaryNav: 'Principale',
    footerNav: 'Pied de page',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    language: 'Langue',
    includes: 'Inclut',
    seeDemo: 'Voir la démo',
    demoOf: 'du service',
    step: 'Étape',
  },
  nav: { services: 'Services', demos: 'Démos', process: 'Méthode', contact: 'Contact' },
  hero: {
    eyebrow: 'La technologie pour aller plus loin.',
    title: 'Logiciels sur mesure pour les entreprises du Valle del Cauca.',
    titleBefore: 'Logiciels sur mesure pour les ',
    titleWord: 'entreprises',
    titleAfter: ' du Valle del Cauca.',
    titleWords: ['garages', 'usines', 'transporteurs', 'quincailleries', 'cliniques'],
    lead: 'Nous concevons et développons le logiciel avec lequel votre entreprise vend, s’organise et grandit. Sans complications : vous vous occupez de votre activité, nous veillons à ce que la technologie fonctionne.',
    primary: 'Essayer les démos',
    secondary: 'Parlons-en',
    facts: [
      { label: 'Livraison', value: 'Par étapes, dès la 2e semaine' },
      { label: 'Infrastructure', value: 'Dans le cloud, maintenue par nous' },
      { label: 'Support', value: 'Direct, avec l’équipe qui l’a construit' },
    ],
  },
  marquee: [
    'Logiciel sur mesure',
    'Sites web',
    'Automatisation',
    'Intelligence artificielle',
    'ERP',
    'CRM',
    'Point de vente',
    'Transformation numérique',
  ],
  servicesIntro: {
    eyebrow: '01 — Services',
    title: 'L’innovation qui fait avancer les entreprises.',
    lead: 'Six domaines, une seule équipe. Chaque brique se connecte aux autres pour que votre entreprise fonctionne comme un seul système.',
  },
  services: {
    software: {
      title: 'Développement de logiciels d’entreprise',
      summary:
        'Des applications sur mesure pour les processus qu’aucun outil générique ne gère bien : opérations, logistique, production ou service client.',
      includes: ['Applications web et mobiles', 'Intégrations et API', 'Tableaux de bord'],
    },
    web: {
      title: 'Conception et développement de sites web',
      summary:
        'Des sites rapides, clairs et pensés pour transformer les visites en clients. Boutiques en ligne comprises, avec paiements et commandes reliés à votre stock.',
      includes: ['Landing pages', 'Boutiques en ligne', 'SEO technique et performance'],
    },
    automation: {
      title: 'Automatisation des processus',
      summary:
        'Les tâches répétitives se font toutes seules : commandes fournisseurs, alertes, rapprochements ou rapports. Moins d’erreurs, plus de temps pour l’essentiel.',
      includes: ['Flux entre systèmes', 'Alertes et notifications', 'Rapports automatiques'],
    },
    ai: {
      title: 'Intelligence artificielle appliquée à l’entreprise',
      summary:
        'Des assistants qui répondent sur WhatsApp ou sur le web, avec les vraies données de votre entreprise, et vous aident à décider sur des faits, pas à l’intuition.',
      includes: ['Assistants et chatbots', 'Questions sur vos données', 'Classement de documents'],
    },
    erp: {
      title: 'Systèmes ERP, CRM et POS',
      summary:
        'Stock, ventes, facturation, clients et comptabilité au même endroit. Adaptés à votre façon de travailler, et non l’inverse.',
      includes: ['Caisse et factures', 'CRM avec tunnel de vente', 'Comptabilité et stock'],
    },
    digital: {
      title: 'Transformation numérique',
      summary:
        'Nous vous accompagnons du papier et des tableurs vers des processus numériques, pas à pas, en formant votre équipe en chemin.',
      includes: ['Diagnostic des processus', 'Migration des données', 'Formation de l’équipe'],
    },
  },
  demosIntro: {
    eyebrow: '02 — Démos',
    title: 'Votre croissance, notre technologie.',
    lead: 'Pas de captures d’écran : un vrai système qui tourne dans votre navigateur. Vendez en caisse ou en boutique en ligne et voyez se mettre à jour le stock, le CRM, la comptabilité et le tableau de bord.',
    note: 'Les données sont fictives et restent uniquement dans ce navigateur.',
  },
  processIntro: {
    eyebrow: '03 — Méthode',
    title: 'De grandes solutions pour les entreprises qui veulent grandir.',
  },
  process: [
    {
      title: 'Diagnostic',
      text: 'Nous écoutons comment travaille votre équipe, repérons où se perdent temps et argent, et vous proposons un plan à prix fixe.',
    },
    {
      title: 'Conception',
      text: 'Un prototype navigable avant d’écrire la moindre ligne de code. Vous le testez, vous l’ajustez, et ensuite seulement nous construisons.',
    },
    {
      title: 'Développement par étapes',
      text: 'Des livraisons utilisables toutes les deux semaines. Vous voyez l’avancement réel et décidez des priorités avec nous.',
    },
    {
      title: 'Accompagnement',
      text: 'Hébergement, sauvegardes, mises à jour et support direct. Votre système continue de s’améliorer avec vous.',
    },
  ],
  guarantees: [
    { title: 'Toujours en ligne', text: 'Infrastructure dans le cloud avec sauvegardes quotidiennes.' },
    { title: 'Vos données vous appartiennent', text: 'Exportables à tout moment, sans engagement.' },
    { title: 'Fonctionne sur tous les appareils', text: 'Ordinateur, tablette ou mobile, sans rien installer.' },
  ],
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Ce que l’on nous demande le plus.',
    items: [
      {
        q: 'Combien coûte un site web ?',
        a: 'À partir de 59 900 COP par mois. Cela comprend le site, votre WhatsApp Business et votre fiche Google. Le premier mois se paie au démarrage.',
      },
      {
        q: 'Puis-je voir le résultat avant de payer ?',
        a: 'Oui. Nous préparons gratuitement un échantillon de votre site, sans engagement. Demandez-le via le formulaire de contact.',
      },
      {
        q: 'Dans quelles villes travaillez-vous ?',
        a: 'Nous sommes basés à Yumbo et travaillons avec des entreprises de Cali, Yumbo, Palmira, Jamundí et de tout le Valle del Cauca. Tout se fait en ligne.',
      },
      {
        q: 'Quels types d’entreprises accompagnez-vous ?',
        a: 'Restaurants, opticiens, ateliers, cabinets, boutiques et toute entreprise qui veut vendre davantage sur internet.',
      },
      {
        q: 'Faites-vous aussi du logiciel sur mesure ?',
        a: 'Oui : systèmes de vente (POS), inventaire, CRM, automatisations et intelligence artificielle pour votre entreprise.',
      },
    ],
  },
  contact: {
    eyebrow: '04 — Contact',
    title: 'Demandez votre échantillon gratuit.',
    lead: 'Parlez-nous de votre entreprise et nous préparons un échantillon gratuit, sans engagement. Nous répondons sur WhatsApp.',
    response: 'Nous répondons aux heures de bureau, généralement en moins d’une heure.',
    direct: 'Écrire directement',
    whatsappDefault: 'Bonjour, j’ai vu votre site et j’aimerais des informations sur une solution pour mon entreprise.',
    form: {
      name: 'Votre nom',
      business: 'Nom de votre entreprise',
      phone: 'Votre WhatsApp',
      email: 'E-mail (facultatif)',
      city: 'Ville (facultatif)',
      sector: 'Secteur (facultatif)',
      message: 'Dites-nous-en un peu plus (facultatif)',
      messagePlaceholder: 'Ex. : notre stock est sur Excel et nous voulons vendre en ligne.',
      accept: 'J’accepte que mes données soient conservées pour répondre à ma demande. Ce que nous en faisons est expliqué dans notre',
      privacy: 'politique de confidentialité',
      submit: 'Demander mon échantillon gratuit',
      sending: 'Envoi en cours…',
      thanks: 'Nous avons bien reçu votre demande. Nous vous écrivons sur WhatsApp pendant les heures de bureau.',
      error: 'Nous n’avons pas pu envoyer votre demande. Réessayez ou écrivez-nous sur WhatsApp.',
      whatsappLink: 'Écrire sur WhatsApp',
    },
  },
  footer: {
    slogan: 'Nous transformons les entreprises en opportunités.',
    rights: 'Tous droits réservés.',
    location: 'TechNoova · Yumbo, Valle del Cauca, Colombie',
  },
  notFound: {
    title: 'Page introuvable',
    label: 'Erreur 404',
    heading: 'Ce n’est pas par ici.',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
}
