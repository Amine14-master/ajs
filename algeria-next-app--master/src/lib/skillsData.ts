/**
 * Algeria Job Summit - Skills & Professional Domains Data
 * Complete taxonomy covering both Tech and Generalist Sectors in Algeria:
 * (BTP, Oil & Gas, Industrie, Finance, Commerce, RH, Logistique, Santé, etc.)
 */

export interface SkillDomain {
  id: string;
  label: string;
  icon: string;
  skills: string[];
}

// 16 user-specified core skills must be included and highlighted
export const CORE_FEATURED_SKILLS = [
  "React",
  "Node.js",
  "TypeScript",
  "Python",
  "SQL",
  "Gestion de Projet",
  "Marketing Digital",
  "Finance & Audit",
  "QHSE",
  "Oil & Gas",
  "AutoCAD",
  "SAP",
  "Ressources Humaines",
  "Logistique",
  "Anglais Pro",
  "UI/UX Design",
] as const;

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "tech",
    label: "Tech, Dev & Data",
    icon: "code",
    skills: [
      "React",
      "Node.js",
      "TypeScript",
      "Python",
      "SQL",
      "DevOps & Docker",
      "Java / Spring",
      "PHP / Laravel",
      "Flutter / Mobile",
      "Cybersécurité",
      "Intelligence Artificielle",
      "Data Analysis & BI",
      "WordPress & CMS",
      "Administration Réseau / Système",
    ],
  },
  {
    id: "design",
    label: "Design & Création",
    icon: "palette",
    skills: [
      "UI/UX Design",
      "Figma",
      "Adobe Photoshop / Illustrator",
      "Montage Vidéo",
      "Motion Design",
      "Design Graphique",
      "Direction Artistique",
    ],
  },
  {
    id: "management",
    label: "Management & Projet",
    icon: "account_tree",
    skills: [
      "Gestion de Projet",
      "Méthodes Agiles (Scrum)",
      "Management d'Équipe",
      "Planification Stratégique",
      "Conduite du Changement",
      "Leadership & Coaching",
      "Résolution de Problèmes",
    ],
  },
  {
    id: "commerce",
    label: "Commerce & Marketing",
    icon: "trending_up",
    skills: [
      "Marketing Digital",
      "Vente & Négociation B2B",
      "Relation Client & CRM",
      "Prospection Commerciale",
      "E-commerce",
      "Community Management",
      "Communication & Relations Presse",
      "Growth Hacking & SEO",
    ],
  },
  {
    id: "finance",
    label: "Finance, Audit & Comptabilité",
    icon: "payments",
    skills: [
      "Finance & Audit",
      "Comptabilité Générale",
      "Contrôle de Gestion",
      "Fiscalité Algérienne (G50)",
      "Analyse Financière",
      "Gestion de Trésorerie",
      "Audit Interne",
      "Excel Financier Avancé",
    ],
  },
  {
    id: "industry",
    label: "Industrie, Énergie & Oil & Gas",
    icon: "factory",
    skills: [
      "Oil & Gas",
      "QHSE",
      "SAP",
      "Maintenance Industrielle",
      "Électromécanique",
      "Énergie Solaire & Renouvelable",
      "Forage & Géologie Pétrolière",
      "Instrumentation & Automatisme",
      "Génie des Procédés",
      "Normes ISO (9001/14001/45001)",
    ],
  },
  {
    id: "btp",
    label: "BTP, Génie Civil & Architecture",
    icon: "architecture",
    skills: [
      "AutoCAD",
      "Génie Civil",
      "Suivi de Chantier",
      "Architecture & Bâtiment",
      "BIM / Revit",
      "Topographie & Géodésie",
      "Étude des Prix & Métré",
      "Calcul de Structures (Robot)",
    ],
  },
  {
    id: "rh",
    label: "Ressources Humaines & Juridique",
    icon: "group",
    skills: [
      "Ressources Humaines",
      "Recrutement & Sourcing",
      "Droit du Travail Algérien",
      "Administration du Personnel",
      "Gestion de la Paie",
      "Développement RH & Formation",
      "Assistanat de Direction",
    ],
  },
  {
    id: "logistics",
    label: "Logistique & Supply Chain",
    icon: "local_shipping",
    skills: [
      "Logistique",
      "Gestion des Stocks & Entrepôt",
      "Achats & Sourcing",
      "Transit & Dédouanement",
      "Supply Chain Management",
      "Transport & Fret International",
      "Gestion de Flotte",
    ],
  },
  {
    id: "health",
    label: "Santé, Pharmacie & Labo",
    icon: "medical_services",
    skills: [
      "Délégué Médical / Pharmaceutique",
      "Industrie Pharmaceutique",
      "Contrôle Qualité Laboratoire",
      "Biologie Médicale",
      "Pharmacovigilance",
      "Soins & Pratique Clinique",
    ],
  },
  {
    id: "languages",
    label: "Langues & Communication",
    icon: "translate",
    skills: [
      "Anglais Pro",
      "Français des Affaires",
      "Arabe Professionnel",
      "Traduction & Rédaction",
      "Prise de Parole en Public",
    ],
  },
];

// Flat list starting with the 16 core requested skills, then all other generalist skills without duplicates
const otherSkills = SKILL_DOMAINS.flatMap((d) => d.skills).filter(
  (skill) => !(CORE_FEATURED_SKILLS as readonly string[]).includes(skill)
);

export const ALL_PRESET_SKILLS: string[] = [
  ...CORE_FEATURED_SKILLS,
  ...Array.from(new Set(otherSkills)),
];

/**
 * Returns domain for a given skill if mapped
 */
export function getDomainForSkill(skillName: string): SkillDomain | undefined {
  return SKILL_DOMAINS.find((domain) =>
    domain.skills.some((s) => s.toLowerCase() === skillName.toLowerCase())
  );
}
