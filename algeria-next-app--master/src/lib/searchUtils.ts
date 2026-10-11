// Intelligent Semantic, Phonetic & Typo-Resilient Search Engine for Algeria Job Summit

export interface WilayaInfo {
  code: string;
  name: string;
  aliases: string[];
}

export const ALGERIA_WILAYAS: WilayaInfo[] = [
  { code: "01", name: "Adrar", aliases: ["adrar", "1", "timimoun"] },
  { code: "02", name: "Chlef", aliases: ["chlef", "echallaf", "el asnam", "2", "tenes"] },
  { code: "03", name: "Laghouat", aliases: ["laghouat", "el aghouat", "3", "aflou"] },
  { code: "04", name: "Oum El Bouaghi", aliases: ["oum el bouaghi", "oeb", "canrobert", "4", "ain beida"] },
  { code: "05", name: "Batna", aliases: ["batna", "5", "barika", "aures"] },
  { code: "06", name: "Béjaïa", aliases: ["bejaia", "bgayet", "bougie", "6", "akbou", "el kseur"] },
  { code: "07", name: "Biskra", aliases: ["biskra", "beskra", "7", "tolga"] },
  { code: "08", name: "Béchar", aliases: ["bechar", "8", "saoura"] },
  { code: "09", name: "Blida", aliases: ["blida", "el boulaida", "9", "boufarik", "ouled yaich"] },
  { code: "10", name: "Bouira", aliases: ["bouira", "tubiret", "10", "sour el ghozlane", "lakhdaria"] },
  { code: "11", name: "Tamanrasset", aliases: ["tamanrasset", "tamanghasset", "tam", "11", "hoggar"] },
  { code: "12", name: "Tébessa", aliases: ["tebessa", "tbessa", "12", "el kouif"] },
  { code: "13", name: "Tlemcen", aliases: ["tlemcen", "tilimsen", "13", "maghnia", "mansourah"] },
  { code: "14", name: "Tiaret", aliases: ["tiaret", "tihert", "14", "frenda"] },
  { code: "15", name: "Tizi Ouzou", aliases: ["tizi ouzou", "tizi", "15", "azazga", "draa ben khedda"] },
  { code: "16", name: "Alger", aliases: ["alger", "algiers", "alger centre", "dely ibrahim", "hydra", "bab ezzouar", "cheraga", "dar el beida", "rouiba", "kouba", "bir mourad rais", "zeralda", "16"] },
  { code: "17", name: "Djelfa", aliases: ["djelfa", "jelfa", "17", "ain oussera"] },
  { code: "18", name: "Jijel", aliases: ["jijel", "ijil", "18", "taher"] },
  { code: "19", name: "Sétif", aliases: ["setif", "stif", "19", "el eulma", "ain oulmene"] },
  { code: "20", name: "Saïda", aliases: ["saida", "20"] },
  { code: "21", name: "Skikda", aliases: ["skikda", "philippeville", "21", "collo"] },
  { code: "22", name: "Sidi Bel Abbès", aliases: ["sidi bel abbes", "sba", "bel abbes", "22"] },
  { code: "23", name: "Annaba", aliases: ["annaba", "bone", "bouna", "23", "el bouni"] },
  { code: "24", name: "Guelma", aliases: ["guelma", "galma", "24", "bouchegouf"] },
  { code: "25", name: "Constantine", aliases: ["constantine", "qacentina", "cirta", "25", "el khroub", "ali mendjeli"] },
  { code: "26", name: "Médéa", aliases: ["medea", "lemdeyya", "26", "berrouaghia"] },
  { code: "27", name: "Mostaganem", aliases: ["mostaganem", "mosta", "27", "sidi ali"] },
  { code: "28", name: "M'Sila", aliases: ["msila", "m'sila", "28", "bousaada", "bou saada"] },
  { code: "29", name: "Mascara", aliases: ["mascara", "mouaskar", "29", "sig", "tighennif"] },
  { code: "30", name: "Ouargla", aliases: ["ouargla", "hassi messaoud", "hmd", "warkla", "30", "rouissat"] },
  { code: "31", name: "Oran", aliases: ["oran", "wahran", "bir el djir", "es senia", "arzew", "ain el turck", "31"] },
  { code: "32", name: "El Bayadh", aliases: ["el bayadh", "bayadh", "32"] },
  { code: "33", name: "Illizi", aliases: ["illizi", "33", "in amenas"] },
  { code: "34", name: "Bordj Bou Arreridj", aliases: ["bordj bou arreridj", "bba", "bordj", "34"] },
  { code: "35", name: "Boumerdès", aliases: ["boumerdes", "rocher noir", "35", "zemmouri", "corso"] },
  { code: "36", name: "El Tarf", aliases: ["el tarf", "tarf", "36", "el kala"] },
  { code: "37", name: "Tindouf", aliases: ["tindouf", "37"] },
  { code: "38", name: "Tissemsilt", aliases: ["tissemsilt", "38", "theveste"] },
  { code: "39", name: "El Oued", aliases: ["el oued", "souf", "oued souf", "39"] },
  { code: "40", name: "Khenchela", aliases: ["khenchela", "40"] },
  { code: "41", name: "Souk Ahras", aliases: ["souk ahras", "taghaste", "41", "sedrata"] },
  { code: "42", name: "Tipaza", aliases: ["tipaza", "tipasa", "kolea", "cherchell", "bou ismail", "42"] },
  { code: "43", name: "Mila", aliases: ["mila", "milo", "43", "chelghoum laid"] },
  { code: "44", name: "Aïn Defla", aliases: ["ain defla", "khemis miliana", "miliana", "44"] },
  { code: "45", name: "Naâma", aliases: ["naama", "mechria", "ain sefra", "45"] },
  { code: "46", name: "Aïn Témouchent", aliases: ["ain temouchent", "temouchent", "beni saf", "46"] },
  { code: "47", name: "Ghardaïa", aliases: ["ghardaia", "taghardayt", "m'zab", "berriane", "metlili", "47"] },
  { code: "48", name: "Relizane", aliases: ["relizane", "r'zan", "i ghilizan", "oued rhiou", "48"] },
  { code: "49", name: "Timimoun", aliases: ["timimoun", "gourara", "49"] },
  { code: "50", name: "Bordj Badji Mokhtar", aliases: ["bordj badji mokhtar", "bbm", "50"] },
  { code: "51", name: "Ouled Djellal", aliases: ["ouled djellal", "sidi khaled", "51"] },
  { code: "52", name: "Béni Abbès", aliases: ["beni abbes", "saoura", "52"] },
  { code: "53", name: "In Salah", aliases: ["in salah", "ain salah", "53"] },
  { code: "54", name: "In Guezzam", aliases: ["in guezzam", "54"] },
  { code: "55", name: "Touggourt", aliases: ["touggourt", "temacine", "55"] },
  { code: "56", name: "Djanet", aliases: ["djanet", "tassili", "56"] },
  { code: "57", name: "El M'Ghair", aliases: ["el m'ghair", "el mghair", "djamaa", "57"] },
  { code: "58", name: "El Meniaa", aliases: ["el meniaa", "el golea", "58"] },
];

