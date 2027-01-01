/**
 * Configuration centralisée de la landing page
 * PROJECT ACHIEVEMENT CONSULTING ACADEMY
 *
 * Modifie uniquement ce fichier pour :
 * - Ajouter le logo officiel (logoUrl)
 * - Renseigner le lien d'invitation du groupe WhatsApp (whatsapp.groupInviteUrl)
 * - Renseigner les liens de paiement Chariow pour chaque formule
 * - Compléter les informations légales avant la mise en ligne définitive
 */

export type FormulaKey =
  | 'formule1'
  | 'formule2'
  | 'formule3'
  | 'formule4'
  | 'saasDeveloperPremium';

export const siteConfig = {
  brand: {
    name: 'PROJECT ACHIEVEMENT CONSULTING ACADEMY',
    shortName: 'PAC Academy',
    signature: 'An initiative of Project Achievement Consulting.',
    /**
     * Emplacement prévu pour le logo officiel.
     * Exemple une fois fourni : '/assets/logo-paca.png' ou import local.
     * Tant que cette valeur est vide, un monogramme vectoriel sobre aux couleurs
     * bleu marine (#0B1F4B) et doré (#C6A45C) est affiché.
     */
    logoUrl: './assets/aistudio/FB_IMG_1798729571036_9593ba87.jpg',
  },

  /**
   * Visuels sélectionnés parmi les fichiers fournis.
   */
  media: {
    officialFlyer: './assets/aistudio/IMG-20270101-WA0038_e8ea321a.jpg',
    heroPhone3d: './assets/aistudio/e5e3e0a14abafb31ec9bb8201c170e73_3a894c81.jpg',
    officePortrait: './assets/aistudio/ChatGPT_Image_18_juin_2026__23_40_17_ec4ab54b.png',
    blueSuitLaptop: './assets/aistudio/88b990a0d1eaf7030013e2a0121726ad_c52d545b.jpg',
  },

  whatsapp: {
    /** Numéro WhatsApp officiel de contact de l'académie */
    contactNumberDisplay: '+237 686 939 143',
    contactUrl: 'https://wa.me/237686939143',
    /**
     * Lien d'invitation au groupe WhatsApp (à renseigner ultérieurement).
     * Attention : ce lien est distinct du lien de contact direct ci-dessus.
     * Tant qu'il est vide, les boutons redirigent vers le contact WhatsApp
     * officiel avec un message pré-rempli demandant l'accès au groupe.
     */
    groupInviteUrl: 'https://chat.whatsapp.com/CKPL0x1XFAW2LO3oTYlGZk?s=cl&p=a&iam=2',
  },

  /**
   * Emplacements réservés pour l'intégration future des liens de paiement Chariow.
   * Ne jamais inventer de liens : laisser vide ('') tant que les vrais liens ne
   * sont pas fournis. Les boutons redirigent automatiquement vers WhatsApp
   * pour finaliser la demande d'inscription.
   */
  chariowLinks: {
    formule1: 'https://htntzruh.mychariow.shop/prd_944ef6xo',
    formule2: 'https://htntzruh.mychariow.shop/prd_944ef6xo',
    formule3: 'https://htntzruh.mychariow.shop/prd_944ef6xo',
    formule4: 'https://htntzruh.mychariow.shop/prd_944ef6xo',
    saasDeveloperPremium: 'https://htntzruh.mychariow.shop/prd_944ef6xo',
  } satisfies Record<FormulaKey, string>,

  /**
   * Emplacements identifiés pour les informations légales et de confidentialité.
   * Aucune adresse physique ni coordonnée fictive n'est affichée.
   */
  legal: {
    organizationName: 'PROJECT ACHIEVEMENT CONSULTING ACADEMY',
    parentEntity: 'Project Achievement Consulting',
    addressPlaceholder: 'À compléter avant publication définitive',
    emailPlaceholder: 'À compléter avant publication définitive',
    publicationDirectorPlaceholder: 'À compléter avant publication définitive',
    registrationPlaceholder: 'À compléter avant publication définitive',
  },
} as const;

export function buildWhatsAppContactUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${siteConfig.whatsapp.contactUrl}?text=${encoded}`;
}

/**
 * Retourne l'URL du bouton "Rejoindre le groupe WhatsApp".
 * Utilise le lien d'invitation officiel dès qu'il est renseigné ; sinon,
 * dirige proprement vers le contact WhatsApp de l'académie.
 */
export function getWhatsAppGroupUrl(): string {
  if (siteConfig.whatsapp.groupInviteUrl.trim().length > 0) {
    return siteConfig.whatsapp.groupInviteUrl.trim();
  }
  return buildWhatsAppContactUrl(
    "Bonjour PROJECT ACHIEVEMENT CONSULTING ACADEMY, je souhaite recevoir le lien pour rejoindre le groupe WhatsApp de la formation SaaS & IA."
  );
}

/**
 * Retourne le lien de paiement Chariow pour une formule donnée s'il est configuré,
 * sinon un lien WhatsApp pré-rempli permettant d'obtenir les modalités d'inscription.
 */
export function getFormulaAction(
  key: FormulaKey,
  label: string
): { url: string; isChariowConfigured: boolean } {
  const chariowUrl = siteConfig.chariowLinks[key].trim();
  if (chariowUrl.length > 0) {
    return { url: chariowUrl, isChariowConfigured: true };
  }
  return {
    url: buildWhatsAppContactUrl(
      `Bonjour PROJECT ACHIEVEMENT CONSULTING ACADEMY, je souhaite obtenir les informations d'inscription pour : ${label}.`
    ),
    isChariowConfigured: false,
  };
}
