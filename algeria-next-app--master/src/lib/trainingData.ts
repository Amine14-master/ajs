import { TrainingCourse } from "./db";

export const PRESET_TRAINING_COURSES: TrainingCourse[] = [
  {
    id: "course-tech-react",
    centerId: "school-esti-alger",
    centerName: "ESTI Alger - École Supérieure des Technologies de l'Information",
    centerLocation: "Alger (Bab Ezzouar)",
    title: "Bootcamp Développeur Fullstack React & TypeScript Moderne",
    category: "Informatique & Tech",
    description: "Formation intensive pratique axée sur le développement moderne avec React, TypeScript, Next.js et API REST. Réalisation de projets d'entreprise conformes aux exigences du marché de l'emploi.",
    skills: ["React", "TypeScript", "Node.js", "Frontend", "JavaScript"],
    duration: "6 semaines (120 heures)",
    mode: "Hybride",
    location: "Alger",
    price: "45 000 DZD",
    level: "Intermédiaire",
    badge: "Accréditation d'Excellence",
  },
  {
    id: "course-python-data",
    centerId: "school-algerie-coding",
    centerName: "Algérie Coding Academy & Data Institute",
    centerLocation: "Alger (Hydra)",
    title: "Spécialisation Python, Backend & Intelligence Artificielle",
    category: "Informatique & Tech",
    description: "Apprentissage accéléré de Python pour le développement d'applications sécurisées, APIs FastAPI et analyse de données avec bibliothèques modernes.",
    skills: ["Python", "SQL", "Backend", "FastAPI", "Data Analysis"],
    duration: "4 semaines (80 heures)",
    mode: "En Ligne",
    location: "Alger / Toute l'Algérie",
    price: "38 000 DZD",
    level: "Tous Niveaux",
    badge: "Certifiant",
  },
  {
    id: "course-pmp-agile",
    centerId: "school-insm-oran",
    centerName: "INSM - Institut National Supérieur de Management d'Oran",
    centerLocation: "Oran (Akid Lotfi)",
    title: "Masterclass Gestion de Projet & Méthodes Agiles (Scrum & PMP)",
    category: "Management & Stratégie",
    description: "Acquérez les compétences indispensables pour piloter des projets complexes : planification budgétaire, gestion des risques, leadership d'équipe et sprint planning Scrum.",
    skills: ["Gestion de Projet", "Agile", "Scrum", "Management", "Leadership"],
    duration: "3 semaines (soirs et samedis)",
    mode: "Présentiel",
    location: "Oran",
    price: "42 000 DZD",
    level: "Avancé",
    badge: "Préparation Certifiante",
  },
  {
    id: "course-finance-scf",
    centerId: "school-cfac-alger",
    centerName: "Centre de Formation en Audit & Comptabilité (CFAC)",
    centerLocation: "Alger (Sidi Yahia)",
    title: "Perfectionnement SCF, Audit Financier & Fiscalité Algérienne",
    category: "Finance & Comptabilité",
    description: "Maîtrise approfondie des écritures comptables sous SCF, déclarations G50, clôtures de bilans et utilisation des logiciels ERP de comptabilité.",
    skills: ["Finance & Audit", "Comptabilité", "SCF", "Excel Avancé", "Fiscalité"],
    duration: "5 semaines",
    mode: "Présentiel",
    location: "Alger",
    price: "35 000 DZD",
    level: "Tous Niveaux",
    badge: "Agréé État",
  },
  {
    id: "course-marketing-growth",
    centerId: "school-digital-hub-constantine",
    centerName: "Digital Hub Institute Constantine",
    centerLocation: "Constantine (Ali Mendjeli)",
    title: "Cycle Certifiant Marketing Digital, SEO & Acquisition Social Ads",
    category: "Marketing & Communication",
    description: "Développez des campagnes publicitaires performantes sur Meta, Google et LinkedIn Ads, optimisez le référencement naturel et analysez vos KPIs de conversion.",
    skills: ["Marketing Digital", "SEO", "Copywriting", "Réseaux Sociaux", "Analytics"],
    duration: "4 semaines",
    mode: "Hybride",
    location: "Constantine",
    price: "32 000 DZD",
    level: "Intermédiaire",
    badge: "Certificat Professionnel",
  },
  {
    id: "course-qhse-oilgas",
    centerId: "school-petro-tech-ouargla",
    centerName: "Centre Supérieur de Formation Pétrolière & Industrielle (CSFPI)",
    centerLocation: "Ouargla / Hassi Messaoud",
    title: "Certification QHSE Industrielle, Normes ISO & Sécurité Chantier",
    category: "Industrie & Énergie",
    description: "Programme rigoureux aux standards internationaux pour intégrer les sites industriels et pétroliers : normes ISO 9001, 14001, 45001 et protocoles d'intervention.",
    skills: ["QHSE", "Oil & Gas", "Sécurité Industrielle", "Normes ISO"],
    duration: "2 semaines intensives",
    mode: "Présentiel",
    location: "Ouargla / Hassi Messaoud",
    price: "55 000 DZD",
    level: "Tous Niveaux",
    badge: "Habilité Sites Pétroliers",
  },
  {
    id: "course-autocad-bim",
    centerId: "school-architech-setif",
    centerName: "Institut Technique de Modélisation & Génie Civil",
    centerLocation: "Sétif",
    title: "Conception Assistée par Ordinateur : AutoCAD & Revit BIM",
    category: "Ingénierie & BTP",
    description: "Dessin technique 2D/3D pour ingénieurs et techniciens du BTP et de l'architecture. Modélisation structurelle et plans d'exécution prêts pour chantiers.",
    skills: ["AutoCAD", "Génie Civil", "BTP", "Revit", "Modélisation 3D"],
    duration: "4 semaines",
    mode: "Présentiel",
    location: "Sétif",
    price: "36 000 DZD",
    level: "Intermédiaire",
    badge: "Certifié Autodesk",
  },
  {
    id: "course-english-business",
    centerId: "school-cambridge-alger",
    centerName: "Algeria Business English Language Centre",
    centerLocation: "Alger (Hydra)",
    title: "Anglais Professionnel des Affaires & Communication d'Entreprise",
    category: "Langues & Soft Skills",
    description: "Gagnez en aisance pour vos entretiens avec les multinationales, présentations orales et négociations professionnelles internationales en anglais.",
    skills: ["Anglais Pro", "Communication", "Négociation", "Soft Skills"],
    duration: "6 semaines (cours du soir)",
    mode: "Hybride",
    location: "Alger",
    price: "28 000 DZD",
    level: "Tous Niveaux",
    badge: "Certification TOEIC/IELTS",
  },
  {
    id: "course-uiux-figma",
    centerId: "school-design-alger",
    centerName: "Creative Design School Alger",
    centerLocation: "Alger (Dely Ibrahim)",
    title: "UI/UX Design Masterclass : Figma, Ergonomie & Design Systems",
    category: "Design & Produit",
    description: "Apprenez à concevoir des maquettes web et mobiles modernes, interactives et centrées utilisateur. Maîtrise complète de Figma et prototypage rapide.",
    skills: ["UI/UX Design", "Figma", "Design System", "Prototypage"],
    duration: "4 semaines",
    mode: "En Ligne",
    location: "Alger / En ligne",
    price: "34 000 DZD",
    level: "Tous Niveaux",
    badge: "Portfolio Prêt à l'Emploi",
  },
  {
    id: "course-logistics-supply",
    centerId: "school-cslta-alger",
    centerName: "Centre Supérieur de Logistique & Transport d'Alger (CSLTA)",
    centerLocation: "Alger (Rouiba)",
    title: "Gestion de la Supply Chain, Stocks & Transit Douanier",
    category: "Logistique & Supply Chain",
    description: "Maîtrisez la chaîne logistique de bout en bout : optimisation des flux, gestion informatisée des stocks, formalités de transit douanier et transport international.",
    skills: ["Logistique", "Gestion des Stocks", "Achats & Sourcing", "Transit & Dédouanement"],
    duration: "4 semaines",
    mode: "Présentiel",
    location: "Alger (Rouiba)",
    price: "34 000 DZD",
    level: "Tous Niveaux",
    badge: "Certification Métier",
  },
  {
    id: "course-rh-paie",
    centerId: "school-irh-alger",
    centerName: "Institut Algérien de Gestion des Ressources Humaines (IAGRH)",
    centerLocation: "Alger (Kouba)",
    title: "Pratique des RH, Paie & Droit du Travail Algérien",
    category: "Ressources Humaines & Juridique",
    description: "Formation opérationnelle sur les contrats de travail, gestion de la paie sous logiciel spécialisé, déclarations CNAS/CASNOS et droit social algérien.",
    skills: ["Ressources Humaines", "Droit du Travail", "Recrutement", "Gestion de la Paie"],
    duration: "4 semaines",
    mode: "Hybride",
    location: "Alger",
    price: "30 000 DZD",
    level: "Intermédiaire",
    badge: "Agréé État",
  },
  {
    id: "course-sap-erp",
    centerId: "school-erp-oran",
    centerName: "Académie Algérienne des Systèmes ERP & SAP",
    centerLocation: "Oran",
    title: "Formation Opérationnelle SAP ERP & Gestion d'Entreprise",
    category: "Industrie & Énergie",
    description: "Apprentissage des modules clés de SAP (MM, SD, FI) utilisés par les grandes entreprises et multinationales en Algérie pour automatiser leurs opérations.",
    skills: ["SAP", "Gestion de Projet", "Logistique", "Finance & Audit"],
    duration: "5 semaines",
    mode: "En Ligne",
    location: "Toute l'Algérie",
    price: "48 000 DZD",
    level: "Avancé",
    badge: "Certifiant",
  },
  {
    id: "course-maint-industrie",
    centerId: "school-ismi-blida",
    centerName: "Institut Spécialisé des Métiers de l'Industrie (ISMI)",
    centerLocation: "Blida",
    title: "Maintenance Industrielle, Électromécanique & Automatisme",
    category: "Industrie & Énergie",
    description: "Diagnostic de pannes, maintenance préventive et corrective sur lignes de production, automates programmables et réseaux industriels.",
    skills: ["Maintenance Industrielle", "Électromécanique", "QHSE", "Instrumentation"],
    duration: "3 semaines intensives",
    mode: "Présentiel",
    location: "Blida",
    price: "38 000 DZD",
    level: "Intermédiaire",
    badge: "Pratique en Atelier",
  },
  {
    id: "course-pharma-qualite",
    centerId: "school-pharma-constantine",
    centerName: "Académie des Sciences & Industrie Pharmaceutique",
    centerLocation: "Constantine",
    title: "Certification Délégué Médical & Contrôle Qualité Pharmaceutique",
    category: "Santé & Pharmacie",
    description: "Techniques de communication médicale, réglementation des produits pharmaceutiques et procédures BPF (Bonnes Pratiques de Fabrication).",
    skills: ["Délégué Médical", "Industrie Pharmaceutique", "Contrôle Qualité", "Normes ISO"],
    duration: "4 semaines",
    mode: "Hybride",
    location: "Constantine",
    price: "35 000 DZD",
    level: "Tous Niveaux",
    badge: "Certificat Professionnel",
  },
  {
    id: "course-vente-b2b",
    centerId: "school-business-alger",
    centerName: "Algeria Business Academy - Vente B2B",
    centerLocation: "Alger (Sidi Yahia)",
    title: "Excellence Commerciale B2B, Prospection & Négociation Stratégique",
    category: "Commerce & Marketing",
    description: "Perfectionnement des techniques de prospection grands comptes, argumentation persuasive, négociation contractuelle et closing efficace.",
    skills: ["Vente & Négociation B2B", "Relation Client & CRM", "Marketing Digital", "Prospection"],
    duration: "3 semaines",
    mode: "Hybride",
    location: "Alger",
    price: "32 000 DZD",
    level: "Tous Niveaux",
    badge: "Certifiant",
  },
];