/**
 * Intelligent Semantic Knowledge Graph of Algerian Job Market
 */
export interface JobCategoryInfo {
  category: string;
  canonicalTitles: string[];
  canonicalSkills: string[];
  keywords: string[];
}

export const ALGERIAN_JOB_KNOWLEDGE_BASE: JobCategoryInfo[] = [
  {
    category: "IT & Informatique",
    canonicalTitles: [
      "Ingénieur Fullstack Senior (React / Node.js)",
      "Développeur Frontend (React / Next.js)",
      "Développeur Backend (Node.js / Python / Java)",
      "Développeur Mobile (Flutter / React Native)",
      "Administrateur Systèmes & Cloud DevOps",
      "Data Analyst & Machine Learning",
      "Designer UI/UX & Web",
      "Technicien Support & Réseaux IT",
    ],
    canonicalSkills: [
      "React",
      "Node.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Python",
      "Java / Spring",
      "Flutter",
      "Docker",
      "SQL / PostgreSQL",
      "DevOps",
      "UI/UX Design",
    ],
    keywords: [
      "ingenieur", "ingeneer", "engineer", "ingenier", "ing", "developpeur", "developer",
      "dev", "programmeur", "coder", "software", "informatique", "web", "frontend",
      "backend", "fullstack", "tech", "react", "node", "javascript", "python", "php",
      "mobile", "ios", "android", "flutter", "devops", "cloud", "data", "reseau",
      "support it", "cybersecurite", "ui", "ux", "muhandis",
    ],
  },
  {
    category: "Secrétariat & Administration",
    canonicalTitles: [
      "Secrétaire de Direction Bilingue",
      "Assistante Administrative & RH",
      "Office Manager / Gestionnaire de Bureau",
      "Secrétaire Médicale",
      "Agent de Saisie & Archivage",
      "Hôtesse d'Accueil & Réceptionniste",
    ],
    canonicalSkills: [
      "Pack Office (Word / Excel)",
      "Gestion d'agenda",
      "Rédaction administrative",
      "Accueil téléphonique",
      "Archivage & Classement",
      "Français & Anglais courant",
      "Saisie rapide",
    ],
    keywords: [
      "secretaire", "secretare", "secritaire", "secretary", "secretariat", "assistante",
      "assistant", "adjointe", "bureau", "reception", "receptionniste", "office",
      "office manager", "accueil", "saisie", "archivage", "standardiste", "katiba",
      "administration", "administratif", "gestionnaire bureau",
    ],
  },
  {
    category: "Commerce, Vente & Marketing",
    canonicalTitles: [
      "Commercial B2B / Terrain",
      "Responsable Marketing & Digital",
      "Délégué Commercial Grande Distribution",
      "Responsable des Ventes / Chef des Ventes",
      "Business Developer / Chargé d'Affaires",
      "Téléconseiller / Conseiller Client",
    ],
    canonicalSkills: [
      "Prospection B2B",
      "Négociation commerciale",
      "Permis B obligatoire",
      "Marketing digital",
      "Gestion de portefeuille client",
      "SEO / Community Management",
      "CRM (Salesforce / HubSpot)",
    ],
    keywords: [
      "commercial", "comercial", "vente", "vendeur", "vendeuse", "sales", "bizdev",
      "business developer", "negociateur", "delegue commercial", "prospection",
      "magasin", "boutique", "commerciale", "comertial", "marketing", "mktg",
      "communication", "community manager", "chargé d'affaires", "teleconseiller",
    ],
  },
  {
    category: "Finance, Comptabilité & Audit",
    canonicalTitles: [
      "Auditeur Financier & Contrôleur de Gestion",
      "Comptable Général & Fiscalité",
      "Directeur Administratif & Financier (DAF)",
      "Trésorier & Gestionnaire de Caisse",
      "Aide-Comptable & Facturation",
    ],
    canonicalSkills: [
      "Logiciels Sage & PC Compta",
      "Excel avancé / Tableaux croisés",
      "Liasse fiscale & Bilan annuel",
      "TVA / TAP / Déclarations G50",
      "Audit financier",
      "Contrôle budgétaire",
    ],
    keywords: [
      "comptable", "comptabilite", "compta", "conptable", "accountant", "accounting",
      "audit", "auditeur", "finance", "financier", "fiscal", "fiscalite", "gestion",
      "tresorerie", "facturation", "paie", "banque", "muhasib", "bilan", "g50",
      "pc compta", "sage", "controleur de gestion", "daf",
    ],
  },
  {
    category: "Énergie, Pétrole & Gaz",
    canonicalTitles: [
      "Chef de Projet Énergie & Maintenance",
      "Ingénieur Forage / Rig & Réservoir",
      "Superviseur HSE Pétrolier",
      "Opérateur de Production Pétrole / Gaz",
      "Technicien Instrumentation Industrielle",
    ],
    canonicalSkills: [
      "Supervision HSE",
      "Normes API & OSP",
      "Instrumentation industrielle",
      "Maintenance préventive Sonatrach",
      "Anglais technique",
      "Automates programmables (Siemens)",
    ],
    keywords: [
      "energie", "petrole", "petrolier", "gaz", "gas", "oil", "sonatrach", "forage",
      "rig", "hassi messaoud", "ouargla", "hmd", "maintenance industrielle",
      "instrumentation", "pipe", "pipeline", "raffinage", "hse", "qhse", "forreur",
    ],
  },
  {
    category: "Santé & Pharmaceutique",
    canonicalTitles: [
      "Délégué Médical & Pharmaceutique",
      "Pharmacien d'Officine / Industriel",
      "Infirmier de Soins Polyvalent",
      "Biologiste / Technicien de Laboratoire",
      "Responsable Affaires Réglementaires Pharma",
    ],
    canonicalSkills: [
      "Visite médicale & Pharmacovigilance",
      "Bonnes Pratiques de Fabrication (BPF)",
      "Analyse biologique",
      "Réglementation pharmaceutique",
      "Relation médecins et pharmaciens",
    ],
    keywords: [
      "sante", "pharma", "pharmacie", "pharmaceutique", "medecin", "medical",
      "infirmier", "infirmiere", "biologiste", "laboratoire", "clinique", "delegue medical",
      "sanofi", "biopharm", "saidal", "officine", "soins", "tabib",
    ],
  },
  {
    category: "Ingénierie & BTP",
    canonicalTitles: [
      "Ingénieur Génie Civil & Structures",
      "Chef de Chantier BTP",
      "Ingénieur Électromécanique & Maintenance",
      "Conducteur de Travaux",
      "Architecte Bâtiment & Urbanisme",
    ],
    canonicalSkills: [
      "AutoCAD / Revit",
      "Robot Structural Analysis",
      "Suivi de chantier & Métré",
      "Lecture de plans d'exécution",
      "Coordination sous-traitants",
    ],
    keywords: [
      "ingenieur", "ingeneer", "engineer", "genie civil", "btp", "chantier",
      "architecture", "architecte", "mecanique", "electrique", "electromecanique",
      "travaux", "constructeur", "cosider", "batiment", "conducteur de travaux",
    ],
  },
  {
    category: "Logistique & Supply Chain",
    canonicalTitles: [
      "Responsable Logistique & Entrepôt",
      "Gestionnaire de Stock & Magasinier",
      "Responsable Achats & Approvisionnement",
      "Chauffeur Livreur / Poids Lourd",
      "Déclarant en Douane & Transit",
    ],
    canonicalSkills: [
      "Gestion de stocks ERP",
      "Inventaires physiques",
      "Procédures de dédouanement",
      "Incoterms 2020",
      "Permis C / Poids lourd",
    ],
    keywords: [
      "logistique", "supply", "supply chain", "stock", "magasinier", "entrepot",
      "achat", "achats", "approvisionnement", "transit", "douane", "livreur",
      "chauffeur", "transport", "import", "export", "cariste",
    ],
  },
  {
    category: "Ressources Humaines",
    canonicalTitles: [
      "Responsable Ressources Humaines (RRH)",
      "Chargé de Recrutement & Sourcing Talents",
      "Gestionnaire de Paie & Administration RH",
    ],
    canonicalSkills: [
      "Code du travail algérien (Loi 90-11)",
      "Logiciel de paie",
      "Gestion prévisionnelle RH",
      "Entretiens de recrutement",
    ],
    keywords: [
      "rh", "ressources humaines", "recrutement", "recruteur", "paie", "personnel",
      "talent", "hr", "formation", "droit du travail", "cnas",
    ],
  },
];

