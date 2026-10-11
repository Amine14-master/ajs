"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { rtdb } from "@/lib/firebase";
import { ref, get } from "firebase/database";

interface ExhibitorItem {
  id?: string;
  name: string;
  tag: string;
  logo?: string;
}

export default function RecruiterLandingPage() {
  const { user, role } = useAuth();
  const { t, isRtl } = useLanguage();
  const router = useRouter();
  const [exhibitors, setExhibitors] = useState<ExhibitorItem[]>([]);

  // Default featured exhibitors from AJS actual sponsors/exposants
  const defaultExhibitors: ExhibitorItem[] = [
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

  useEffect(() => {
    const fetchExhibitors = async () => {
      try {
        const snap = await get(ref(rtdb, "exhibitors"));
        if (snap.exists()) {
          const list: ExhibitorItem[] = [];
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
            setExhibitors([...list, ...defaultExhibitors]);
            return;
          }
        }
        setExhibitors(defaultExhibitors);
      } catch {
        setExhibitors(defaultExhibitors);
      }
    };

    fetchExhibitors();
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
      desc: "Accédez à une CVthèque nationale regroupant des ingénieurs, techniciens, managers et jeunes diplômés des meilleures universités algériennes.",
      badge: "Candidats Vérifiés",
    },
    {
      icon: "psychology",
      title: "Matching Intelligent par IA",
      desc: "Gagnez des dizaines d'heures : notre algorithme intelligent classe automatiquement les candidatures les plus pertinentes pour chaque poste.",
      badge: "Technologie IA",
    },
    {
      icon: "storefront",
      title: "Stands & Présence Physique au Sommet",
      desc: "Animez votre stand au salon d'Alger, rencontrez des centaines de postulants en direct et menez des sessions de job dating express.",
      badge: "Événement Phare",
    },
    {
      icon: "dashboard_customize",
      title: "Gestion Simplifiée des Recrutements",
      desc: "Centralisez les candidatures, filtrez par wilaya ou salaire souhaité, planifiez les entretiens et téléchargez les CV en un clic.",
      badge: "SaaS Intuitif",
    },
    {
      icon: "campaign",
      title: "Marque Employeur & Visibilité Maximale",
      desc: "Valorisez vos engagements, votre culture d'entreprise et vos opportunités auprès d'une audience de professionnels ciblés.",
      badge: "Notoriété",
    },
    {
      icon: "handshake",
      title: "Partenariats Écoles & Universités",
      desc: "Connectez-vous en direct avec les centres de formation et universités exposantes pour sourcer vos futurs stagiaires et alternants.",
      badge: "Réseau Académique",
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
      title: "Recevez & Sélectionnez les Talents",
      desc: "Consultez les CV matchés par l'IA et invitez vos favoris en entretien.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col" dir={isRtl ? "rtl" : "ltr"}>
      {/* ── HERO BANNER (Luminous White-Blue Theme) ── */}
      <section className="relative w-full bg-gradient-to-b from-[#e8f4fc] via-[#f2f9fe] to-white text-slate-900 pt-14 pb-20 overflow-hidden">
        {/* Luminous Glow Orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[350px] bg-[#2196c8]/15 rounded-full blur-[140px]" />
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
            <span className="material-symbols-outlined text-sm text-[#E8961E]">verified</span>
            <span>{t("recruiterBadge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.15] mb-5 text-slate-900"
          >
            {isRtl ? (
              <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#E8961E] bg-clip-text text-transparent">
                {t("recruiterTitle")}
              </span>
            ) : (
              <>
                Recrutez les Meilleurs Talents au{" "}
                <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#E8961E] bg-clip-text text-transparent">
                  Algeria Job Summit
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

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handlePublishClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold text-sm sm:text-base py-4 px-8 rounded-full shadow-lg shadow-orange-500/25 hover:scale-[1.03] transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">add_circle</span>
              <span>{t("btnPublishJob")}</span>
            </button>

            <Link
              href="/auth/register?role=recruiter"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 font-bold text-sm sm:text-base py-4 px-7 rounded-full shadow-xs hover:border-[#2196c8]/40 transition-all hover:text-[#2196c8]"
            >
              <span className="material-symbols-outlined text-lg">domain</span>
              <span>{isRtl ? "إنشاء حساب شركة وموظِّف" : "Créer un compte Recruteur"}</span>
            </Link>
          </motion.div>

          {/* Key Metrics Strip (Luminous White-Blue) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-14 w-full max-w-4xl">
            {[
              { val: "480+", label: "Entreprises Recruteuses", icon: "domain" },
              { val: "50 000+", label: "Candidats Inscrits", icon: "group" },
              { val: "98%", label: "Taux de Satisfaction RH", icon: "thumb_up" },
              { val: "58", label: "Wilayas d'Algérie Couvertes", icon: "map" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-4 sm:p-5 text-center flex flex-col items-center justify-center shadow-xs border border-sky-100"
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

      {/* ── ADVANTAGES SECTION ── */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2196c8]/10 border border-[#2196c8]/20 text-[#14648e] text-xs font-bold tracking-wider uppercase mb-3">
            <span>Pourquoi Recruter avec AJS ?</span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Les Avantages Exclusifs pour Votre Entreprise
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal">
            Bénéficiez d&apos;une suite complète d&apos;outils et d&apos;un accès direct au premier vivier de talents en Algérie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {advantages.map((adv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-[#2196c8]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#2196c8] group-hover:scale-110 transition-transform shadow-2xs">
                    <span className="material-symbols-outlined text-2xl">{adv.icon}</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-full">
                    {adv.badge}
                  </span>
                </div>
                <h3 className="font-outfit font-extrabold text-lg text-slate-900 mb-2.5 group-hover:text-[#2196c8] transition-colors">
                  {adv.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                  {adv.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── EXHIBITORS / RECRUITERS LOGOS (LIKE AJS WEBSITE) ── */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8961E]/10 border border-[#E8961E]/20 text-[#E8961E] text-xs font-bold tracking-wider uppercase mb-3">
              <span className="material-symbols-outlined text-sm">handshake</span>
              <span>Nos Exposants & Entreprises Partenaires</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Ils Recrutent au Sommet
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2 font-normal">
              Les plus grands groupes nationaux, multinationales et startups innovantes exposent et recrutent leurs équipes à l&apos;AJS.
            </p>
          </div>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-5">
            {exhibitors.map((ex, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-slate-50 hover:bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 hover:border-[#2196c8]/50 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center h-32 sm:h-36 group"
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
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-slate-600 text-2xl">
                      business
                    </span>
                  </div>
                )}
                <span className="font-outfit font-extrabold text-xs text-slate-800 group-hover:text-[#2196c8] transition-colors line-clamp-1">
                  {ex.name}
                </span>
                <span className="text-[10px] text-slate-400 font-medium group-hover:text-[#E8961E] transition-colors mt-0.5">
                  {ex.tag}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/auth/register?role=recruiter"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#14648e] hover:text-[#2196c8] transition-colors bg-sky-50 border border-sky-200 px-5 py-2.5 rounded-full shadow-2xs"
            >
              <span>Exposer mon entreprise au prochain Algeria Job Summit</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS STEPS ── */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-outfit text-3xl font-extrabold text-slate-900 tracking-tight">
            Recruter en 3 Étapes Simples
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Un processus rapide conçu pour accélérer vos prises de décision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((st, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs relative flex flex-col justify-between"
            >
              <span className="font-outfit text-4xl sm:text-5xl font-black text-slate-200 mb-4 block">
                {st.num}
              </span>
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
      </section>

      {/* ── BOTTOM CTA BANNER (Luminous White-Blue Styling) ── */}
      <section className="pb-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#e8f4fc] via-[#f0f8fd] to-[#e4f2fb] rounded-3xl p-8 sm:p-12 text-slate-900 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8 border border-sky-200/90 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl relative z-10 text-center lg:text-left">
            <span className="text-[#E8961E] font-bold text-xs uppercase tracking-wider">
              Passez à la vitesse supérieure
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1 leading-tight">
              Prêt à dénicher vos futurs collaborateurs ?
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-normal">
              Publiez votre première offre en quelques clics ou réservez votre stand d&apos;exposition pour rencontrer des candidats motivés.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto relative z-10">
            <button
              onClick={handlePublishClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E8961E] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold text-sm py-3.5 px-7 rounded-full shadow-md shadow-orange-500/25 transition-all hover:scale-[1.03] cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span>Publier une offre</span>
            </button>
            <Link
              href="/auth/register?role=recruiter"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm py-3.5 px-6 rounded-full border border-slate-200 shadow-2xs transition-all hover:text-[#2196c8]"
            >
              <span>Créer un compte</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
