"use client";

import { useState, useEffect } from "react";
import { rtdb } from "@/lib/firebase";
import { ref, onValue } from "firebase/database";
import { animate } from "animejs";
import { TrainingAdvertisement } from "@/lib/db";
import {
  LiveJob,
  StatItem,
  CategoryItem,
  PartnerItem,
  HomeHero,
  HomeSummitAbout,
  HomeSmartFilters,
  HomeSponsoredAds,
  HomeFeaturedJobs,
  HomeRegionAndFunction,
  HomeTalentSpotlight,
  HomeCategories,
  HomePartners,
  HomeCta,
} from "@/components/home";

export default function HomePage() {
  const [liveJobs, setLiveJobs] = useState<LiveJob[]>([]);
  const [approvedAds, setApprovedAds] = useState<TrainingAdvertisement[]>([]);

  useEffect(() => {
    const jobsRef = ref(rtdb, "jobs");
    const compsRef = ref(rtdb, "company_profiles");

    let rawJobs: Record<string, any> = {};
    let rawComps: Record<string, any> = {};

    const syncLiveJobs = () => {
      const list: LiveJob[] = [];
      for (const [id, val] of Object.entries(rawJobs)) {
        const comp = val.companyId ? rawComps[val.companyId] : null;
        list.push({
          id,
          ...val,
          companyName: comp?.companyName?.trim() || val.companyName?.trim() || "Entreprise Partenaire",
          logoUrl: comp?.logoUrl || val.logoUrl || val.companyLogo || "",
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setLiveJobs(list.slice(0, 6));
    };

    const unsub = onValue(jobsRef, (snap) => {
      rawJobs = snap.exists() ? snap.val() : {};
      syncLiveJobs();
    });

    const unsubComps = onValue(compsRef, (snap) => {
      rawComps = snap.exists() ? snap.val() : {};
      syncLiveJobs();
    });

    const adsRef = ref(rtdb, "training_advertisements");
    const unsubAds = onValue(adsRef, (snap) => {
      const list: TrainingAdvertisement[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const item = { id: child.key!, ...child.val() };
          if (item.status === "approved") {
            list.push(item);
          }
        });
      }
      setApprovedAds(list);
    });

    try {
      animate(".hero-orb", {
        scale: [1, 1.12, 1],
        opacity: [0.15, 0.28, 0.15],
        duration: 7000,
        loop: true,
        ease: "inOutSine",
      });
    } catch {
      // fallback smoothly if SSR or DOM not ready
    }

    return () => {
      unsub();
      unsubAds();
    };
  }, []);

  const stats: StatItem[] = [
    { value: "15 400+", label: "Candidats Qualifiés", icon: "groups", bg: "bg-sky-50", color: "text-[#2196c8]" },
    { value: "1 350+", label: "Offres d'Emploi Actives", icon: "work", bg: "bg-orange-50", color: "text-[#ed952b]" },
    { value: "480+", label: "Entreprises Partenaires", icon: "business", bg: "bg-emerald-50", color: "text-emerald-600" },
    { value: "58", label: "Wilayas d'Algérie Couvertes", icon: "verified", bg: "bg-purple-50", color: "text-purple-600" },
  ];

  const categories: CategoryItem[] = [
    { icon: "computer", label: "IT & Logiciels", count: "340 offres", bg: "bg-blue-500/10", iconColor: "text-blue-600" },
    { icon: "architecture", label: "Ingénierie & BTP", count: "285 offres", bg: "bg-amber-500/10", iconColor: "text-amber-600" },
    { icon: "propane", label: "Énergie & Pétrole", count: "190 offres", bg: "bg-emerald-500/10", iconColor: "text-emerald-600" },
    { icon: "campaign", label: "Marketing & Digital", count: "210 offres", bg: "bg-purple-500/10", iconColor: "text-purple-600" },
    { icon: "account_balance", label: "Finance & Comptabilité", count: "165 offres", bg: "bg-rose-500/10", iconColor: "text-rose-600" },
    { icon: "health_and_safety", label: "Santé & Pharma", count: "140 offres", bg: "bg-teal-500/10", iconColor: "text-teal-600" },
    { icon: "local_shipping", label: "Logistique & Supply", count: "120 offres", bg: "bg-indigo-500/10", iconColor: "text-indigo-600" },
    { icon: "support_agent", label: "Service Client & RH", count: "115 offres", bg: "bg-orange-500/10", iconColor: "text-orange-600" },
  ];

  const partners: PartnerItem[] = [
    { name: "Sonatrach", tag: "Énergie" },
    { name: "Cevital", tag: "Industrie" },
    { name: "Ooredoo", tag: "Télécom" },
    { name: "Sanofi", tag: "Pharma" },
    { name: "BNP Paribas", tag: "Banque" },
    { name: "Djezzy", tag: "Digital" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      {/* 1. Luminous Hero with summit video, photo card, and info bar */}
      <HomeHero stats={stats} />

      {/* 2. Real AJS Event Photography, 4 Pillars & Institutional Patronage */}
      <HomeSummitAbout />

      {/* 3. Une manière intelligente de dénicher des offres (EmploiPartner Inspiration) */}
      <HomeSmartFilters />

      {/* 4. Approved Training Ads Spotlight */}
      <HomeSponsoredAds approvedAds={approvedAds} />

      {/* 5. Featured Jobs Showcase */}
      <HomeFeaturedJobs jobs={liveJobs} />

      {/* 6. Annonces par Région & par Fonction (EmploiPartner Inspiration) */}
      <HomeRegionAndFunction />

      {/* 7. Laissez les offres venir à vous (Candidate Spotlight from EmploiPartner) */}
      <HomeTalentSpotlight />

      {/* 8. Job Sectors & Categories */}
      <HomeCategories categories={categories} />

      {/* 9. Summit Exhibitor Partners */}
      <HomePartners partners={partners} />

      {/* 10. Unified 3 Role Portals (Candidats, Recruteurs, Écoles) */}
      <HomeCta />
    </div>
  );
}