/**
 * Top Algerian Companies
 */
export const TOP_ALGERIAN_COMPANIES = [
  "Sonatrach",
  "Cevital Group",
  "Ooredoo Algérie",
  "Djezzy",
  "Mobilis",
  "Cosider",
  "Sanofi Algérie",
  "Biopharm",
  "BNP Paribas El Djazaïr",
  "Société Générale Algérie",
  "Condor Electronics",
  "Groupe Saidal",
  "Arlan Data Technologies (ADT)",
  "Air Algérie",
  "Naftal",
  "Renault Algérie",
  "Siemens Algérie",
];

/**
 * Normalizes text: strips accents, lowercases, removes special punctuation
 */
export function normalizeText(str: string): string {
  if (!str) return "";
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’\-_\/\(\)\.\,\:\;]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Phonetic normalizer tailored to French/Algerian/English loan words & phonetics
 * Handles: ph->f, qu/ck/c->k, c(e/i)->s, eau/au->o, ai/ei/ee/é/è->e, double letters
 */
export function phoneticHash(text: string): string {
  return normalizeText(text)
    .replace(/ph/g, "f")
    .replace(/qu|ck|c(?=[aou])/g, "k")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/eau|au/g, "o")
    .replace(/ai|ei|ee|é|è|ê/g, "e")
    .replace(/ou/g, "u")
    .replace(/th/g, "t")
    .replace(/ch/g, "sh")
    .replace(/dj|j/g, "j")
    .replace(/([a-z])\1+/g, "$1"); // deduplicate consecutive letters
}

