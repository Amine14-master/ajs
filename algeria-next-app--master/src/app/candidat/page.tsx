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
      title: "Postulez en 1 Clic aux Offres Vérifiées",
      desc: "Fini les formulaires interminables. Renseignez vos compétences une seule fois et postulez instantanément aux offres des entreprises qui recrutent en Algérie.",
      tag: "Rapidité Maximale",
      isOrange: true,
    },
    {
      icon: "psychology",
      title: "Matching Intelligent par IA",
      desc: "Notre système analyse votre profil et vous suggère automatiquement les postes en CDI, CDD, freelance ou stage adaptés à vos compétences et votre wilaya.",
      tag: "Technologie IA",
      isOrange: false,
    },
    {
      icon: "visibility",
      title: "Visibilité Directe auprès des DRH",
      desc: "Votre profil intègre la CVthèque nationale consultée quotidiennement par plus de 480 recruteurs vérifiés (Sonatrach, Cevital, Ooredoo, BNP...).",
      tag: "CVthèque Active",
      isOrange: true,
    },
    {
      icon: "description",
      title: "Générateur de CV ATS Gratuit",
      desc: "Générez et téléchargez gratuitement un CV structuré au standard ATS, optimisé pour passer les filtres automatiques des directions RH.",
      tag: "Outil Carrière",
      isOrange: false,
    },
    {
      icon: "school",
      title: "Formations & Montée en Compétences",
      desc: "Accédez aux programmes certifiants recommandés selon les postes qui vous intéressent pour maximiser vos chances d'être recruté.",
      tag: "Certifications",
      isOrange: true,
    },
    {
      icon: "lock_reset",
      title: "100% Gratuit & Confidentialité Garantie",
      desc: "L'accès à la plateforme, la création de profil, le CV ATS et la candidature aux offres sont entièrement gratuits pour tous les candidats.",
      tag: "Accès Libre",
      isOrange: false,
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Créez votre Profil Candidat",
      desc: "Renseignez vos coordonnées, votre wilaya et votre domaine en moins de 2 minutes.",
      icon: "person_add",
    },
    {
      step: "02",
      title: "Complétez votre CV & Compétences",
      desc: "Ajoutez vos expériences, diplômes ou importez votre CV pour activer le matching IA.",
      icon: "description",
    },
    {
      step: "03",
      title: "Postulez & Décrochez vos Entretiens",
      desc: "Parcourez les offres ciblées, postulez en 1 clic et suivez les réponses des recruteurs en direct.",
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
      text: "Grâce à AJS Talents, j'ai postulé à 3 offres et décroché 2 entretiens en moins de 5 jours. Aujourd'hui en CDI dans une grande entreprise tech !",
      avatarBg: "bg-[#2196c8]",
    },
    {
      name: "Karim Mansouri",
      role: "Ingénieur Mécanique (Oran)",
      text: "La plateforme est ultra claire et la candidature en 1 clic m'a permis d'échanger directement avec le responsable RH qui m'a recruté.",
      avatarBg: "bg-[#f97316]",
    },
    {
      name: "Sarah Touati",
      role: "Chargée RH (Constantine)",
      text: "L'interface est intuitive et le suivi en temps réel de mes candidatures m'a fait gagner un temps précieux. Je recommande à tous les chercheurs d'emploi.",
      avatarBg: "bg-[#14648e]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f9fafb] flex flex-col" dir={isRtl ? "rtl" : "ltr"}>
      {/* ── HERO BANNER ── */}
      <section className="relative w-full bg-gradient-to-b from-[#eef8fc] via-[#f6fbfe] to-white text-[#0f172a] pt-14 pb-16 overflow-hidden border-b border-slate-200/70">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[650px] h-[360px] bg-[#2196c8]/14 rounded-full blur-[140px]" />
          <div className="absolute top-10 right-10 w-[450px] h-[450px] bg-[#f97316]/12 rounded-full blur-[130px]" />
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#fed7aa] text-xs font-bold text-[#14648e] mb-6 shadow-2xs"
          >
            <span className="material-symbols-outlined text-sm text-[#f97316]">stars</span>
            <span>{t("candidateBadge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.12] mb-6 text-[#0f172a]"
          >
            {isRtl ? (
              <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#f97316] bg-clip-text text-transparent">
                {t("candidateTitle")}
              </span>
            ) : (
              <>
                Donnez un Nouvel Élan à Votre Carrière avec{" "}
                <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#f97316] bg-clip-text text-transparent">
                  AJS Talents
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

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/auth/register?role=candidate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-extrabold text-sm sm:text-base py-4 px-9 rounded-full shadow-lg shadow-[#f97316]/25 hover:scale-[1.03] transition-all"
            >
              <span>{t("btnCreateCandidateProfile")}</span>
              <span className={`material-symbols-outlined text-xl ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
            </Link>

            <Link
              href="/jobs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#eef8fc] text-[#0f172a] border border-slate-200 font-bold text-sm sm:text-base py-4 px-7 rounded-full shadow-2xs hover:border-[#2196c8]/50 hover:text-[#14648e] transition-all"
            >
              <span className="material-symbols-outlined text-lg text-[#2196c8]">work</span>
              <span>{t("btnBrowseActiveJobs")}</span>
            </Link>
          </motion.div>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mt-6 text-xs text-slate-600 font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#f97316] text-base">check_circle</span>
              {isRtl ? "تسجيل في دقيقتين" : "Inscription en 2 minutes"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#2196c8] text-base">check_circle</span>
              {isRtl ? "مجاني 100%" : "100% Gratuit"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#f97316] text-base">check_circle</span>
              {isRtl ? "حماية وخصوصية تامة" : "Confidentialité assurée"}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 w-full max-w-4xl">
            {[
              { val: "15 400+", label: "Candidats Inscrits", orange: false },
              { val: "1 350+", label: "Offres en Ligne", orange: true },
              { val: "480+", label: "Entreprises Recruteuses", orange: false },
              { val: "85%", label: "Réponses Rapides", orange: true },
            ].map((stat, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl p-4 sm:p-5 text-center flex flex-col items-center justify-center shadow-2xs border ${
                  stat.orange ? "border-[#fed7aa]" : "border-sky-100"
                }`}
              >
                <span className={`font-outfit text-2xl sm:text-3xl font-extrabold ${stat.orange ? "text-[#ea580c]" : "text-[#14648e]"}`}>
                  {stat.val}
                </span>
                <span className="text-xs text-slate-500 mt-1 font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS SECTION ── */}
      <section className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-3">
            <span>Pourquoi Choisir AJS Talents ?</span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
            Les Outils Conçus Pour Votre Réussite
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal">
            Tout ce dont vous avez besoin pour valoriser vos compétences et trouver le poste idéal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((b, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className={`bg-white rounded-3xl p-7 border border-slate-200/90 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${
                b.isOrange ? "hover:border-[#f97316]/60" : "hover:border-[#2196c8]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-13 h-13 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xs ${
                      b.isOrange
                        ? "bg-[#fff7ed] border-[#fed7aa] text-[#f97316]"
                        : "bg-[#e0f5fc] border-[#b8e8f9] text-[#2196c8]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{b.icon}</span>
                  </div>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                      b.isOrange
                        ? "text-[#c2410c] bg-[#fff7ed] border-[#fed7aa]"
                        : "text-[#14648e] bg-[#e0f5fc] border-[#b8e8f9]"
                    }`}
                  >
                    {b.tag}
                  </span>
                </div>
                <h3 className="font-outfit font-extrabold text-lg text-[#0f172a] mb-2.5 group-hover:text-[#2196c8] transition-colors">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {b.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS STEPS ── */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e0f5fc] border border-[#b8e8f9] text-[#14648e] text-xs font-bold tracking-wider uppercase mb-3">
              <span>Étapes Simples</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              3 Étapes Pour Décrocher Votre Emploi
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Un parcours clair et rapide pour booster votre recherche.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((st, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 hover:bg-white hover:border-[#f97316]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-outfit text-4xl sm:text-5xl font-black text-[#f97316]/30">
                    {st.step}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#2196c8] shadow-2xs">
                    <span className="material-symbols-outlined text-2xl">{st.icon}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-lg text-[#0f172a] mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/auth/register?role=candidate"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg shadow-[#f97316]/25 hover:scale-[1.02] transition-all"
            >
              <span>Commencer Maintenant</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTORS GRID ── */}
      <section className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-outfit text-3xl font-extrabold text-[#0f172a] tracking-tight">
            Les Secteurs Qui Recrutent le Plus
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Explorez les domaines en forte demande de talents en Algérie.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {sectors.map((sec, idx) => (
            <Link
              key={idx}
              href={`/jobs?q=${encodeURIComponent(sec.name.split(" ")[0])}`}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#f97316]/50 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors mb-3 ${
                  idx % 2 === 1
                    ? "bg-[#fff7ed] text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white"
                    : "bg-[#e0f5fc] text-[#2196c8] group-hover:bg-[#2196c8] group-hover:text-white"
                }`}
              >
                <span className="material-symbols-outlined text-2xl">{sec.icon}</span>
              </div>
              <div>
                <h4 className="font-outfit font-extrabold text-sm text-[#0f172a] group-hover:text-[#2196c8] transition-colors leading-snug">
                  {sec.name}
                </h4>
                <span className="text-xs font-bold text-[#ea580c] mt-1 block">
                  {sec.count}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 sm:py-20 bg-slate-100/70 border-t border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-3">
              <span>Témoignages</span>
            </div>
            <h2 className="font-outfit text-3xl font-extrabold text-[#0f172a] tracking-tight">
              Ils Ont Trouvé Leur Emploi sur AJS Talents
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-2xs flex flex-col justify-between"
              >
                <div className="mb-6">
                  <div className="flex items-center gap-1 text-[#f97316] mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm icon-fill">
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div
                    className={`w-10 h-10 rounded-full ${item.avatarBg} text-white font-bold flex items-center justify-center text-xs shadow-2xs`}
                  >
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h5 className="font-outfit font-extrabold text-xs text-[#0f172a]">
                      {item.name}
                    </h5>
                    <p className="text-[11px] text-slate-500 font-medium">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA BANNER ── */}
      <section className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-gradient-to-r from-[#eef8fc] via-white to-[#fff7ed] rounded-3xl p-8 sm:p-12 text-[#0f172a] shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#b8e8f9] relative overflow-hidden">
          <div className="max-w-2xl relative z-10 text-center lg:text-left">
            <span className="text-[#f97316] font-extrabold text-xs uppercase tracking-wider block mb-1">
              Votre Avenir Commence Ici
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-[#0f172a] leading-tight">
              Prêt à franchir une nouvelle étape dans votre carrière ?
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
              Rejoignez AJS Talents et accédez dès maintenant à des centaines d&apos;offres d&apos;emploi vérifiées.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto relative z-10">
            <Link
              href="/auth/register?role=candidate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-extrabold text-sm py-3.5 px-8 rounded-full shadow-lg shadow-[#f97316]/25 transition-all hover:scale-[1.03]"
            >
              <span>Créer mon Compte Candidat</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
            <Link
              href="/auth/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0f172a] font-bold text-sm py-3.5 px-6 rounded-full border border-slate-200 transition-all shadow-2xs"
            >
              <span>Se Connecter</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
