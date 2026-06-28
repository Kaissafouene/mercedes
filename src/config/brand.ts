export const APP_BRAND = {
  displayName: "Mercedes",
  uppercaseName: "MERCEDES",
  acceptedNames: ["MERCEDES", "MERCEDES-BENZ", "MERCEDES BENZ", "BENZ"],
  assistantTitle: "Mercedes Parts Assistant",
  tagline: "Une experience de recherche de pieces pensee pour l'univers Mercedes",
  uploadPrompt: "Telechargez votre carte grise Mercedes",
  uploadIntro: "Importez une carte grise Mercedes pour ouvrir la recherche conversationnelle de pieces.",
  logoPath: "/logo-mercedes.jpg",
  presentationLabel: "Presentation Mercedes - Recherche intelligente et guidee dans le catalogue local",
  validatedCardMessage: "Carte grise Mercedes validee.\nJe suis pret a vous accompagner pour la recherche de pieces, de prix et de disponibilites.",
  addedVehicleMessage: "Un nouveau vehicule Mercedes a ete ajoute a la session",
  onlyAcceptedCardsMessage: "Seules les cartes grises Mercedes sont acceptees.",
} as const;

export const CATALOG_MODEL = "mercedes" as const;

const ACCEPTED_BRAND_PATTERNS = APP_BRAND.acceptedNames.map((value) => value.toUpperCase());

export function isAcceptedVehicleBrand(value?: string | null) {
  const normalizedValue = (value || "").toUpperCase().replace(/\s+/g, " ").trim();
  if (!normalizedValue) return false;

  return ACCEPTED_BRAND_PATTERNS.some((accepted) => normalizedValue.includes(accepted));
}