/**
 * Fast Levenshtein distance
 */
export function levenshteinDistance(s1: string, s2: string): number {
  if (s1 === s2) return 0;
  if (s1.length === 0) return s2.length;
  if (s2.length === 0) return s1.length;

  const v0 = new Array(s2.length + 1);
  const v1 = new Array(s2.length + 1);

  for (let i = 0; i <= s2.length; i++) v0[i] = i;

  for (let i = 0; i < s1.length; i++) {
    v1[0] = i + 1;
    for (let j = 0; j < s2.length; j++) {
      const cost = s1[i] === s2[j] ? 0 : 1;
      v1[j + 1] = Math.min(v1[j] + 1, v0[j + 1] + 1, v0[j] + cost);
    }
    for (let j = 0; j <= s2.length; j++) v0[j] = v1[j];
  }

  return v1[s2.length];
}

/**
 * Tests if a target token fuzzy/phonetically matches query token
 */
export function fuzzyTokenMatch(targetToken: string, queryToken: string): boolean {
  if (!targetToken || !queryToken) return false;
  if (targetToken === queryToken) return true;
  if (targetToken.startsWith(queryToken)) return true;

  // For very short query tokens (1 or 2 letters), enforce strict prefix only!
  // This prevents typing "e" from matching every single word containing the letter "e".
  if (queryToken.length <= 2) {
    return false;
  }

  // 1. Exact phonetic matching (for tokens length >= 3)
  const pTarget = phoneticHash(targetToken);
  const pQuery = phoneticHash(queryToken);
  if (pTarget.length >= 3 && pQuery.length >= 3) {
    if (pTarget === pQuery || pTarget.startsWith(pQuery)) {
      return true;
    }
  }

  // 2. Substring matching only allowed for tokens of length >= 4
  if (queryToken.length >= 4 && targetToken.includes(queryToken)) {
    return true;
  }

  // 3. Levenshtein typo allowance only for tokens length >= 4
  const maxDistance = queryToken.length <= 3 ? 0 : queryToken.length <= 6 ? 1 : 2;
  if (maxDistance > 0 && Math.abs(targetToken.length - queryToken.length) <= maxDistance) {
    if (levenshteinDistance(targetToken, queryToken) <= maxDistance) {
      return true;
    }
  }

  return false;
}