// Helper to find the 6 best matching formations for a set of missing skills or job keywords
export function getRecommendedFormations(
  missingSkills: string[],
  jobTitle?: string,
  allCourses: TrainingCourse[] = PRESET_TRAINING_COURSES
): TrainingCourse[] {
  const pool = allCourses.length > 0 ? allCourses : PRESET_TRAINING_COURSES;

  const normalizedMissing = missingSkills.map((s) => s.toLowerCase().trim());
  const normalizedTitle = (jobTitle || "").toLowerCase().trim();

  // Score each course based on overlap with missing skills and job title
  const scored = pool.map((course) => {
    let relevanceScore = 0;
    const courseSkills = (course.skills || []).map((s) => s.toLowerCase());

    for (const missing of normalizedMissing) {
      if (courseSkills.some((cs) => cs.includes(missing) || missing.includes(cs))) {
        relevanceScore += 12;
      }
      if (course.title.toLowerCase().includes(missing) || course.description.toLowerCase().includes(missing)) {
        relevanceScore += 6;
      }
    }

    if (normalizedTitle) {
      const titleTokens = normalizedTitle.split(/[\s,/-]+/).filter((t) => t.length > 2);
      for (const token of titleTokens) {
        if (course.title.toLowerCase().includes(token) || course.category.toLowerCase().includes(token)) {
          relevanceScore += 5;
        }
      }
    }

    return { course, relevanceScore };
  });

  // Sort by highest relevance score
  scored.sort((a, b) => b.relevanceScore - a.relevanceScore);

  // Return the top 6 courses (always suggest 6 formations)
  const top6 = scored.slice(0, 6).map((item) => item.course);
  if (top6.length < 6 && pool.length >= 6) {
    const remaining = pool.filter((c) => !top6.some((t) => t.id === c.id));
    while (top6.length < 6 && remaining.length > 0) {
      top6.push(remaining.shift()!);
    }
  }

  return top6;
}
