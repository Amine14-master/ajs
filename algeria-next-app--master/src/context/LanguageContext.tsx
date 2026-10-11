"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "fr" | "en" | "ar";

export interface Translations {
  [key: string]: {
    fr: string;
    en: string;
    ar: string;
  };
}

export const translations: Translations = {
  // ── Navbar ──
  navHome: { fr: "Accueil", en: "Home", ar: "الرئيسية" },
  navJobs: { fr: "Offres d'emploi", en: "Jobs", ar: "عروض العمل" },
  navCandidate: { fr: "Candidat", en: "Candidate", ar: "المرشح" },
  navRecruiter: { fr: "Recruteur", en: "Recruiter", ar: "الموظِّف" },
  navSchool: { fr: "Espace École", en: "Schools & Institutes", ar: "فضاء المدارس" },
  navLogin: { fr: "Connexion", en: "Sign In", ar: "تسجيل الدخول" },
  navRegister: { fr: "S'inscrire", en: "Register", ar: "إنشاء حساب" },
  navDashboard: { fr: "Mon Espace", en: "Dashboard", ar: "لوحة التحكم" },
  navLogout: { fr: "Déconnexion", en: "Logout", ar: "خروج" },
  brandTagline: { fr: "Le Carrefour de l'Emploi", en: "The Employment Crossroads", ar: "ملتقى التوظيف الوطني" },

  // ── Home Hero ──
  summitBadge: {
    fr: "21ᵉ Édition • Salon National de l'Emploi & de la Formation",
    en: "21st Edition • National Employment & Training Summit",
    ar: "الطبعة 21 • الصالون الوطني للتشغيل والتكوين",
  },
  heroTitle1: {
    fr: "Le Carrefour Stratégique de l'Emploi au",
    en: "The Strategic Crossroads of Employment at",
    ar: "الملتقى الاستراتيجي للتشغيل في",
  },
  heroTitle2: {
    fr: "Algeria Job Summit",
    en: "Algeria Job Summit",
    ar: "ملتقى التوظيف الجزائري",
  },
  heroDesc: {
    fr: "La plateforme nationale qui réunit plus de 480 entreprises leaders, les universités et les centres de formation pour connecter directement les talents algériens aux opportunités d'emploi dans les 58 wilayas.",
    en: "The national platform uniting over 480 leading companies, universities and training centers to directly connect Algerian talents to jobs across all 58 wilayas.",
    ar: "المنصة الوطنية التي تجمع أكثر من 480 شركة رائدة والجامعات ومراكز التكوين لربط الكفاءات الجزائرية مباشرة بفرص العمل عبر 58 ولاية.",
  },
  btnExploreJobs: { fr: "Consulter les Offres d'Emploi", en: "Browse Job Offers", ar: "تصفح عروض العمل" },
  btnRecruiterPortal: { fr: "Espace Recruteurs & Stands", en: "Recruiters & Stands", ar: "فضاء الموظفين والأجنحة" },
  btnCandidatePortal: { fr: "Espace Candidats", en: "Candidates Portal", ar: "فضاء المرشحين" },
  venueCoverage: { fr: "Lieux & Couverture", en: "Location & Coverage", ar: "الموقع والتغطية" },
  venueText: { fr: "Centre des Conventions & 58 Wilayas", en: "Convention Center & 58 Wilayas", ar: "مركز المؤتمرات و58 ولاية" },
  eventFormat: { fr: "Format de l'Événement", en: "Event Format", ar: "صيغة الحدث" },
  eventFormatText: { fr: "Sommet Présentiel & Plateforme 365j/an", en: "In-Person Summit & 365d Platform", ar: "صالون حضوري ومنصة طوال العام" },
  participation: { fr: "Participation", en: "Participation", ar: "المشاركة" },
  freeCandidateBadge: { fr: "Inscription Gratuite Candidats", en: "Free Registration for Candidates", ar: "تسجيل مجاني للمرشحين" },

  // ── Stats ──
  statCandidates: { fr: "Candidats Qualifiés", en: "Qualified Candidates", ar: "مرشحين مسجلين" },
  statJobs: { fr: "Offres d'Emploi Actives", en: "Active Job Offers", ar: "عروض عمل نشطة" },
  statCompanies: { fr: "Entreprises Partenaires", en: "Partner Companies", ar: "شركة ومؤسسة شريكة" },
  statWilayas: { fr: "Wilayas d'Algérie Couvertes", en: "Algerian Wilayas Covered", ar: "ولاية مغطاة" },

  // ── Smart Filters Section ──
  smartFiltersTitle: {
    fr: "Une Manière Intelligente de Dénicher des Offres",
    en: "A Smart Way to Discover Job Offers",
    ar: "طريقة ذكية لاكتشاف عروض العمل",
  },
  smartFiltersSub: {
    fr: "Découvrez des offres d'emploi sélectionnées selon vos critères prioritaires et votre style de vie.",
    en: "Discover job opportunities tailored to your priority criteria and preferred work style.",
    ar: "اكتشف عروض عمل مصنفة بدقة حسب أولوياتك وأسلوب عملك المفضل.",
  },
  seeOpportunities: { fr: "Voir les opportunités", en: "View opportunities", ar: "عرض الفرص" },

  // ── Regions & Functions Section ──
  regionsFunctionsTitle: {
    fr: "Annonces par Région & par Fonction",
    en: "Jobs by Region & by Function",
    ar: "العروض حسب الولاية والتخصص",
  },
  regionsFunctionsSub: {
    fr: "Accédez directement aux offres d'emploi géolocalisées dans votre wilaya ou ciblées par métier.",
    en: "Access jobs directly geo-located in your wilaya or targeted by industry domain.",
    ar: "تصفح العروض المتوفرة في ولايتك أو ابحث حسب مجالك المهني مباشرة.",
  },
  tabByRegion: { fr: "Par Région (Wilayas)", en: "By Region (Wilayas)", ar: "حسب الولاية" },
  tabByFunction: { fr: "Par Métier & Fonction", en: "By Job Function", ar: "حسب التخصص والمهنة" },
  viewAllJobs: { fr: "Voir toutes les offres répertoriées", en: "View all listed job offers", ar: "عرض جميع عروض العمل" },

  // ── Talent Spotlight ──
  talentTitle: { fr: "Laissez les Offres Venir à Vous.", en: "Let Job Offers Come to You.", ar: "دع عروض العمل تأتيك بنفسها." },
  talentDesc: {
    fr: "Créez votre profil sur l'Algeria Job Summit en 2 minutes et déposez votre CV. Notre technologie intelligente analyse vos compétences et présente votre profil directement aux recruteurs en recherche active.",
    en: "Create your Algeria Job Summit profile in 2 minutes and upload your CV. Our smart matching system analyzes your skills and recommends your profile directly to hiring managers.",
    ar: "أنشئ حسابك في ملتقى التوظيف الجزائري في دقيقتين وأودع سيرتك الذاتية. يحلل نظامنا الذكي مهاراتك ويقدم ملفك مباشرة لمسؤولي التوظيف.",
  },
  btnCreateAndStart: { fr: "Créez votre profil et commencez", en: "Create your profile & start", ar: "أنشئ ملفك وابدأ الآن" },
  btnLearnMore: { fr: "En savoir plus", en: "Learn more", ar: "معرفة المزيد" },

  // ── Featured Jobs ──
  featuredJobsTitle: { fr: "Offres d'Emploi à la Une", en: "Featured Job Opportunities", ar: "أحدث عروض العمل المميزة" },
  btnApply: { fr: "Postuler", en: "Apply", ar: "قدّم الآن" },
  viewAll: { fr: "Consulter toutes les offres", en: "View all jobs", ar: "عرض كل العروض" },

  // ── Espace École ──
  schoolHeroBadge: {
    fr: "Espace Établissements & Centres de Formation",
    en: "Educational Institutions & Training Centers",
    ar: "فضاء المؤسسات ومراكز التكوين",
  },
  schoolHeroTitle: {
    fr: "Valorisez vos Formations & Connectez vos Étudiants aux Leaders de l'Économie",
    en: "Showcase Your Courses & Connect Students with Industry Leaders",
    ar: "أبرز برامجك التكوينية واربط طلابك بقادة الاقتصاد",
  },
  schoolHeroDesc: {
    fr: "Universités, écoles supérieures et instituts de formation professionnelle : devenez partenaires de l'Algeria Job Summit pour accélérer l'insertion de vos diplômés et recruter vos futurs apprenants.",
    en: "Universities, business schools and vocational institutes: partner with Algeria Job Summit to boost graduate employment and recruit new learners.",
    ar: "الجامعات والمدارس العليا ومراكز التكوين المهني: شاركوا في ملتقى التوظيف لتسريع إدماج خريجيكم واستقطاب طلاب جدد.",
  },
  btnSchoolRegister: {
    fr: "Référencer mon Établissement / Publier une formation",
    en: "Register Institute / Publish Course",
    ar: "تسجيل مؤسستي / نشر دورة تكوينية",
  },
  btnSchoolCreateAccount: {
    fr: "Créer un compte Établissement",
    en: "Create an Institute Account",
    ar: "إنشاء حساب مؤسسة تكوينية",
  },
  schoolStatPartners: { fr: "Écoles & Instituts Partenaires", en: "Partner Schools & Centers", ar: "مدرسة ومعهد شريك" },
  schoolStatStudents: { fr: "Étudiants & Apprenants Orientés", en: "Students & Learners Guided", ar: "طالب ومتدرب تم توجيههم" },
  schoolStatCompanies: { fr: "Entreprises pour Stages & Emplois", en: "Companies for Internships & Jobs", ar: "شركة للتربصات والتوظيف" },
  schoolStatRate: { fr: "Taux d'Insertion des Diplômés", en: "Graduate Employment Rate", ar: "نسبة توظيف المتخرجين" },
  schoolMissionsBadge: { fr: "Missions & Avantages Établissements", en: "Missions & Institute Benefits", ar: "أهداف ومزايا المؤسسات" },
  schoolAdvTitle: { fr: "Pourquoi Devenir Partenaire de l'AJS ?", en: "Why Partner with AJS?", ar: "لماذا تصبح شريكاً في ملتقى التوظيف الجزائري؟" },
  schoolAdvSub: {
    fr: "Développez l'attractivité de votre centre et assurez à vos étudiants les meilleures opportunités professionnelles.",
    en: "Enhance your center's reputation and provide students with optimal professional opportunities.",
    ar: "عزز جاذبية مركزك ووفر لطلابك أفضل الفرص المهنية والتربصات.",
  },
  schoolAdv1Title: { fr: "Visibilité auprès de 50 000+ Étudiants", en: "Visibility to 50,000+ Students", ar: "ظهور أمام أكثر من 50 ألف طالب" },
  schoolAdv1Desc: {
    fr: "Présentez vos masters, bachelors, bootcamps tech et cursus certifiants auprès d'une audience qualifiée en quête de formation.",
    en: "Showcase your masters, bachelors, tech bootcamps, and certified curricula to a motivated audience seeking education.",
    ar: "اعرض برامج الماستر والليسانس والدورات التقنية أمام جمهور متحمس يبحث عن التكوين.",
  },
  schoolAdv1Badge: { fr: "Notoriété", en: "Brand Awareness", ar: "شهرة وتأثير" },
  schoolAdv2Title: { fr: "Partenariats Écoles-Entreprises (B2B)", en: "School-Company Partnerships (B2B)", ar: "شراكات بين المدارس والشركات (B2B)" },
  schoolAdv2Desc: {
    fr: "Bâtissez des passerelles directes avec les 480+ entreprises recruteuses de l'AJS pour faciliter les stages, PFE et embauches de vos diplômés.",
    en: "Build direct bridges with 480+ hiring companies at AJS to facilitate internships, graduation projects, and employment for your graduates.",
    ar: "ابنِ جسوراً مباشرة مع أكثر من 480 شركة موظفة لتسهيل تربصات ومشاريع تخرج وتوظيف خريجيك.",
  },
  schoolAdv2Badge: { fr: "Insertion Pro", en: "Career Insertion", ar: "إدماج مهني" },
  schoolAdv3Title: { fr: "Stands & Ateliers d'Orientation au Sommet", en: "Stands & Guidance Workshops at Summit", ar: "أجنحة وورشات توجيه في الصالون" },
  schoolAdv3Desc: {
    fr: "Animez des conférences plénières, accueillez les futurs apprenants sur votre stand physique et distribuez vos documentations.",
    en: "Lead keynote sessions, welcome prospective learners at your physical booth, and distribute your program catalogs.",
    ar: "قدّم ندوات توجيهية، واستقبل الطلاب في جناحك الخاص، ووزّع الكتيبات التعريفية لبرامجك.",
  },
  schoolAdv3Badge: { fr: "Événement National", en: "National Event", ar: "حدث وطني" },
  schoolAdv4Title: { fr: "Recrutement Direct d'Apprenants", en: "Direct Learner Enrollment", ar: "استقطاب مباشر للمترشحين للتكوين" },
  schoolAdv4Desc: {
    fr: "Recevez les candidatures et demandes d'information en temps réel grâce à votre interface dédiée avec suivi des inscriptions.",
    en: "Receive applications and inquiries in real-time through your dedicated dashboard with enrollment tracking.",
    ar: "استقبل طلبات التسجيل والاستفسارات لحظياً عبر لوحة تحكم مخصصة لمتابعة المترشحين.",
  },
  schoolAdv4Badge: { fr: "Génération de Leads", en: "Lead Generation", ar: "استقطاب الطلاب" },
  schoolAdv5Title: { fr: "Agrément & Confiance Institutionnelle", en: "Accreditation & Institutional Trust", ar: "الاعتماد والموثوقية الرسمية" },
  schoolAdv5Desc: {
    fr: "Valorisez vos accréditations du Ministère de la Formation Professionnelle ou de l'Enseignement Supérieur.",
    en: "Highlight your accreditations from the Ministry of Vocational Training or Higher Education.",
    ar: "أبرز اعتماداتك الرسمية الصادرة من وزارة التكوين المهني أو وزارة التعليم العالي والبحث العلمي.",
  },
  schoolAdv5Badge: { fr: "Accréditation", en: "Accreditation", ar: "اعتماد رسمي" },
  schoolAdv6Title: { fr: "Veille Métiers & Tendances Marché", en: "Job Market Trends & Intelligence", ar: "رصد احتياجات سوق العمل والمهن" },
  schoolAdv6Desc: {
    fr: "Identifiez les compétences et technologies les plus demandées par les recruteurs algériens pour actualiser vos maquettes pédagogiques.",
    en: "Identify high-demand skills and technologies sought by Algerian recruiters to optimize your educational curricula.",
    ar: "تعرّف على المهارات والتقنيات الأكثر طلباً من مسؤولي التوظيف الجزائريين لتحيين برامجك التعليمية.",
  },
  schoolAdv6Badge: { fr: "Intelligence Marché", en: "Market Intelligence", ar: "مواكبة السوق" },
  schoolPartnersBadge: { fr: "Nos Instituts & Écoles Partenaires", en: "Our Partner Institutes & Schools", ar: "المعاهد والمدارس الشريكة" },
  schoolPartnersTitle: { fr: "Ils Forment les Talents de Demain", en: "They Shape Tomorrow's Talents", ar: "رواد تكوين كفاءات الغد" },
  schoolPartnersSub: {
    fr: "Des universités publiques, écoles privées et centres de formation technique exposent et animent des ateliers à l'AJS.",
    en: "Public universities, private colleges and technical training institutes exhibiting and hosting workshops at AJS.",
    ar: "جامعات حكومية ومدارس خاصة ومراكز تكوين مهني تشارك وتعقد ورشات عمل في الصالون.",
  },
  schoolCtaTag: { fr: "Rejoignez l'Écosystème Éducatif AJS", en: "Join the AJS Educational Ecosystem", ar: "انضم إلى المنظومة التعليمية AJS" },
  schoolCtaTitle: {
    fr: "Donnez un tremplin professionnel à vos apprenants",
    en: "Give a career springboard to your learners",
    ar: "امنح متدربيك انطلاقة مهنية واعدة",
  },
  schoolCtaDesc: {
    fr: "Créez votre compte centre de formation dès aujourd'hui pour publier vos sessions et nouer des partenariats avec les entreprises.",
    en: "Create your training center account today to post courses and build partnerships with enterprises.",
    ar: "أنشئ حساب مركز التكوين الخاص بك اليوم لنشر دوراتك وبناء شراكات مع المؤسسات.",
  },
  btnPublishTraining: { fr: "Publier une formation", en: "Publish a Course", ar: "نشر دورة تكوينية" },
  schoolBtnCreateAccountShort: { fr: "Créer un compte", en: "Create an Account", ar: "إنشاء حساب" },

  // ── Home CTA Section ──
  ctaCandidateTag: { fr: "Candidats & Jeunes Diplômés", en: "Candidates & Graduates", ar: "المرشحون والخريجون" },
  ctaCandidateTitle: { fr: "Prêt à Propulser Votre Carrière ?", en: "Ready to Boost Your Career?", ar: "مستعد للانطلاق في مسارك المهني؟" },
  ctaCandidateDesc: {
    fr: "Rejoignez des milliers de professionnels qui trouvent leur emploi idéal grâce à notre technologie de mise en relation directe.",
    en: "Join thousands of professionals finding their ideal job through direct smart matching.",
    ar: "انضم إلى آلاف المهنيين الذين يجدون وظائفهم المثالية بفضل الربط المباشر والذكي.",
  },
  ctaCandidateBtn: { fr: "Créer mon Compte Candidat", en: "Create Candidate Account", ar: "إنشاء حساب مرشح" },
  ctaRecruiterTag: { fr: "Recruteurs & DRH", en: "Recruiters & HR Directors", ar: "المسؤولون والشركات" },
  ctaRecruiterTitle: { fr: "Vous Recrutez des Talents ?", en: "Are You Hiring Talents?", ar: "هل تبحث عن توظيف كفاءات؟" },
  ctaRecruiterDesc: {
    fr: "Accédez à une base de profils qualifiés, présélectionnés par IA, et rencontrez les meilleurs candidats au salon d'Alger.",
    en: "Access pre-screened talent profiles with AI and meet top candidates at the Algiers summit.",
    ar: "احصل على كفاءات مؤهلة ومفروزة بالذكاء الاصطناعي وقابل أفضل المرشحين بالصالون.",
  },
  ctaRecruiterBtn: { fr: "Espace Recruteur", en: "Recruiter Portal", ar: "فضاء التوظيف" },
  ctaSchoolTag: { fr: "Écoles & Centres de Formation", en: "Schools & Training Centers", ar: "المدارس ومراكز التكوين" },
  ctaSchoolTitle: { fr: "Vous Formez les Talents ?", en: "Do You Train Talents?", ar: "هل تُكوّن كفاءات المستقبل؟" },
  ctaSchoolDesc: {
    fr: "Partagez vos programmes certifiants, recevez les demandes d'inscription ciblées et élargissez votre visibilité nationale.",
    en: "Share your certified programs, receive targeted enrollment requests, and expand your nationwide reach.",
    ar: "انشر برامجك المعتمدة واستقبل طلبات التسجيل ووسّع انتشارك على المستوى الوطني.",
  },
  ctaSchoolBtn: { fr: "Rejoindre en tant que Centre", en: "Join as a Training Center", ar: "انضم كمركز تكوين" },

  // ── Recruiter Page ──
  recruiterBadge: { fr: "Espace Entreprises & Recrutement AJS", en: "AJS Recruiter & Corporate Portal", ar: "فضاء الشركات والتوظيف" },
  recruiterTitle: {
    fr: "Recrutez Vos Futurs Talents avec l'AJS",
    en: "Recruit Your Future Talents with AJS",
    ar: "وظّف كفاءات المستقبل مع ملتقى التوظيف الجزائري",
  },
  recruiterDesc: {
    fr: "Accédez à plus de 50 000 profils qualifiés, présélectionnés par IA, et rencontrez directement les meilleurs candidats au salon d'Alger et sur la plateforme en ligne.",
    en: "Access 50,000+ qualified talents, pre-screened with AI, and meet top candidates at the Algiers summit and online platform.",
    ar: "الوصول إلى أكثر من 50,000 سيرة ذاتية مفروزة بالذكاء الاصطناعي، ومقابلة أفضل الكفاءات في صالون الجزائر وعبر المنصة.",
  },
  btnPublishJob: { fr: "Publier une Offre d'Emploi", en: "Post a Job Offer", ar: "نشر عرض عمل" },
  btnBookStand: { fr: "Réserver un Stand au Sommet", en: "Book a Summit Stand", ar: "حجز جناح في الصالون" },

  // ── Candidate Page ──
  candidateBadge: { fr: "Le Carrefour Carrière & Emploi en Algérie", en: "Algeria Career & Employment Hub", ar: "ملتقى المسار المهني والتوظيف في الجزائر" },
  candidateTitle: {
    fr: "Donnez un Nouvel Élan à Votre Carrière avec Algeria Job Summit",
    en: "Propel Your Career Forward with Algeria Job Summit",
    ar: "انطلق في مسارك المهني مع ملتقى التوظيف الجزائري",
  },
  candidateDesc: {
    fr: "Rejoignez plus de 50 000 candidats et accédez directement aux offres d'emploi exclusives des plus grandes entreprises en Algérie, avec matching intelligent et accès au salon d'Alger.",
    en: "Join 50,000+ candidates and access exclusive jobs from Algeria's top companies with AI matching and summit access.",
    ar: "انضم إلى أكثر من 50 ألف مرشح واستفد مباشرة من عروض العمل الحصرية لأكبر الشركات مع مطابقة ذكية ودخول للصالون.",
  },
  btnCreateCandidateProfile: { fr: "Créer mon Profil Candidat (Gratuit)", en: "Create Candidate Profile (Free)", ar: "إنشاء حساب مرشح (مجاناً)" },
  btnBrowseActiveJobs: { fr: "Consulter les Offres Actives", en: "Browse Active Jobs", ar: "تصفح العروض المتاحة" },

  // ── Search & Filter ──
  searchPlaceholder: {
    fr: "Poste, compétence, mot-clé (ex: Développeur, Commercial, RH...)",
    en: "Job title, skill, keyword (e.g. Developer, Sales, HR...)",
    ar: "المسمى الوظيفي، المهارة، الكلمة المفتاحية (مثال: مطور، مبيعات، محاسبة...)",
  },
  allWilayas: { fr: "Toutes les wilayas", en: "All Wilayas", ar: "كل الولايات" },
  allContracts: { fr: "Tous les contrats", en: "All Contracts", ar: "كل العقود" },
  quickFiltersLabel: { fr: "Filtres rapides :", en: "Quick filters:", ar: "تصفية سريعة:" },
  clearFilters: { fr: "Effacer", en: "Clear", ar: "مسح" },

  // ── Feedback Widget ──
  feedbackBtn: { fr: "Votre avis", en: "Feedback", ar: "رأيك يهمنا" },
  feedbackTitle: { fr: "Donnez votre avis sur l'AJS", en: "Share your feedback on AJS", ar: "شاركنا رأيك حول المنصة" },
  feedbackSub: {
    fr: "Aidez-nous à rendre la plateforme encore plus utile pour vos recherches.",
    en: "Help us make the platform even better for your career and recruitment needs.",
    ar: "ساعدنا في تطوير المنصة لتلبي احتياجاتك في البحث والتوظيف بشكل أفضل.",
  },
  feedbackRating: { fr: "Note globale", en: "Overall rating", ar: "التقييم العام" },
  feedbackMsg: { fr: "Votre message", en: "Your message", ar: "رسالتك" },
  feedbackEmail: { fr: "Email (facultatif)", en: "Email (optional)", ar: "البريد الإلكتروني (اختياري)" },
  feedbackSubmit: { fr: "Envoyer mon avis", en: "Send feedback", ar: "إرسال الرأي" },
  feedbackThanks: { fr: "Merci pour votre retour !", en: "Thank you for your feedback!", ar: "شكراً جزيلاً على تقييمك!" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "fr",
  setLanguage: () => {},
  t: (key) => translations[key]?.fr || String(key),
  isRtl: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("fr");

  useEffect(() => {
    const saved = localStorage.getItem("ajs_language") as Language;
    if (saved && (saved === "fr" || saved === "en" || saved === "ar")) {
      setLanguageState(saved);
      applyHtmlAttributes(saved);
    } else {
      applyHtmlAttributes("fr");
    }
  }, []);

  const applyHtmlAttributes = (lang: Language) => {
    if (typeof document !== "undefined") {
      const html = document.documentElement;
      html.lang = lang;
      html.dir = lang === "ar" ? "rtl" : "ltr";
    }
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("ajs_language", lang);
    }
    applyHtmlAttributes(lang);
  };

  const t = (key: keyof typeof translations): string => {
    const entry = translations[key];
    if (!entry) return String(key);
    return entry[language] || entry.fr || String(key);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRtl: language === "ar",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