/**
 * Intelligent Multi-Word Fuzzy & Semantic Matcher
 */
export function matchesFuzzyQuery(targetText: string, query: string): boolean {
  const normQuery = normalizeText(query);
  if (!normQuery) return true;
  const normTarget = normalizeText(targetText);
  if (!normTarget) return false;

  const queryTokens = normQuery.split(" ").filter(Boolean);
  const targetTokens = normTarget.split(" ").filter(Boolean);
  if (queryTokens.length === 0) return true;

  // Single-token or short query behavior (<= 2 chars)
  if (normQuery.length <= 2) {
    // Check if whole target starts with query
    if (normTarget.startsWith(normQuery)) return true;
    // Check if any word starts with query
    return targetTokens.some((tWord) => tWord.startsWith(normQuery));
  }

  // Check direct prefix or whole-word match
  if (normTarget.startsWith(normQuery)) return true;
  if (targetTokens.some((tWord) => tWord.startsWith(normQuery))) return true;

  // Check if target contains query as a distinct phrase (length >= 3)
  if (normQuery.length >= 3 && normTarget.includes(normQuery)) return true;

  // Check phonetic hash directly if query is >= 3 chars
  if (normQuery.length >= 3) {
    const pQuery = phoneticHash(normQuery);
    const pTarget = phoneticHash(normTarget);
    if (pTarget.startsWith(pQuery) || pTarget.split(" ").some((t) => t.startsWith(pQuery))) {
      return true;
    }
  }

  // Check semantic category keywords match (only for query >= 3 chars)
  if (normQuery.length >= 3) {
    for (const cat of ALGERIAN_JOB_KNOWLEDGE_BASE) {
      const queryHasCatKeyword = queryTokens.some((qTok) =>
        cat.keywords.some((kw) => fuzzyTokenMatch(kw, qTok))
      );
      if (queryHasCatKeyword) {
        const targetHasCatKeyword = targetTokens.some((tTok) =>
          cat.keywords.some((kw) => fuzzyTokenMatch(kw, tTok))
        );
        if (targetHasCatKeyword) return true;
      }
    }
  }

  // Every token in query must match at least one word in target
  return queryTokens.every((qToken) => {
    // Number search check (e.g. "16" matching Alger or wilaya code)
    if (/^\d{1,2}$/.test(qToken)) {
      const padToken = qToken.padStart(2, "0");
      const matchedWilaya = ALGERIA_WILAYAS.find(
        (w) => w.code === padToken || w.aliases.includes(qToken)
      );
      if (matchedWilaya) {
        const normWilName = normalizeText(matchedWilaya.name);
        if (normTarget.includes(normWilName)) return true;
      }
    }

    return targetTokens.some((tWord) => fuzzyTokenMatch(tWord, qToken));
  });
}

