import { Job } from "./types";

export const DEFAULT_JOBS: Job[] = [
  {
    id: "sonatrach-lead-cloud-2026",
    title: "Lead Architecte Cloud AWS / Azure",
    companyName: "Sonatrach Tech Hub",
    companyId: "comp_sonatrach",
    location: "16 - Alger",
    contractType: "CDI",
    sector: "Informatique & Tech",
    salary: "240 000 – 320 000 DZD",
    logoBg: "bg-gradient-to-br from-[#005d90] to-[#0077b6]",
    skills: ["Cloud AWS", "Azure", "DevOps", "Kubernetes", "Terraform", "Architecture"],
    createdAt: Date.now() - 1000 * 60 * 60 * 2, // 2h ago
    description: `Dans le cadre de la transition numérique et de la modernisation des infrastructures critiques du groupe Sonatrach, nous recrutons un Lead Architecte Cloud.

Vos missions :
• Concevoir et orchestrer le déploiement d'architectures hybrides et multi-cloud (AWS / Microsoft Azure).
• Garantir la haute disponibilité, la résilience et la sécurité des données conformément aux exigences nationales.
• Automatiser le provisioning des ressources (IaC avec Terraform / Ansible) et superviser les pipelines CI/CD.
• Accompagner les équipes d'ingénieurs et transférer les compétences techniques clés.

Profil recherché : Diplôme d'ingénieur ou Master en Informatique (Bac+5), minimum 5 ans d'expérience avérée dans des architectures cloud complexes.`,
  },
  {
    id: "cevital-directeur-supply-2026",
    title: "Directeur Supply Chain & Logistique",
    companyName: "Cevital Agro-Industrie",
    companyId: "comp_cevital",
    location: "06 - Béjaïa",
    contractType: "CDI",
    sector: "Industrie & Logistique",
    salary: "190 000 – 260 000 DZD",
    logoBg: "bg-gradient-to-br from-amber-600 to-amber-700",
    skills: ["Supply Chain", "SAP ERP", "Logistique", "Management", "Optimisation des flux"],
    createdAt: Date.now() - 1000 * 60 * 60 * 5, // 5h ago
    description: `Leader de l'agro-industrie en Algérie, Cevital recrute un Directeur Supply Chain pour son pôle industriel de Béjaïa.

Vos missions :
• Superviser l'ensemble de la chaîne logistique : approvisionnement, stockage, gestion de flotte et distribution nationale.
• Piloter les indicateurs de performance (OTIF, taux de rotation, réduction des délais de livraison).
• Optimiser l'utilisation du module SAP MM/SD et piloter la gestion prévisionnelle des flux.
• Encadrer et motiver une équipe pluridisciplinaire de plus de 40 collaborateurs.

Profil recherché : Formation supérieure en Génie Industriel, Logistique ou Management, expérience confirmée de plus de 7 ans dans un environnement industriel exigeant.`,
  },
  {
    id: "djezzy-frontend-react-2026",
    title: "Développeur Frontend (React / Next.js)",
    companyName: "Djezzy Algérie",
    companyId: "comp_djezzy",
    location: "16 - Alger",
    contractType: "CDI",
    sector: "Informatique & Tech",
    salary: "140 000 – 195 000 DZD",
    logoBg: "bg-gradient-to-br from-red-600 to-rose-700",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API", "Git"],
    createdAt: Date.now() - 1000 * 60 * 60 * 8, // 8h ago
    description: `Djezzy, opérateur pionnier de la téléphonie et de la data mobile en Algérie, recherche un Développeur Frontend passionné par l'expérience utilisateur.

Vos missions :
• Développer et maintenir les interfaces web self-care, les applications portail et les interfaces internes sous Next.js et React.
• Intégrer des maquettes responsives haute fidélité (Figma) en garantissant performance, accessibilité et fluidité d'animation.
• Collaborer étroitement avec les équipes UI/UX, produit et ingénieurs Backend.
• Rédiger du code TypeScript rigoureux, maintenable et testé.

Profil recherché : Bac+3 à Bac+5 en Informatique, 2 ans d'expérience minimum sur React et l'écosystème web moderne.`,
  },
  {
    id: "ooredoo-ingenieur-5g-2026",
    title: "Ingénieur Télécom & Réseaux 5G",
    companyName: "Ooredoo Algérie",
    companyId: "comp_ooredoo",
    location: "31 - Oran",
    contractType: "CDI",
    sector: "Télécoms",
    salary: "160 000 – 220 000 DZD",
    logoBg: "bg-gradient-to-br from-red-500 to-amber-600",
    skills: ["5G / 4G LTE", "Réseaux Télécom", "Fibre Optique", "Cisco", "QoS Radio"],
    createdAt: Date.now() - 1000 * 60 * 60 * 12,
    description: `Pour accompagner le déploiement des nouvelles technologies réseaux dans la région Ouest, Ooredoo Algérie recrute un Ingénieur Télécom.

Vos missions :
• Planifier, déployer et optimiser les stations de base et les liaisons faisceaux hertziens / fibre optique.
• Surveiller les KPI de qualité de service (QoS) et résoudre les incidents réseau critiques.
• Participer aux tests d'interopérabilité et de montée en charge pour les infrastructures 5G.

Profil recherché : Diplôme d'ingénieur d'État en Télécommunications ou Électronique, avec au moins 3 ans d'expérience en ingénierie radio ou transmission.`,
  },
  {
    id: "yassir-senior-backend-2026",
    title: "Senior Backend Engineer (Node.js / Go)",
    companyName: "Yassir Algérie",
    companyId: "comp_yassir",
    location: "Remote",
    contractType: "CDI",
    sector: "Informatique & Tech",
    salary: "210 000 – 290 000 DZD",
    logoBg: "bg-gradient-to-br from-purple-600 to-indigo-700",
    skills: ["Go", "Node.js", "Microservices", "PostgreSQL", "Redis", "Kafka"],
    createdAt: Date.now() - 1000 * 60 * 60 * 18,
    description: `Super-App leader en Afrique du Nord dans les services de mobilité et de livraison à la demande, Yassir recherche un Senior Backend Engineer.

Vos missions :
• Concevoir et implémenter des microservices en Go et Node.js capables de supporter des millions de requêtes par jour.
• Optimiser les temps de réponse de nos API et gérer la haute concurrence en temps réel.
• Définir et maintenir les schémas de bases de données distribuées (PostgreSQL, Redis, Kafka).
• Travail en environnement agile avec opportunité de télétravail complet ou hybride.

Profil recherché : Expérience significative de 4 ans minimum sur des architectures backend distribuées à forte volumétrie.`,
  },
  {
    id: "bnp-analyste-credit-2026",
    title: "Analyste Crédit & Risques Entreprises",
    companyName: "BNP Paribas El Djazaïr",
    companyId: "comp_bnp",
    location: "16 - Alger",
    contractType: "CDI",
    sector: "Finance & Audit",
    salary: "135 000 – 180 000 DZD",
    logoBg: "bg-gradient-to-br from-emerald-600 to-teal-700",
    skills: ["Analyse Financière", "Risque Crédit", "Audit", "Comptabilité", "Droit Bancaire"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
    description: `BNP Paribas El Djazaïr recrute un Analyste Crédit Entreprises au sein de sa Direction des Risques d'Alger.

Vos missions :
• Analyser les états financiers, la solvabilité et les plans d'affaires des PME et grandes entreprises demandeuses de financements.
• Rédiger les notes de synthèse de crédit et formuler un avis argumenté aux comités de crédit.
• Assurer la veille sur la réglementation bancaire algérienne édictée par la Banque d'Algérie.

Profil recherché : Master / Bac+5 en Finance, Comptabilité ou Économie, 3 ans d'expérience dans une institution financière ou un cabinet d'audit.`,
  },
  {
    id: "slb-forage-engineer-2026",
    title: "Ingénieur Opérations Forage & Puits",
    companyName: "Schlumberger (SLB)",
    companyId: "comp_slb",
    location: "30 - Ouargla",
    contractType: "CDI",
    sector: "Énergie & Pétrole",
    salary: "260 000 – 360 000 DZD",
    logoBg: "bg-gradient-to-br from-blue-700 to-slate-900",
    skills: ["Forage", "Directional Drilling", "QHSE", "Well Engineering", "Anglais Pro"],
    createdAt: Date.now() - 1000 * 60 * 60 * 30,
    description: `SLB, leader mondial des services parapétroliers, recrute un Ingénieur Forage pour ses opérations de forage à Hassi Messaoud.

Vos missions :
• Superviser l'exécution technique des opérations de forage dirigé et de mesure en temps réel (MWD/LWD).
• Respecter scrupuleusement les protocoles stricts de sécurité QHSE sur chantier.
• Collaborer avec les compagnies pétrolières partenaires pour optimiser la trajectoire et l'intégrité des puits.
• Régime de travail en rotation 4x4 (4 semaines sur site / 4 semaines de repos).

Profil recherché : Diplôme d'ingénieur en Forage, Pétrole ou Mécanique, maîtrise professionnelle de l'anglais indispensable.`,
  },
  {
    id: "sanofi-delegue-medical-2026",
    title: "Délégué Médical Hospitalier",
    companyName: "Sanofi Algérie",
    companyId: "comp_sanofi",
    location: "25 - Constantine",
    contractType: "CDI",
    sector: "Santé & Pharma",
    salary: "115 000 – 160 000 DZD",
    logoBg: "bg-gradient-to-br from-cyan-600 to-blue-700",
    skills: ["Visite Médicale", "Pharmacologie", "Négociation", "Communication", "Relation CHU"],
    createdAt: Date.now() - 1000 * 60 * 60 * 36,
    description: `Sanofi Algérie renforce son équipe de promotion médicale dans l'Est du pays.

Vos missions :
• Présenter les solutions thérapeutiques et les innovations scientifiques du laboratoire auprès des professionnels de santé hospitaliers (médecins spécialistes, pharmaciens).
• Organiser et animer des tables rondes médicales et des réunions d'information scientifique.
• Assurer le suivi et le reporting de l'activité sur le secteur géographique assigné.

Profil recherché : Diplôme en Médecine, Pharmacie, Biologie ou Médecine Vétérinaire, permis de conduire et mobilité régionale requis.`,
  },
  {
    id: "cosider-conducteur-travaux-2026",
    title: "Conducteur de Travaux BTP & Génie Civil",
    companyName: "Cosider Travaux Publics",
    companyId: "comp_cosider",
    location: "09 - Blida",
    contractType: "CDI",
    sector: "BTP & Construction",
    salary: "125 000 – 175 000 DZD",
    logoBg: "bg-gradient-to-br from-orange-600 to-amber-700",
    skills: ["Génie Civil", "AutoCAD", "Gestion de Chantier", "Métré", "Normes BTP"],
    createdAt: Date.now() - 1000 * 60 * 60 * 42,
    description: `Acteur majeur de la construction en Algérie, Cosider recrute un Conducteur de Travaux pour des chantiers d'infrastructures routières et d'ouvrages d'art.

Vos missions :
• Planifier et coordonner les travaux sur le terrain, affecter les ressources matérielles et humaines.
• Veiller à la stricte application des plans d'exécution et au respect du cahier des charges.
• Assurer le suivi budgétaire du chantier et rédiger les comptes rendus hebdomadaires.

Profil recherché : Ingénieur d'État en Génie Civil ou Travaux Publics, 3 ans d'expérience de terrain minimum.`,
  },
  {
    id: "biopharm-qualite-2026",
    title: "Responsable Contrôle & Assurance Qualité",
    companyName: "Biopharm Laboratoires",
    companyId: "comp_biopharm",
    location: "16 - Alger",
    contractType: "CDI",
    sector: "Santé & Pharma",
    salary: "145 000 – 195 000 DZD",
    logoBg: "bg-gradient-to-br from-teal-600 to-emerald-700",
    skills: ["BPF / GMP", "Contrôle Qualité", "Chimie Analytique", "Audit Qualité", "Normes Pharma"],
    createdAt: Date.now() - 1000 * 60 * 60 * 48,
    description: `Biopharm, fleuron de l'industrie pharmaceutique en Algérie, recherche son Responsable Contrôle & Assurance Qualité pour son unité de production.

Vos missions :
• Superviser les laboratoires de contrôle physico-chimique et microbiologique.
• Veiller au strict respect des Bonnes Pratiques de Fabrication (BPF / GMP) et valider les dossiers de lots.
• Piloter les audits internes et préparer les inspections réglementaires des autorités de santé.

Profil recherché : Pharmacien industriel ou diplômé d'un Master en Chimie Analytique / Contrôle Qualité, 4 ans d'expérience en industrie pharmaceutique.`,
  },
  {
    id: "condor-r-d-embarque-2026",
    title: "Ingénieur R&D Systèmes Embarqués & IoT",
    companyName: "Condor Electronics",
    companyId: "comp_condor",
    location: "34 - Bordj Bou Arreridj",
    contractType: "CDI",
    sector: "Industrie & Électronique",
    salary: "135 000 – 185 000 DZD",
    logoBg: "bg-gradient-to-br from-indigo-600 to-blue-700",
    skills: ["C/C++", "Électronique", "Systèmes Embarqués", "Microcontrôleurs", "IoT"],
    createdAt: Date.now() - 1000 * 60 * 60 * 54,
    description: `Pour son centre d'innovation et de R&D à Bordj Bou Arreridj, Condor recrute un Ingénieur Systèmes Embarqués.

Vos missions :
• Développer le firmware temps réel en C/C++ sur microcontrôleurs ARM pour les futurs appareils connectés.
• Participer au routage et au prototypage des circuits imprimés (PCB).
• Effectuer les bancs d'essais thermiques et électromagnétiques avant industrialisation.

Profil recherché : Ingénieur en Électronique ou Génie Informatique avec de solides compétences en bas-niveau et électronique appliquée.`,
  },
  {
    id: "stage-dev-web-2026",
    title: "Stage Pré-Embauche : Développeur Web & Mobile",
    companyName: "Startup Studio Algeria",
    companyId: "comp_startup_studio",
    location: "16 - Alger",
    contractType: "Stage",
    sector: "Informatique & Tech",
    salary: "50 000 – 65 000 DZD (Indemnité)",
    logoBg: "bg-gradient-to-br from-amber-500 to-rose-600",
    skills: ["JavaScript", "React", "Node.js", "Git", "Figma"],
    createdAt: Date.now() - 1000 * 60 * 60 * 60,
    description: `Opportunité idéale pour les jeunes diplômés universitaires et élèves ingénieurs algériens souhaitant intégrer un écosystème startup dynamique.

Vos missions :
• Contribuer au développement de nouvelles fonctionnalités sur nos plateformes web et mobiles.
• Participer aux revues de code et aux rituels agiles (Scrum).
• Possibilité d'embauche directe en CDI à l'issue des 6 mois de stage.

Profil recherché : Étudiant(e) en fin d'études ou jeune diplômé(e) motivé(e), curieux(se) et autonome.`,
  },
  {
    id: "freelance-uiux-2026",
    title: "Designer UI/UX & Design System (Freelance)",
    companyName: "Agence Digitale DZ",
    companyId: "comp_agence_dz",
    location: "Remote",
    contractType: "Freelance",
    sector: "Informatique & Tech",
    salary: "Selon mission (TJM 18 000 DZD)",
    logoBg: "bg-gradient-to-br from-pink-600 to-purple-700",
    skills: ["Figma", "UI/UX", "Design System", "Prototypage", "Wireframing"],
    createdAt: Date.now() - 1000 * 60 * 60 * 66,
    description: `Mission freelance 100% en télétravail pour un Designer UI/UX expérimenté.

Vos missions :
• Créer des parcours utilisateurs intuitifs et des interfaces web & mobiles professionnelles sur Figma.
• Construire et maintenir un design system réutilisable avec tokens de couleurs et composants documentés.
• Livrer des spécifications claires pour les équipes de développement frontend.

Profil recherché : Solide portfolio de projets digitaux récents, maîtrise avancée de Figma et des principes ergonomiques.`,
  },
];

