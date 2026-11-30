"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { rtdb } from "@/lib/firebase";
import { ref, get } from "firebase/database";

interface SchoolPartnerItem {
  name: { fr: string; en: string; ar: string };
  type: { fr: string; en: string; ar: string };
  wilaya: { fr: string; en: string; ar: string };
  logo?: string;
}

const DEFAULT_SCHOOLS: SchoolPartnerItem[] = [
  {
    name: { fr: "INSIM Supérieur", en: "INSIM Higher Institute", ar: "معهد إنسيم العالي" },
    type: { fr: "Institut Supérieur de Management", en: "Higher Management Institute", ar: "المعهد العالي للتسيير والإدارة" },
    wilaya: { fr: "Alger & Oran", en: "Algiers & Oran", ar: "الجزائر ووهران" },
    logo: "/assets/images/exposants/insim.jpeg",
  },
  {
    name: { fr: "INPED Boumerdès", en: "INPED Boumerdes", ar: "المعهد الوطني للإنتاجية (INPED)" },
    type: { fr: "Institut National de Productivité", en: "National Productivity Institute", ar: "المعهد الوطني للإنتاجية والتنمية" },
    wilaya: { fr: "Boumerdès", en: "Boumerdes", ar: "بومرداس" },
    logo: "/assets/images/exposants/inped.jpeg",
  },
  {
    name: { fr: "KAMPUS Formation", en: "KAMPUS Training", ar: "كامبوس للتكوين المهني" },
    type: { fr: "Centre de Formation Professionnelle", en: "Vocational Training Center", ar: "مركز التكوين المهني المعتمد" },
    wilaya: { fr: "Alger", en: "Algiers", ar: "الجزائر العاصمة" },
    logo: "/assets/images/exposants/kampus.jpeg",
  },
  {
    name: { fr: "CETIC Algérie", en: "CETIC Algeria", ar: "سيتيك الجزائر للتكنولوجيا" },
    type: { fr: "Technologies de l'Information", en: "Information Technology Institute", ar: "معهد تكنولوجيات الإعلام والاتصال" },
    wilaya: { fr: "Alger", en: "Algiers", ar: "الجزائر العاصمة" },
    logo: "/assets/images/exposants/cetic.jpeg",
  },
  {
    name: { fr: "UVEDS Algérie", en: "UVEDS Algeria", ar: "أوفيدس التنمية المستدامة" },
    type: { fr: "Développement Durable & RSE", en: "Sustainable Development & CSR", ar: "التنمية المستدامة والمسؤولية المجتمعية" },
    wilaya: { fr: "National", en: "Nationwide", ar: "تغطية وطنية" },
    logo: "/assets/images/exposants/uveds.jpeg",
  },
  {
    name: { fr: "ESMB Business School", en: "ESMB Business School", ar: "المدرسة العليا لإدارة الأعمال (ESMB)" },
    type: { fr: "Management & Finance", en: "Management & Finance School", ar: "تسيير الأعمال والمالية" },
    wilaya: { fr: "Alger", en: "Algiers", ar: "الجزائر العاصمة" },
    logo: "/assets/images/exposants/esmb.png",
  },
  {
    name: { fr: "CTMC Formation", en: "CTMC Technical Center", ar: "مركز CTMC للمهن التقنية" },
    type: { fr: "Métiers Techniques & BTP", en: "Technical Trades & Construction", ar: "المهن التقنية والأشغال العمومية" },
    wilaya: { fr: "Blida", en: "Blida", ar: "البليدة" },
    logo: "/assets/images/exposants/ctmc.jpeg",
  },
  {
    name: { fr: "IMA Médical & Paramédical", en: "IMA Medical Institute", ar: "معهد IMA للعلوم الطبية والشبه طبية" },
    type: { fr: "Sciences de la Santé", en: "Health & Paramedical Sciences", ar: "علوم الصحة والشبه طبي" },
    wilaya: { fr: "Alger", en: "Algiers", ar: "الجزائر العاصمة" },
    logo: "/assets/images/exposants/ima.jpeg",
  },
];