export interface SearchSuggestion {
  type: "job" | "skill" | "company" | "category" | "wilaya";
  text: string;
  badge: string;
  category?: string;
  count?: number;
  score?: number;
}

export interface PrecomputedCandidate {
  type: "job" | "skill" | "company" | "category" | "wilaya";
  text: string;
  badge: string;
  category?: string;
  normText: string;
  targetTokens: string[];
  pTarget: string;
  normCategory?: string;
}

// ─────────────────────────────────────────────────────────────
// PRECOMPUTED STATIC KNOWLEDGE BASE INDEX (Computed ONCE at load)
// ─────────────────────────────────────────────────────────────
const STATIC_WILAYAS: (PrecomputedCandidate & { code: string; aliases: string[] })[] = ALGERIA_WILAYAS.map((wil) => {
  const normText = normalizeText(wil.name);
  return {
    type: "wilaya" as const,
    text: `${wil.code} - ${wil.name}`,
    badge: "Wilaya",
    code: wil.code,
    aliases: wil.aliases.map((a) => normalizeText(a)),
    normText,
    targetTokens: normText.split(" "),
    pTarget: phoneticHash(normText),
  };
});

const STATIC_CANONICAL_JOBS: PrecomputedCandidate[] = ALGERIAN_JOB_KNOWLEDGE_BASE.flatMap((cat) => {
  const normCat = normalizeText(cat.category);
  return cat.canonicalTitles.map((title) => {
    const normText = normalizeText(title);
    return {
      type: "job" as const,
      text: title,
      badge: "Métier",
      category: cat.category,
      normCategory: normCat,
      normText,
      targetTokens: normText.split(" "),
      pTarget: phoneticHash(normText),
    };
  });
});

const STATIC_CANONICAL_SKILLS: PrecomputedCandidate[] = ALGERIAN_JOB_KNOWLEDGE_BASE.flatMap((cat) => {
  const normCat = normalizeText(cat.category);
  return cat.canonicalSkills.map((skill) => {
    const normText = normalizeText(skill);
    return {
      type: "skill" as const,
      text: skill,
      badge: "Compétence",
      category: cat.category,
      normCategory: normCat,
      normText,
      targetTokens: normText.split(" "),
      pTarget: phoneticHash(normText),
    };
  });
});

const STATIC_TOP_COMPANIES: PrecomputedCandidate[] = TOP_ALGERIAN_COMPANIES.map((comp) => {
  const normText = normalizeText(comp);
  return {
    type: "company" as const,
    text: comp,
    badge: "Recruteur Leader",
    normText,
    targetTokens: normText.split(" "),
    pTarget: phoneticHash(normText),
  };
});

const STATIC_CATEGORIES: PrecomputedCandidate[] = ALGERIAN_JOB_KNOWLEDGE_BASE.map((cat) => {
  const normText = normalizeText(cat.category);
  return {
    type: "category" as const,
    text: cat.category,
    badge: "Secteur",
    normCategory: normText,
    normText,
    targetTokens: normText.split(" "),
    pTarget: phoneticHash(normText),
  };
});

// Fast LRU In-Memory Cache
const SUGGESTIONS_CACHE = new Map<string, SearchSuggestion[]>();
const MAX_CACHE_SIZE = 150;

