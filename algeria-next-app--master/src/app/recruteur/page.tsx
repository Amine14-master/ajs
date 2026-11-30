"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { rtdb } from "@/lib/firebase";
import { ref, get } from "firebase/database";

interface PartnerCompanyItem {
  id?: string;
  name: string;
  tag: string;
  logo?: string;
}

const DEFAULT_PARTNERS: PartnerCompanyItem[] = [
  { name: "Djezzy", tag: "Télécom & Tech", logo: "/assets/images/exposants/djezzy.jpeg" },
  { name: "Yassir", tag: "Mobilité & SuperApp", logo: "/assets/images/exposants/yassir.jpeg" },
  { name: "BNP Paribas El Djazaïr", tag: "Banque & Finance", logo: "/assets/images/exposants/bnp.jpeg" },
  { name: "AXA Assurances Algérie", tag: "Assurances", logo: "/assets/images/exposants/axa.jpeg" },
  { name: "DHL Express", tag: "Logistique Mondiale", logo: "/assets/images/exposants/dhl.jpeg" },
  { name: "Géant Electronics", tag: "Électroménager", logo: "/assets/images/exposants/geant.jpeg" },
  { name: "Iris Algérie", tag: "Industrie & High-Tech", logo: "/assets/images/exposants/iris.jpeg" },
  { name: "Groupe Somiz", tag: "Énergie & Pétrole", logo: "/assets/images/exposants/somiz.jpeg" },
  { name: "Salam Bank", tag: "Banque Islamique", logo: "/assets/images/exposants/salam.jpeg" },
  { name: "Groupe Bellat", tag: "Agroalimentaire", logo: "/assets/images/exposants/bellat.jpeg" },
  { name: "Logitrans Algérie", tag: "Transport & Transit", logo: "/assets/images/exposants/logitrans.jpeg" },
  { name: "Swissport Algérie", tag: "Aviation & Services", logo: "/assets/images/exposants/swissport.png" },
  { name: "SAA Assurances", tag: "Assurance Nationale", logo: "/assets/images/exposants/saa.jpeg" },
  { name: "Candy Algérie", tag: "Industrie", logo: "/assets/images/exposants/candy.jpeg" },
  { name: "CNEP Banque", tag: "Banque d'Épargne", logo: "/assets/images/exposants/cnep.jpeg" },
  { name: "La Belle", tag: "Agroalimentaire", logo: "/assets/images/exposants/labelle.jpeg" },
];