export default function EspaceEcoleLandingPage() {
  const { user, role } = useAuth();
  const { language, t, isRtl } = useLanguage();
  const router = useRouter();
  const [schools, setSchools] = useState<SchoolPartnerItem[]>(DEFAULT_SCHOOLS);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const snap = await get(ref(rtdb, "training_centers"));
        if (snap.exists()) {
          const list: SchoolPartnerItem[] = [];
          snap.forEach((child) => {
            const val = child.val();
            const schoolName = val.name || "Centre de Formation";
            const schoolType = val.type || "Établissement Agréé";
            const schoolLocation = val.location || "Algérie";
            list.push({
              name: { fr: schoolName, en: schoolName, ar: schoolName },
              type: { fr: schoolType, en: schoolType, ar: schoolType },
              wilaya: { fr: schoolLocation, en: schoolLocation, ar: schoolLocation },
              logo: val.logo,
            });
          });
          if (list.length > 0) {
            setSchools([...list, ...DEFAULT_SCHOOLS]);
            return;
          }
        }
        setSchools(DEFAULT_SCHOOLS);
      } catch {
        setSchools(DEFAULT_SCHOOLS);
      }
    };

    fetchSchools();
  }, []);

  const handleSchoolAction = () => {
    if (!user) {
      router.push("/auth/login?redirect=/dashboard/school");
    } else if (role === "training_center" || role === "school" || role === "admin") {
      router.push("/dashboard/school");
    } else {
      router.push("/dashboard/school");
    }
  };

  const advantages = [
    {
      icon: "school",
      title: t("schoolAdv1Title"),
      desc: t("schoolAdv1Desc"),
      badge: t("schoolAdv1Badge"),
      isOrange: false,
    },
    {
      icon: "handshake",
      title: t("schoolAdv2Title"),
      desc: t("schoolAdv2Desc"),
      badge: t("schoolAdv2Badge"),
      isOrange: true,
    },
    {
      icon: "auto_awesome",
      title: t("schoolAdv3Title"),
      desc: t("schoolAdv3Desc"),
      badge: t("schoolAdv3Badge"),
      isOrange: false,
    },
    {
      icon: "how_to_reg",
      title: t("schoolAdv4Title"),
      desc: t("schoolAdv4Desc"),
      badge: t("schoolAdv4Badge"),
      isOrange: true,
    },
    {
      icon: "verified",
      title: t("schoolAdv5Title"),
      desc: t("schoolAdv5Desc"),
      badge: t("schoolAdv5Badge"),
      isOrange: false,
    },
    {
      icon: "insights",
      title: t("schoolAdv6Title"),
      desc: t("schoolAdv6Desc"),
      badge: t("schoolAdv6Badge"),
      isOrange: true,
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
            <span className="material-symbols-outlined text-sm text-[#f97316]">school</span>
            <span>{t("schoolHeroBadge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.18] mb-6 text-[#0f172a]"
          >
            <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#f97316] bg-clip-text text-transparent">
              {t("schoolHeroTitle")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 max-w-2xl mb-10 leading-relaxed font-normal"
          >
            {t("schoolHeroDesc")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handleSchoolAction}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-extrabold text-sm sm:text-base py-4 px-8 rounded-full shadow-lg shadow-[#f97316]/25 hover:scale-[1.03] transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">school</span>
              <span>{t("btnSchoolRegister")}</span>
            </button>

            <Link
              href="/auth/register?role=training_center"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#eef8fc] text-[#0f172a] border border-slate-200 font-bold text-sm sm:text-base py-4 px-7 rounded-full shadow-2xs hover:border-[#2196c8]/50 hover:text-[#14648e] transition-all"
            >
              <span className="material-symbols-outlined text-lg text-[#2196c8]">local_library</span>
              <span>{t("btnSchoolCreateAccount")}</span>
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 w-full max-w-4xl">
            {[
              { val: "120+", label: t("schoolStatPartners"), orange: false },
              { val: "8 500+", label: t("schoolStatStudents"), orange: true },
              { val: "480+", label: t("schoolStatCompanies"), orange: false },
              { val: "95%", label: t("schoolStatRate"), orange: true },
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-3">
            <span>{t("schoolMissionsBadge")}</span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
            {t("schoolAdvTitle")}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal">
            {t("schoolAdvSub")}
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
                        ? "text-[#c2410c] bg-[#fff7ed] border-[#fed7aa]"
                        : "text-[#14648e] bg-[#e0f5fc] border-[#b8e8f9]"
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

      {/* ── PARTNER SCHOOLS & INSTITUTES LOGOS ── */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-3">
              <span className="material-symbols-outlined text-sm text-[#f97316]">school</span>
              <span>{t("schoolPartnersBadge")}</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              {t("schoolPartnersTitle")}
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2 font-normal">
              {t("schoolPartnersSub")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {schools.map((sc, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#f97316]/60 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center group"
              >
                {sc.logo ? (
                  <div className="w-full h-16 flex items-center justify-center mb-3">
                    <img
                      src={sc.logo}
                      alt={sc.name[language] || sc.name.fr}
                      className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-all duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-[#e0f5fc] border border-[#b8e8f9] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[#2196c8] text-2xl">
                      school
                    </span>
                  </div>
                )}
                <span className="font-outfit font-extrabold text-sm text-[#0f172a] group-hover:text-[#2196c8] transition-colors line-clamp-1">
                  {sc.name[language] || sc.name.fr}
                </span>
                <span className="text-[11px] text-slate-500 font-medium mt-1 line-clamp-1">
                  {sc.type[language] || sc.type.fr}
                </span>
                <span className="text-[10px] text-[#c2410c] font-bold bg-[#fff7ed] border border-[#fed7aa] px-2.5 py-0.5 rounded-md mt-2">
                  {sc.wilaya[language] || sc.wilaya.fr}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA BANNER ── */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-gradient-to-r from-[#0f172a] via-[#14648e] to-[#2196c8] rounded-3xl p-8 sm:p-12 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#38b0e0]/25 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#f97316]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl relative z-10 text-center lg:text-left">
            <span className="text-[#fed7aa] font-bold text-xs uppercase tracking-wider">
              {t("schoolCtaTag")}
            </span>
            <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-white mt-1 leading-tight">
              {t("schoolCtaTitle")}
            </h2>
            <p className="text-sky-100 text-xs sm:text-sm mt-3 leading-relaxed">
              {t("schoolCtaDesc")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto relative z-10">
            <button
              onClick={handleSchoolAction}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-extrabold text-sm py-3.5 px-7 rounded-full shadow-lg shadow-[#f97316]/25 transition-all hover:scale-[1.03] cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span>{t("btnPublishTraining")}</span>
            </button>
            <Link
              href="/auth/register?role=training_center"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm py-3.5 px-6 rounded-full border border-white/25 transition-all"
            >
              <span>{t("schoolBtnCreateAccountShort")}</span>
              <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