/**
 * Optimized Candidate Relevance Scorer using precomputed tokens and hashes
 */
function scorePrecomputedCandidate(
  cand: PrecomputedCandidate,
  count: number | undefined,
  normQuery: string,
  queryTokens: string[],
  pQuery: string
): number {
  const { normText, targetTokens, pTarget } = cand;

  // Short query behavior (1 or 2 characters): STRICT word-start prefix only!
  if (normQuery.length <= 2) {
    if (normText.startsWith(normQuery)) {
      let score = 5000;
      if (count) score += Math.min(count * 50, 400);
      return score;
    }
    const startsWithToken = targetTokens.some((t) => t.startsWith(normQuery));
    if (startsWithToken) {
      let score = 3000;
      if (count) score += Math.min(count * 50, 400);
      return score;
    }
    if (cand.normCategory && (cand.normCategory.startsWith(normQuery) || cand.normCategory.split(" ").some((t) => t.startsWith(normQuery)))) {
      return 1500;
    }
    return -1;
  }

  let score = 0;

  // 1. Exact or prefix match
  if (normText === normQuery) {
    score += 10000;
  } else if (normText.startsWith(normQuery)) {
    score += 6000;
  } else if (targetTokens.some((t) => t.startsWith(normQuery))) {
    score += 4000;
  } else if (normText.includes(normQuery)) {
    score += 2500;
  }

  // 2. Multi-token match bonus
  if (queryTokens.length > 1) {
    const allTokensPrefix = queryTokens.every((q) =>
      targetTokens.some((t) => t.startsWith(q))
    );
    if (allTokensPrefix) score += 3500;
  }

  // 3. Phonetic match bonus (length >= 3)
  if (pTarget === pQuery) {
    score += 3500;
  } else if (pTarget.startsWith(pQuery) || pTarget.includes(pQuery)) {
    score += 2000;
  }

  // 4. Levenshtein typo match (length >= 4)
  if (normQuery.length >= 4) {
    let minDistance = 99;
    for (const t of targetTokens) {
      if (Math.abs(t.length - normQuery.length) <= 2) {
        const d = levenshteinDistance(t, normQuery);
        if (d < minDistance) minDistance = d;
      }
    }
    if (minDistance === 1) score += 2500;
    else if (minDistance === 2) score += 1200;
  }

  // 5. Category boost
  if (cand.normCategory && cand.normCategory.includes(normQuery)) {
    score += 800;
  }

  // 6. Database count boost
  if (count) {
    score += Math.min(count * 100, 800);
  }

  return score;
}

/**
 * Ultra-Fast High-Intelligence Real-Time Autocomplete Generator
 * Fully optimized with precomputed index and LRU memory cache
 */
