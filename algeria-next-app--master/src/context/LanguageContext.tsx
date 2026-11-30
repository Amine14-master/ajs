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
  navSchool: { fr: "Formations", en: "Training", ar: "التكوين" },
  navLogin: { fr: "Connexion", en: "Sign In", ar: "تسجيل الدخول" },
  navRegister: { fr: "S'inscrire", en: "Register", ar: "إنشاء حساب" },
  navDashboard: { fr: "Mon Espace", en: "Dashboard", ar: "لوحة التحكم" },
  navLogout: { fr: "Déconnexion", en: "Logout", ar: "خروج" },
  brandTagline: { fr: "Emploi & Recrutement", en: "Jobs & Recruitment", ar: "التوظيف وعروض العمل" },

  // ── Home Hero ──
  summitBadge: {
    fr: "Plateforme Nationale de Recrutement",
    en: "National Recruitment Platform",
    ar: "المنصة الوطنية للتوظيف",
  },
  heroTitle1: {
    fr: "Trouvez votre prochain emploi sur",
    en: "Find your next job on",
    ar: "اعثر على وظيفتك القادمة عبر",
  },
  heroTitle2: {
    fr: "AJS Talents",
    en: "AJS Talents",
    ar: "AJS Talents",
  },
  heroDesc: {
    fr: "La plateforme dédiée au recrutement et à la recherche d'emploi en Algérie : connectez votre profil à plus de 480 entreprises qui recrutent dans les 58 wilayas.",
    en: "The dedicated recruitment and job search platform in Algeria: connect your profile to over 480 hiring companies across all 58 wilayas.",
    ar: "المنصة المخصصة للتوظيف والبحث عن عمل في الجزائر: اربط ملفك بأكثر من 480 شركة توظف عبر 58 ولاية.",
  },
  btnExploreJobs: { fr: "Consulter les Offres d'Emploi", en: "Browse Job Offers", ar: "تصفح عروض العمل" },
  btnRecruiterPortal: { fr: "Espace Recruteurs", en: "Recruiter Portal", ar: "فضاء الموظفين" },
  btnCandidatePortal: { fr: "Espace Candidats", en: "Candidates Portal", ar: "فضاء المرشحين" },
  venueCoverage: { fr: "Couverture Nationale", en: "National Coverage", ar: "التغطية الوطنية" },
  venueText: { fr: "58 Wilayas & Télétravail", en: "58 Wilayas & Remote", ar: "58 ولاية والعمل عن بعد" },
  eventFormat: { fr: "Disponibilité", en: "Availability", ar: "التوافر" },
  eventFormatText: { fr: "Plateforme de Recrutement 24/7", en: "24/7 Recruitment Platform", ar: "منصة توظيف متاحة 24/7" },
  participation: { fr: "Accès", en: "Access", ar: "الدخول" },
  freeCandidateBadge: { fr: "Inscription Gratuite Candidats", en: "Free Registration for Candidates", ar: "تسجيل مجاني للمرشحين" },

  // ── Stats ──
  statCandidates: { fr: "Candidats Qualifiés", en: "Qualified Candidates", ar: "مرشحين مسجلين" },
  statJobs: { fr: "Offres d'Emploi Actives", en: "Active Job Offers", ar: "عروض عمل نشطة" },
  statCompanies: { fr: "Entreprises qui Recrutent", en: "Hiring Companies", ar: "شركة توظف" },
  statWilayas: { fr: "Wilayas Couvertes", en: "Wilayas Covered", ar: "ولاية مغطاة" },

  // ── Smart Filters Section ──
  smartFiltersTitle: {
    fr: "Une Manière Simple et Intelligente de Trouver un Emploi",
    en: "A Simple and Smart Way to Find a Job",
    ar: "طريقة ذكية وبسيطة لاكتشاف عروض العمل",
  },
  smartFiltersSub: {
    fr: "Découvrez des offres d'emploi sélectionnées selon vos critères prioritaires et votre mode de travail.",
    en: "Discover job opportunities tailored to your priority criteria and preferred work style.",
    ar: "اكتشف عروض عمل مصنفة بدقة حسب أولوياتك وأسلوب عملك المفضل.",
  },
  seeOpportunities: { fr: "Voir les opportunités", en: "View opportunities", ar: "عرض الفرص" },

  // ── Regions & Functions Section ──
  regionsFunctionsTitle: {
    fr: "Annonces par Wilaya & par Métier",
    en: "Jobs by Wilaya & by Function",
    ar: "العروض حسب الولاية والتخصص",
  },
  regionsFunctionsSub: {
    fr: "Accédez directement aux offres d'emploi disponibles dans votre wilaya ou ciblées par domaine.",
    en: "Access jobs directly located in your wilaya or targeted by industry domain.",
    ar: "تصفح العروض المتوفرة في ولايتك أو ابحث حسب مجالك المهني مباشرة.",
  },
  tabByRegion: { fr: "Par Wilaya", en: "By Wilaya", ar: "حسب الولاية" },
  tabByFunction: { fr: "Par Métier & Fonction", en: "By Job Function", ar: "حسب التخصص والمهنة" },
  viewAllJobs: { fr: "Voir toutes les offres", en: "View all job offers", ar: "عرض جميع عروض العمل" },

  // ── Talent Spotlight ──
  talentTitle: { fr: "Laissez les Offres Venir à Vous.", en: "Let Job Offers Come to You.", ar: "دع عروض العمل تأتيك بنفسها." },
  talentDesc: {
    fr: "Créez votre profil sur AJS Talents en 2 minutes et déposez votre CV. Notre système analyse vos compétences et présente votre profil directement aux recruteurs en recherche active.",
    en: "Create your AJS Talents profile in 2 minutes and upload your CV. Our smart matching system analyzes your skills and recommends your profile directly to hiring managers.",
    ar: "أنشئ حسابك في AJS Talents في دقيقتين وأودع سيرتك الذاتية. يحلل نظامنا الذكي مهاراتك ويقدم ملفك مباشرة لمسؤولي التوظيف.",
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
    fr: "Valorisez vos Formations & Connectez vos Diplômés aux Recruteurs",
    en: "Showcase Your Courses & Connect Graduates with Employers",
    ar: "أبرز برامجك التكوينية واربط خريجيك بالشركات الموظفة",
  },
  schoolHeroDesc: {
    fr: "Universités, écoles supérieures et instituts de formation professionnelle : publiez vos cursus sur AJS Talents pour accélérer l'insertion professionnelle de vos diplômés et attirer de nouveaux apprenants.",
    en: "Universities, business schools and vocational institutes: publish your programs on AJS Talents to boost graduate employment and attract new learners.",
    ar: "الجامعات والمدارس العليا ومراكز التكوين المهني: انشروا برامجكم على AJS Talents لتسريع إدماج خريجيكم واستقطاب متدربين جدد.",
  },
  btnSchoolRegister: {
    fr: "Publier une formation",
    en: "Publish a Course",
    ar: "نشر دورة تكوينية",
  },
  btnSchoolCreateAccount: {
    fr: "Créer un compte Établissement",
    en: "Create an Institute Account",
    ar: "إنشاء حساب مؤسسة تكوينية",
  },
  schoolStatPartners: { fr: "Écoles & Instituts Partenaires", en: "Partner Schools & Centers", ar: "مدرسة ومعهد شريك" },
  schoolStatStudents: { fr: "Apprenants Orientés", en: "Learners Guided", ar: "متدرب تم توجيهه" },
  schoolStatCompanies: { fr: "Entreprises Recruteuses", en: "Hiring Companies", ar: "شركة موظفة" },
  schoolStatRate: { fr: "Taux d'Insertion des Diplômés", en: "Graduate Employment Rate", ar: "نسبة توظيف المتخرجين" },
  schoolMissionsBadge: { fr: "Avantages Établissements", en: "Institute Benefits", ar: "مزايا المؤسسات" },
  schoolAdvTitle: { fr: "Pourquoi Publier vos Formations sur AJS Talents ?", en: "Why Publish Your Courses on AJS Talents?", ar: "لماذا تنشر برامجك على AJS Talents؟" },
  schoolAdvSub: {
    fr: "Développez la visibilité de votre centre en ligne et facilitez l'accès de vos étudiants aux offres d'emploi.",
    en: "Expand your center's online visibility and connect your students directly with job opportunities.",
    ar: "عزز حضور مركزك الإلكتروني وسهّل وصول طلابك إلى فرص العمل.",
  },
  schoolAdv1Title: { fr: "Visibilité auprès de 50 000+ Candidats", en: "Visibility to 50,000+ Candidates", ar: "ظهور أمام أكثر من 50 ألف مرشح" },
  schoolAdv1Desc: {
    fr: "Présentez vos masters, bachelors, bootcamps tech et cursus certifiants auprès de candidats en quête de montée en compétences.",
    en: "Showcase your masters, bachelors, tech bootcamps, and certified curricula to candidates seeking career growth.",
    ar: "اعرض برامج الماستر والليسانس والدورات التقنية أمام جمهور يبحث عن تطوير مهاراته.",
  },
  schoolAdv1Badge: { fr: "Notoriété", en: "Visibility", ar: "انتشار" },
  schoolAdv2Title: { fr: "Passerelles Écoles-Entreprises", en: "School-Employer Bridges", ar: "جسور بين المدارس والشركات" },
  schoolAdv2Desc: {
    fr: "Reliez vos formations aux compétences recherchées par plus de 480 entreprises recruteuses pour faciliter stages et embauches.",
    en: "Align your courses with skills sought by 480+ hiring companies to facilitate internships and placements.",
    ar: "اربط برامجك بالمهارات المطلوبة لدى أكثر من 480 شركة موظفة لتسهيل التربصات والتوظيف.",
  },
  schoolAdv2Badge: { fr: "Insertion Pro", en: "Career Insertion", ar: "إدماج مهني" },
  schoolAdv3Title: { fr: "Recommandation IA sur les Offres", en: "AI Course Recommendations", ar: "توصية ذكية بالدورات" },
  schoolAdv3Desc: {
    fr: "Lorsque des candidats postulent à un emploi, notre IA leur recommande automatiquement vos formations complémentaires.",
    en: "When candidates apply for jobs, our AI automatically recommends your relevant upskilling courses.",
    ar: "عند تقديم المرشحين على الوظائف، يقترح نظامنا الذكي دوراتكم المناسبة لتقوية ملفاتهم.",
  },
  schoolAdv3Badge: { fr: "Matching IA", en: "AI Matching", ar: "مطابقة ذكية" },
  schoolAdv4Title: { fr: "Gestion Directe des Inscriptions", en: "Direct Enrollment Management", ar: "استقطاب مباشر للمتدربين" },
  schoolAdv4Desc: {
    fr: "Recevez les demandes d'information et d'inscription en temps réel depuis votre tableau de bord dédié.",
    en: "Receive course applications and inquiries in real time through your dedicated dashboard.",
    ar: "استقبل طلبات التسجيل والاستفسارات لحظياً عبر لوحة تحكم مخصصة.",
  },
  schoolAdv4Badge: { fr: "Suivi Temps Réel", en: "Real-Time Leads", ar: "متابعة فورية" },
  schoolAdv5Title: { fr: "Agrément & Confiance", en: "Accreditation & Trust", ar: "الاعتماد والموثوقية" },
  schoolAdv5Desc: {
    fr: "Mettez en avant vos accréditations officielles auprès des candidats et des directions RH.",
    en: "Highlight your official accreditations to both candidates and corporate HR teams.",
    ar: "أبرز اعتماداتك الرسمية أمام المرشحين وإدارات الموارد البشرية.",
  },
  schoolAdv5Badge: { fr: "Accréditation", en: "Accreditation", ar: "اعتماد رسمي" },
  schoolAdv6Title: { fr: "Analyse des Compétences Demandées", en: "Job Market Skills Insights", ar: "رصد المهارات المطلوبة" },
  schoolAdv6Desc: {
    fr: "Identifiez les compétences les plus recherchées par les recruteurs algériens pour adapter vos programmes.",
    en: "Identify high-demand skills sought by Algerian recruiters to keep your curricula aligned.",
    ar: "تعرّف على المهارات والتقنيات الأكثر طلباً في سوق العمل لتحيين برامجك التكوينية.",
  },
  schoolAdv6Badge: { fr: "Tendances Marché", en: "Market Trends", ar: "اتجاهات السوق" },
  schoolPartnersBadge: { fr: "Nos Instituts & Écoles Partenaires", en: "Our Partner Institutes & Schools", ar: "المعاهد والمدارس الشريكة" },
  schoolPartnersTitle: { fr: "Ils Forment les Talents de Demain", en: "They Shape Tomorrow's Talents", ar: "رواد تكوين كفاءات الغد" },
  schoolPartnersSub: {
    fr: "Universités, écoles privées et centres de formation technique proposent leurs cursus certifiants sur AJS Talents.",
    en: "Universities, private colleges and technical training institutes list their certified courses on AJS Talents.",
    ar: "جامعات ومدارس خاصة ومراكز تكوين مهني تقدم برامجها المعتمدة على منصة AJS Talents.",
  },
  schoolCtaTag: { fr: "Espace Formation AJS Talents", en: "AJS Talents Training Hub", ar: "فضاء التكوين AJS Talents" },
  schoolCtaTitle: {
    fr: "Donnez un tremplin professionnel à vos apprenants",
    en: "Give a career springboard to your learners",
    ar: "امنح متدربيك انطلاقة مهنية واعدة",
  },
  schoolCtaDesc: {
    fr: "Créez votre compte centre de formation dès aujourd'hui pour publier vos sessions en ligne et accompagner vos diplômés vers l'emploi.",
    en: "Create your training center account today to publish your courses online and connect graduates to jobs.",
    ar: "أنشئ حساب مركز التكوين الخاص بك اليوم لنشر دوراتك ومرافقة خريجيك نحو التوظيف.",
  },
  btnPublishTraining: { fr: "Publier une formation", en: "Publish a Course", ar: "نشر دورة تكوينية" },
  schoolBtnCreateAccountShort: { fr: "Créer un compte", en: "Create an Account", ar: "إنشاء حساب" },

  // ── Home CTA Section ──
  ctaCandidateTag: { fr: "Candidats & Jeunes Diplômés", en: "Candidates & Graduates", ar: "المرشحون والخريجون" },
  ctaCandidateTitle: { fr: "Prêt à Propulser Votre Carrière ?", en: "Ready to Boost Your Career?", ar: "مستعد للانطلاق في مسارك المهني؟" },
  ctaCandidateDesc: {
    fr: "Rejoignez des milliers de professionnels qui trouvent leur emploi idéal grâce à notre matching intelligent et la candidature en 1 clic.",
    en: "Join thousands of professionals finding their ideal job through smart matching and 1-click applications.",
    ar: "انضم إلى آلاف المهنيين الذين يجدون وظائفهم المثالية بفضل المطابقة الذكية والتقديم بنقرة واحدة.",
  },
  ctaCandidateBtn: { fr: "Créer mon Compte Candidat", en: "Create Candidate Account", ar: "إنشاء حساب مرشح" },
  ctaRecruiterTag: { fr: "Recruteurs & DRH", en: "Recruiters & HR Directors", ar: "المسؤولون والشركات" },
  ctaRecruiterTitle: { fr: "Vous Recrutez des Talents ?", en: "Are You Hiring Talents?", ar: "هل تبحث عن توظيف كفاءات؟" },
  ctaRecruiterDesc: {
    fr: "Accédez à une base de profils qualifiés, présélectionnés par IA, et gérez vos recrutements en ligne simplement.",
    en: "Access pre-screened talent profiles with AI and manage your recruitment pipeline online.",
    ar: "احصل على كفاءات مؤهلة ومفروزة بالذكاء الاصطناعي وأدر عمليات التوظيف بسهولة.",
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
  recruiterBadge: { fr: "Espace Entreprises & Recrutement", en: "Corporate & Recruitment Portal", ar: "فضاء الشركات والتوظيف" },
  recruiterTitle: {
    fr: "Recrutez Vos Futurs Talents sur AJS Talents",
    en: "Recruit Your Future Talents on AJS Talents",
    ar: "وظّف كفاءات المستقبل عبر AJS Talents",
  },
  recruiterDesc: {
    fr: "Accédez à plus de 50 000 profils qualifiés, présélectionnés par IA, diffusez vos offres et gérez vos entretiens directement en ligne.",
    en: "Access 50,000+ qualified talents, pre-screened with AI, publish job offers, and manage interviews online.",
    ar: "الوصول إلى أكثر من 50,000 سيرة ذاتية مفروزة بالذكاء الاصطناعي، ونشر عروض العمل وإدارة المقابلات عبر المنصة.",
  },
  btnPublishJob: { fr: "Publier une Offre d'Emploi", en: "Post a Job Offer", ar: "نشر عرض عمل" },
  btnBookStand: { fr: "Découvrir la CVthèque", en: "Explore Talent Pool", ar: "استكشاف قاعدة السير الذاتية" },

  // ── Candidate Page ──
  candidateBadge: { fr: "Plateforme Carrière & Emploi en Algérie", en: "Algeria Career & Employment Hub", ar: "منصة المسار المهني والتوظيف في الجزائر" },
  candidateTitle: {
    fr: "Donnez un Nouvel Élan à Votre Carrière avec AJS Talents",
    en: "Propel Your Career Forward with AJS Talents",
    ar: "انطلق في مسارك المهني مع AJS Talents",
  },
  candidateDesc: {
    fr: "Rejoignez plus de 50 000 candidats et postulez directement aux offres d'emploi des plus grandes entreprises en Algérie, avec matching intelligent et CV ATS gratuit.",
    en: "Join 50,000+ candidates and apply directly to jobs from Algeria's top companies with AI matching and free ATS CV builder.",
    ar: "انضم إلى أكثر من 50 ألف مرشح وقدّم مباشرة على عروض العمل لأكبر الشركات في الجزائر مع مطابقة ذكية وسيرة ذاتية ATS.",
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
  feedbackTitle: { fr: "Donnez votre avis sur AJS Talents", en: "Share your feedback on AJS Talents", ar: "شاركنا رأيك حول AJS Talents" },
  feedbackSub: {
    fr: "Aidez-nous à rendre la plateforme encore plus utile pour vos recherches d'emploi et recrutements.",
    en: "Help us make the platform even better for your job search and recruitment needs.",
    ar: "ساعدنا في تطوير المنصة لتلبي احتياجاتك في البحث عن عمل والتوظيف بشكل أفضل.",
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
