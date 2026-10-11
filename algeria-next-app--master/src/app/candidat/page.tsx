"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export default function CandidatLandingPage() {
  const { t, isRtl } = useLanguage();

  const benefits = [
    {
      icon: "bolt",
      title: "Postulez en 1 Clic à des Offres Vérifiées",
      desc: "Fini les formulaires interminables. Renseignez vos compétences une seule fois et postulez instantanément aux offres des entreprises leaders en Algérie.",
      tag: "Rapidité Maximale",
      color: "from-amber-500 to-orange-600",
    },
    {
      icon: "psychology",
      title: "Matching Intelligent par Intelligence Artificielle",
      desc: "Notre IA analyse votre profil et vous suggère automatiquement les postes en CDI, CDD ou stage qui correspondent à vos aspirations et à votre wilaya.",
      tag: "Technologie IA",
      color: "from-blue-600 to-cyan-600",
    },
    {
      icon: "visibility",
      title: "Visibilité Directe auprès des DRH",
      desc: "Votre profil intègre la CVthèque officielle de l'AJS, consultée quotidiennement par plus de 480 recruteurs vérifiés (Sonatrach, Cevital, Ooredoo, BNP...).",
      tag: "Opportunités Exclusives",
      color: "from-[#14648e] to-[#2196c8]",
    },
    {
      icon: "qr_code_scanner",
      title: "Accès Privilégié au Sommet Physique",
      desc: "Obtenez votre badge numérique pour accéder aux journées de job-dating en présentiel à Alger et passez des entretiens express en face-à-face.",
      tag: "Salon National",
      color: "from-purple-600 to-indigo-600",
    },
    {
      icon: "school",
      title: "Formations & Certifications Professionnelles",
      desc: "Profitez des offres d'écoles et centres partenaires pour monter en compétences et obtenir des certifications reconnues par les entreprises.",
      tag: "Montée en Compétences",
      color: "from-rose-500 to-red-600",
    },
    {
      icon: "lock_reset",
      title: "100% Gratuit & Respect de vos Données",
      desc: "L'accès à la plateforme, la création de profil et la postulation aux offres sont entièrement gratuits pour tous les candidats en Algérie.",
      tag: "Accès Libre",
      color: "from-sky-500 to-blue-600",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Créez votre Profil Candidat",
      desc: "Renseignez vos informations de base, vos coordonnées et votre wilaya en moins de 2 minutes.",
      icon: "person_add",
    },
    {
      step: "02",
      title: "Complétez votre Expérience & CV",
      desc: "Ajoutez vos compétences, diplômes et domaine d'activité pour activer le matching par IA.",
      icon: "description",
    },
    {
      step: "03",
      title: "Postulez & Décrochez vos Entretiens",
      desc: "Parcourez les offres ciblées, postulez en 1 clic et suivez vos candidatures en direct.",
      icon: "handshake",
    },
  ];

  const sectors = [
    { name: "IT & Développement Web", count: "340+ postes", icon: "computer" },
    { name: "Ingénierie & BTP", count: "285+ postes", icon: "architecture" },
    { name: "Énergie, Pétrole & Gaz", count: "190+ postes", icon: "propane" },
    { name: "Commerce & Marketing", count: "210+ postes", icon: "campaign" },
    { name: "Finance & Comptabilité", count: "165+ postes", icon: "account_balance" },
    { name: "Santé & Industrie Pharma", count: "140+ postes", icon: "health_and_safety" },
    { name: "Logistique & Transport", count: "120+ postes", icon: "local_shipping" },
    { name: "Télécom & Réseaux", count: "115+ postes", icon: "cell_tower" },
  ];

  const testimonials = [
    {
      name: "Amina Belkacem",
      role: "Développeuse Frontend (Alger)",
      text: "Grâce à l'Algeria Job Summit, j'ai postulé à 3 offres et décroché 2 entretiens en moins de 5 jours. Aujourd'hui en CDI dans une grande entreprise tech !",
      avatarBg: "bg-blue-600",
    },
    {
      name: "Karim Mansouri",
      role: "Ingénieur Mécanique (Oran)",
      text: "La plateforme est ultra claire et le salon physique m'a permis d'échanger directement avec le directeur des ressources humaines. Une vraie opportunité pour les jeunes diplômés.",
      avatarBg: "bg-[#E8961E]",
    },
    {
      name: "Sarah Touati",
      role: "Chargée RH (Constantine)",
      text: "L'interface est intuitive et le suivi de mes candidatures m'a fait gagner un temps précieux. Je recommande à tous les demandeurs d'emploi en Algérie.",
      avatarBg: "bg-[#14648e]",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col" dir={isRtl ? "rtl" : "ltr"}>
      {/* ── HERO BANNER (Luminous White-Blue Theme) ── */}
      <section className="relative w-full bg-gradient-to-b from-[#e8f4fc] via-[#f2f9fe] to-white text-slate-900 pt-16 pb-20 overflow-hidden">
        {/* Glow & White-Blue Orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[650px] h-[360px] bg-[#2196c8]/15 rounded-full blur-[140px]" />
          <div className="absolute top-10 right-10 w-[450px] h-[450px] bg-[#E8961E]/12 rounded-full blur-[130px]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(33,150,200,0.06)_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-sky-200/90 text-xs font-bold text-[#14648e] mb-6 backdrop-blur-md shadow-xs"
          >
            <span className="material-symbols-outlined text-sm text-[#E8961E]">stars</span>
            <span>{t("candidateBadge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.12] mb-6 text-slate-900"
          >
            {isRtl ? (
              <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#E8961E] bg-clip-text text-transparent">
                {t("candidateTitle")}
              </span>
            ) : (
              <>
                Donnez un Nouvel Élan à Votre Carrière avec{" "}
                <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#E8961E] bg-clip-text text-transparent drop-shadow-xs">
                  Algeria Job Summit
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 max-w-2xl mb-10 leading-relaxed font-normal"
          >
            {t("candidateDesc")}
          </motion.p>

          {/* High Conversion CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/auth/register?role=candidate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold text-sm sm:text-base py-4 px-9 rounded-full shadow-lg shadow-orange-500/25 hover:scale-[1.03] transition-all"
            >
              <span>{t("btnCreateCandidateProfile")}</span>
              <span className={`material-symbols-outlined text-xl ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
            </Link>

            <Link
              href="/jobs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 font-bold text-sm sm:text-base py-4 px-7 rounded-full shadow-xs hover:border-[#2196c8]/40 hover:text-[#2196c8] transition-all"
            >
              <span className="material-symbols-outlined text-lg">work</span>
              <span>{t("btnBrowseActiveJobs")}</span>
            </Link>
          </motion.div>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mt-6 text-xs text-slate-500 font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#2196c8] text-base">check_circle</span>
              {isRtl ? "تسجيل في دقيقتين" : "Inscription en 2 minutes"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#2196c8] text-base">check_circle</span>
              {isRtl ? "مجاني 100%" : "100% Gratuit"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#2196c8] text-base">check_circle</span>
              {isRtl ? "حماية وخصوصية تامة" : "Confidentialité assurée"}
            </span>
          </div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-14 w-full max-w-4xl">
            {[
              { val: "15 400+", label: "Candidats Inscrits", icon: "group" },
              { val: "1 350+", label: "Offres en Ligne", icon: "work" },
              { val: "480+", label: "Entreprises Recruteuses", icon: "domain" },
              { val: "85%", label: "Taux de Réponses Rapides", icon: "verified" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-4 sm:p-5 text-center flex flex-col items-center justify-center shadow-[0_10px_30px_rgba(33,150,200,0.06)] border border-sky-100"
              >
                <span className="font-outfit text-2xl sm:text-3xl font-extrabold text-[#14648e]">
                  {stat.val}
                </span>
                <span className="text-xs text-slate-500 mt-1 font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS SECTION ── */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8961E]/10 border border-[#E8961E]/20 text-[#E8961E] text-xs font-bold tracking-wider uppercase mb-3">
            <span>Pourquoi Choisir l&apos;AJS ?</span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Les Avantages Conçus Pour Votre Réussite
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal">
            Tous les outils nécessaires pour valoriser vos compétences et trouver le poste qui correspond à votre potentiel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((b, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-[#E8961E]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 flex items-center justify-center text-[#E8961E] group-hover:scale-110 transition-transform shadow-xs">
                    <span className="material-symbols-outlined text-2xl">{b.icon}</span>
                  </div>
                  <span className="text-[11px] font-bold text-orange-700 uppercase tracking-wider bg-orange-50 border border-orange-200/60 px-3 py-1 rounded-full">
                    {b.tag}
                  </span>
                </div>
                <h3 className="font-outfit font-extrabold text-lg text-slate-900 mb-2.5 group-hover:text-[#E8961E] transition-colors">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                  {b.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS STEPS ── */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2196c8]/10 border border-[#2196c8]/20 text-[#14648e] text-xs font-bold tracking-wider uppercase mb-3">
              <span>Étapes Simples</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              3 Étapes Pour Décrocher Votre Emploi
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Un parcours clair et efficace pour booster votre employabilité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((st, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-outfit text-4xl sm:text-5xl font-black text-slate-300">
                    {st.step}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#2196c8] shadow-xs">
                    <span className="material-symbols-outlined text-2xl">{st.icon}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-lg text-slate-900 mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/auth/register?role=candidate"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#E8961E] to-[#ea580c] text-white font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition-all"
            >
              <span>Commencer Maintenant</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTORS GRID ── */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-outfit text-3xl font-extrabold text-slate-900 tracking-tight">
            Les Secteurs Qui Recrutent le Plus
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Explorez les domaines en forte demande de talents qualifiés en Algérie.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {sectors.map((sec, idx) => (
            <Link
              key={idx}
              href={`/jobs?q=${encodeURIComponent(sec.name.split(" ")[0])}`}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#2196c8]/40 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 group-hover:bg-[#2196c8]/10 text-slate-700 group-hover:text-[#2196c8] flex items-center justify-center transition-colors mb-3">
                <span className="material-symbols-outlined text-2xl">{sec.icon}</span>
              </div>
              <div>
                <h4 className="font-outfit font-extrabold text-sm text-slate-900 group-hover:text-[#2196c8] transition-colors leading-snug">
                  {sec.name}
                </h4>
                <span className="text-xs font-semibold text-[#E8961E] mt-1 block">
                  {sec.count}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-slate-100/70 border-t border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold tracking-wider uppercase mb-3">
              <span>Histoires de Réussite</span>
            </div>
            <h2 className="font-outfit text-3xl font-extrabold text-slate-900 tracking-tight">
              Ils Ont Trouvé Leur Voie grâce à l&apos;AJS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between"
              >
                <div className="mb-6">
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm">
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div
                    className={`w-10 h-10 rounded-full ${t.avatarBg} text-white font-bold flex items-center justify-center text-xs shadow-xs`}
                  >
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h5 className="font-outfit font-extrabold text-xs text-slate-900">
                      {t.name}
                    </h5>
                    <p className="text-[11px] text-slate-400 font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA BANNER (Luminous White-Blue Styling) ── */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-white via-sky-50 to-blue-50/70 rounded-3xl p-8 sm:p-12 text-slate-900 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border-2 border-sky-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#2196c8]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl relative z-10 text-center lg:text-left">
            <span className="text-[#14648e] font-extrabold text-xs uppercase tracking-wider block mb-1">
              Votre Avenir Commence Ici
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Prêt à franchir une nouvelle étape dans votre carrière ?
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
              Rejoignez la communauté Algeria Job Summit et accédez dès maintenant à des centaines d&apos;opportunités exclusives.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto relative z-10">
            <Link
              href="/auth/register?role=candidate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E8961E] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.03]"
            >
              <span>Créer mon Compte Candidat</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
            <Link
              href="/auth/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm py-3.5 px-6 rounded-full border border-slate-200 transition-all shadow-xs"
            >
              <span>Se Connecter</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