export function getSearchSuggestions(
  items: Array<{
    title?: string;
    companyName?: string;
    company?: string;
    location?: string;
    skills?: string[];
    contractType?: string;
    type?: string;
  }>,
  rawQuery: string,
  maxResults: number = 8,
  filterType: "all" | "wilaya" | "job" = "all"
): SearchSuggestion[] {
  const normQuery = normalizeText(rawQuery);
  if (!normQuery || normQuery.length < 1) return [];

  // Check cache for instant 0ms response
  const cacheKey = `${filterType}:${normQuery}:${items.length}:${maxResults}`;
  const cached = SUGGESTIONS_CACHE.get(cacheKey);
  if (cached) return cached;

  const queryTokens = normQuery.split(" ").filter(Boolean);
  const pQuery = phoneticHash(normQuery);

  const candidatePool: SearchSuggestion[] = [];
  const seen = new Set<string>();

  const addCandidate = (cand: PrecomputedCandidate, count?: number) => {
    const key = `${cand.type}-${cand.normText}`;
    if (seen.has(key)) return;
    const score = scorePrecomputedCandidate(cand, count, normQuery, queryTokens, pQuery);
    if (score > 0) {
      seen.add(key);
      candidatePool.push({
        type: cand.type,
        text: cand.text,
        badge: cand.badge,
        category: cand.category,
        count,
        score,
      });
    }
  };

  // 1. WILAYA SEARCH (ONLY when filterType === "wilaya" or "all")
  if (filterType === "wilaya" || filterType === "all") {
    const padCode = normQuery.padStart(2, "0");
    for (const wil of STATIC_WILAYAS) {
      const isCodeMatch = wil.code === padCode || wil.aliases.includes(normQuery);
      const isNameMatch =
        wil.normText.startsWith(normQuery) ||
        wil.targetTokens.some((t) => t.startsWith(normQuery)) ||
        (normQuery.length >= 3 && (wil.normText.includes(normQuery) || wil.pTarget.includes(pQuery)));

      if (isCodeMatch || isNameMatch) {
        addCandidate(wil);
      }
    }

    if (filterType === "wilaya") {
      candidatePool.sort((a, b) => (b.score || 0) - (a.score || 0));
      const res = candidatePool.slice(0, maxResults);
      SUGGESTIONS_CACHE.set(cacheKey, res);
      return res;
    }
  }

  // 2. POSTE / COMPÉTENCE SEARCH (Strictly NO Wilayas!)

  // A. Check Database Live Job Titles (fast deduplication & count)
  const dbJobCounts = new Map<string, { count: number; normText: string }>();
  for (const item of items) {
    if (item.title) {
      const existing = dbJobCounts.get(item.title);
      if (existing) {
        existing.count += 1;
      } else {
        dbJobCounts.set(item.title, { count: 1, normText: normalizeText(item.title) });
      }
    }
  }

  for (const [title, info] of dbJobCounts.entries()) {
    const cand: PrecomputedCandidate = {
      type: "job",
      text: title,
      badge: "Poste Actif",
      normText: info.normText,
      targetTokens: info.normText.split(" "),
      pTarget: phoneticHash(info.normText),
    };
    addCandidate(cand, info.count);
  }

  // B. Check Canonical Titles
  for (const cand of STATIC_CANONICAL_JOBS) {
    addCandidate(cand);
  }

  // C. Check Skills (Database & Canonical)
  const dbSkillCounts = new Map<string, { count: number; normText: string }>();
  for (const item of items) {
    if (item.skills && Array.isArray(item.skills)) {
      for (const sk of item.skills) {
        const existing = dbSkillCounts.get(sk);
        if (existing) {
          existing.count += 1;
        } else {
          dbSkillCounts.set(sk, { count: 1, normText: normalizeText(sk) });
        }
      }
    }
  }

  for (const [skill, info] of dbSkillCounts.entries()) {
    const cand: PrecomputedCandidate = {
      type: "skill",
      text: skill,
      badge: "Compétence",
      normText: info.normText,
      targetTokens: info.normText.split(" "),
      pTarget: phoneticHash(info.normText),
    };
    addCandidate(cand, info.count);
  }

  for (const cand of STATIC_CANONICAL_SKILLS) {
    addCandidate(cand);
  }

  // D. Check Companies (Database & Top Companies)
  const dbCompCounts = new Map<string, { count: number; normText: string }>();
  for (const item of items) {
    const comp = item.companyName || item.company;
    if (comp) {
      const existing = dbCompCounts.get(comp);
      if (existing) {
        existing.count += 1;
      } else {
        dbCompCounts.set(comp, { count: 1, normText: normalizeText(comp) });
      }
    }
  }

  for (const [comp, info] of dbCompCounts.entries()) {
    const cand: PrecomputedCandidate = {
      type: "company",
      text: comp,
      badge: "Entreprise",
      normText: info.normText,
      targetTokens: info.normText.split(" "),
      pTarget: phoneticHash(info.normText),
    };
    addCandidate(cand, info.count);
  }

  for (const cand of STATIC_TOP_COMPANIES) {
    addCandidate(cand);
  }

  // E. Check Categories / Secteurs
  for (const cand of STATIC_CATEGORIES) {
    addCandidate(cand);
  }

  // Sort candidate pool by relevance score descending
  candidatePool.sort((a, b) => (b.score || 0) - (a.score || 0));

  const result = candidatePool.slice(0, maxResults);

  // Cache management
  if (SUGGESTIONS_CACHE.size >= MAX_CACHE_SIZE) {
    const firstKey = SUGGESTIONS_CACHE.keys().next().value;
    if (firstKey) SUGGESTIONS_CACHE.delete(firstKey);
  }
  SUGGESTIONS_CACHE.set(cacheKey, result);

  return result;
}
