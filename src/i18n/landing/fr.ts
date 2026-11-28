/** French copy. Mirrors the Spanish source (es.ts). */
import type { LandingText } from './es'

export const fr: LandingText = {
  meta: {
    title: 'TechNoova — La technologie pour aller plus loin.',
    description:
      'Développement de logiciels d’entreprise, sites web, automatisation, intelligence artificielle et systèmes ERP, CRM et POS pour les entreprises qui veulent grandir.',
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
    eyebrow: 'Logiciel · Web · Automatisation · IA',
    title: 'La technologie pour aller plus loin.',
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
  contact: {
    eyebrow: '04 — Contact',
    title: 'Faisons grandir votre entreprise.',
    lead: 'Dites-nous ce dont vous avez besoin et nous vous répondons sur WhatsApp avec une proposition sans engagement.',
    response: 'Nous répondons aux heures de bureau, généralement en moins d’une heure.',
    direct: 'Écrire directement',
    whatsappDefault: 'Bonjour, j’ai vu votre site et j’aimerais des informations sur une solution pour mon entreprise.',
    greeting: 'Bonjour, je suis {name}.',
    greetingCompany: 'Bonjour, je suis {name}, de {company}.',
    interest: 'Je suis intéressé(e) par : {service}.',
    form: {
      name: 'Votre nom',
      company: 'Entreprise',
      service: 'Ce qui vous intéresse',
      message: 'Dites-nous-en un peu plus',
      messagePlaceholder: 'Ex. : notre stock est sur Excel et nous voulons vendre en ligne.',
      submit: 'Envoyer par WhatsApp',
      anyService: 'Je ne sais pas encore',
    },
  },
  footer: {
    slogan: 'Nous transformons les entreprises en opportunités.',
    rights: 'Tous droits réservés.',
  },
  notFound: {
    title: 'Page introuvable',
    label: 'Erreur 404',
    heading: 'Ce n’est pas par ici.',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
}