export default function RecruiterLandingPage() {
  const { user, role } = useAuth();
  const { t, isRtl } = useLanguage();
  const router = useRouter();
  const [partners, setPartners] = useState<PartnerCompanyItem[]>(DEFAULT_PARTNERS);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const snap = await get(ref(rtdb, "exhibitors"));
        if (snap.exists()) {
          const list: PartnerCompanyItem[] = [];
          snap.forEach((child) => {
            const val = child.val();
            if (val.status === "approved" || !val.status) {
              list.push({
                id: child.key,
                name: val.companyName || val.denomination || "Entreprise Partenaire",
                tag: val.sector || val.wilaya || "Recruteur",
                logo: val.logo,
              });
            }
          });
          if (list.length > 0) {
            setPartners([...list, ...DEFAULT_PARTNERS]);
            return;
          }
        }
        setPartners(DEFAULT_PARTNERS);
      } catch {
        setPartners(DEFAULT_PARTNERS);
      }
    };

    fetchPartners();
  }, []);

  const handlePublishClick = () => {
    if (!user) {
      router.push("/auth/login?redirect=/dashboard/recruiter");
    } else if (role === "recruiter" || role === "admin") {
      router.push("/dashboard/recruiter");
    } else {
      router.push("/dashboard/recruiter");
    }
  };

  const advantages = [
    {
      icon: "groups",
      title: "Vivier de 50 000+ Profils Préqualifiés",
      desc: "Accédez à une CVthèque nationale regroupant des ingénieurs, techniciens, managers et jeunes diplômés des meilleures universités.",
      badge: "CVthèque Vérifiée",
      isOrange: false,
    },
    {
      icon: "psychology",
      title: "Matching Intelligent par IA",
      desc: "Gagnez des dizaines d'heures : notre algorithme classe automatiquement les candidatures les plus pertinentes pour chaque poste.",
      badge: "Technologie IA",
      isOrange: true,
    },
    {
      icon: "verified",
      title: "Multi-Diffusion & Suivi ATS",
      desc: "Publiez vos annonces dans les 58 wilayas, suivez chaque étape du recrutement et invitez vos favoris en entretien en un clic.",
      badge: "Recrutement Rapide",
      isOrange: false,
    },
    {
      icon: "dashboard_customize",
      title: "Gestion Simplifiée des Candidatures",
      desc: "Centralisez les CV, filtrez par wilaya, contrat ou compétences, et téléchargez les dossiers candidats instantanément.",
      badge: "Tableau de Bord",
      isOrange: true,
    },
    {
      icon: "campaign",
      title: "Marque Employeur & Visibilité",
      desc: "Mettez en valeur votre culture d'entreprise et vos opportunités auprès de professionnels qualifiés en recherche active.",
      badge: "Attractivité",
      isOrange: false,
    },
    {
      icon: "handshake",
      title: "Passerelles Écoles & Universités",
      desc: "Connectez-vous aux profils formés par nos instituts partenaires pour sourcer vos futurs stagiaires PFE et jeunes diplômés.",
      badge: "Réseau Talents",
      isOrange: true,
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Créez votre Compte Entreprise",
      desc: "Inscription rapide avec le nom de votre société, logo et présentation.",
    },
    {
      num: "02",
      title: "Publiez vos Offres d'Emploi",
      desc: "Renseignez le poste, le contrat (CDI, CDD, Stage), la wilaya et les compétences.",
    },
    {
      num: "03",
      title: "Sélectionnez les Meilleurs Talents",
      desc: "Consultez les profils classés par l'IA et invitez vos favoris en entretien.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f9fafb] flex flex-col" dir={isRtl ? "rtl" : "ltr"}>
      {/* ── HERO BANNER ── */}
      <section className="relative w-full bg-gradient-to-b from-[#eef8fc] via-[#f6fbfe] to-white text-[#0f172a] pt-14 pb-16 overflow-hidden border-b border-slate-200/70">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[350px] bg-[#2196c8]/14 rounded-full blur-[140px]" />
          <div className="absolute top-10 right-10 w-[450px] h-[450px] bg-[#f97316]/12 rounded-full blur-[130px]" />
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#fed7aa] text-xs font-bold text-[#14648e] mb-6 shadow-2xs"
          >
            <span className="material-symbols-outlined text-sm text-[#f97316]">verified</span>
            <span>{t("recruiterBadge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.15] mb-5 text-[#0f172a]"
          >
            {isRtl ? (
              <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#f97316] bg-clip-text text-transparent">
                {t("recruiterTitle")}
              </span>
            ) : (
              <>
                Recrutez les Meilleurs Talents sur{" "}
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
            className="text-base sm:text-lg text-slate-600 max-w-2xl mb-9 leading-relaxed font-normal"
          >
            {t("recruiterDesc")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handlePublishClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-extrabold text-sm sm:text-base py-4 px-8 rounded-full shadow-lg shadow-[#f97316]/25 hover:scale-[1.03] transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">add_circle</span>
              <span>{t("btnPublishJob")}</span>
            </button>

            <Link
              href="/auth/register?role=recruiter"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#eef8fc] text-[#0f172a] border border-slate-200 font-bold text-sm sm:text-base py-4 px-7 rounded-full shadow-2xs hover:border-[#2196c8]/50 transition-all hover:text-[#14648e]"
            >
              <span className="material-symbols-outlined text-lg text-[#2196c8]">domain</span>
              <span>{isRtl ? "إنشاء حساب شركة وموظِّف" : "Créer un compte Recruteur"}</span>
            </Link>
          </motion.div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 w-full max-w-4xl">
            {[
              { val: "480+", label: "Entreprises Recruteuses", orange: false },
              { val: "50 000+", label: "Candidats Inscrits", orange: true },
              { val: "98%", label: "Taux de Satisfaction RH", orange: false },
              { val: "58", label: "Wilayas Couvertes", orange: true },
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

      {/* ── ADVANTAGES SECTION ── */}
      <section className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-3">
            <span>Pourquoi Recruter sur AJS Talents ?</span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
            Les Outils Pensés Pour Vos Équipes RH
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal">
            Bénéficiez d&apos;une suite complète pour sourcer, filtrer et recruter les meilleurs profils rapidement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {advantages.map((adv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className={`bg-white rounded-3xl p-7 border border-slate-200/90 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${
                adv.isOrange ? "hover:border-[#f97316]/60" : "hover:border-[#2196c8]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-13 h-13 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xs ${
                      adv.isOrange
                        ? "bg-[#fff7ed] border-[#fed7aa] text-[#f97316]"
                        : "bg-[#e0f5fc] border-[#b8e8f9] text-[#2196c8]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{adv.icon}</span>
                  </div>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                      adv.isOrange
                        ? "bg-[#fff7ed] text-[#c2410c] border-[#fed7aa]"
                        : "bg-[#e0f5fc] text-[#14648e] border-[#b8e8f9]"
                    }`}
                  >
                    {adv.badge}
                  </span>
                </div>
                <h3 className="font-outfit font-extrabold text-lg text-[#0f172a] mb-2.5 group-hover:text-[#2196c8] transition-colors">
                  {adv.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {adv.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PARTNER COMPANIES LOGOS ── */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-3">
              <span className="material-symbols-outlined text-sm text-[#f97316]">handshake</span>
              <span>Entreprises Partenaires</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Elles Recrutent sur la Plateforme
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2 font-normal">
              Grands groupes nationaux, multinationales et startups innovantes recrutent leurs équipes sur AJS Talents.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-5">
            {partners.map((ex, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-slate-50 hover:bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 hover:border-[#f97316]/60 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center h-32 sm:h-36 group"
              >
                {ex.logo ? (
                  <div className="w-full h-16 sm:h-18 flex items-center justify-center mb-2">
                    <img
                      src={ex.logo}
                      alt={ex.name}
                      className="max-h-full max-w-full object-contain filter group-hover:contrast-105 group-hover:scale-105 transition-all duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-[#e0f5fc] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[#2196c8] text-2xl">
                      business
                    </span>
                  </div>
                )}
                <span className="font-outfit font-extrabold text-xs text-[#0f172a] group-hover:text-[#2196c8] transition-colors line-clamp-1">
                  {ex.name}
                </span>
                <span className="text-[10px] text-[#c2410c] font-semibold mt-0.5">
                  {ex.tag}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/auth/register?role=recruiter"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#c2410c] hover:text-white hover:bg-[#f97316] transition-colors bg-[#fff7ed] border border-[#fed7aa] px-6 py-3 rounded-full shadow-2xs"
            >
              <span>Créer mon espace entreprise</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS STEPS ── */}
      <section className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-outfit text-3xl font-extrabold text-[#0f172a] tracking-tight">
            Recruter en 3 Étapes Simples
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Un processus rapide conçu pour accélérer vos recrutements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((st, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 hover:border-[#f97316]/50 shadow-2xs hover:shadow-md transition-all relative flex flex-col justify-between"
            >
              <span className="font-outfit text-4xl sm:text-5xl font-black text-[#f97316]/25 mb-4 block">
                {st.num}
              </span>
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
      </section>

      {/* ── BOTTOM CTA BANNER ── */}
      <section className="pb-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-gradient-to-r from-[#eef8fc] via-white to-[#fff7ed] rounded-3xl p-8 sm:p-12 text-[#0f172a] shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#b8e8f9] relative overflow-hidden">
          <div className="max-w-2xl relative z-10 text-center lg:text-left">
            <span className="text-[#f97316] font-extrabold text-xs uppercase tracking-wider">
              Passez à la vitesse supérieure
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-[#0f172a] mt-1 leading-tight">
              Prêt à recruter vos futurs collaborateurs ?
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-normal">
              Publiez votre première offre d&apos;emploi en quelques clics et recevez immédiatement les candidatures les plus pertinentes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto relative z-10">
            <button
              onClick={handlePublishClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-extrabold text-sm py-3.5 px-7 rounded-full shadow-md shadow-[#f97316]/25 transition-all hover:scale-[1.03] cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span>Publier une offre</span>
            </button>
            <Link
              href="/auth/register?role=recruiter"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0f172a] font-bold text-sm py-3.5 px-6 rounded-full border border-slate-200 shadow-2xs transition-all hover:text-[#2196c8]"
            >
              <span>Créer un compte</span>
              <span className="material-symbols-outlined text-base text-[#2196c8]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
