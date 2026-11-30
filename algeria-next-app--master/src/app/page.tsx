"use client";

import { useState, useEffect } from "react";
import { rtdb } from "@/lib/firebase";
import { ref, onValue } from "firebase/database";
import { TrainingAdvertisement } from "@/lib/db";
import {
  LiveJob,
  StatItem,
  CategoryItem,
  PartnerItem,
  HomeHero,
  HomeFeaturedJobs,
  HomeSummitAbout,
  HomeCategories,
  HomeSponsoredAds,
  HomePartners,
  HomeCta,
} from "@/components/home";

export default function HomePage() {
  const [liveJobs, setLiveJobs] = useState<LiveJob[]>([]);
  const [approvedAds, setApprovedAds] = useState<TrainingAdvertisement[]>([]);

  useEffect(() => {
    const jobsRef = ref(rtdb, "jobs");
    const compsRef = ref(rtdb, "company_profiles");

    let rawJobs: Record<string, Partial<LiveJob> & { companyId?: string; companyLogo?: string }> = {};
    let rawComps: Record<string, { companyName?: string; logoUrl?: string }> = {};

    const syncLiveJobs = () => {
      const list: LiveJob[] = [];
      for (const [id, val] of Object.entries(rawJobs)) {
        const comp = val.companyId ? rawComps[val.companyId] : null;
        list.push({
          title: val.title || "Offre d'emploi",
          location: val.location || "Algérie",
          ...val,
          id,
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

    return () => {
      unsub();
      unsubComps();
      unsubAds();
    };
  }, []);

  const stats: StatItem[] = [
    { value: "15 400+", label: "Candidats Inscrits", icon: "groups", bg: "bg-[#e0f5fc]", color: "text-[#2196c8]" },
    { value: "1 350+", label: "Offres Actives", icon: "work", bg: "bg-[#fff7ed]", color: "text-[#f97316]" },
    { value: "480+", label: "Entreprises", icon: "business", bg: "bg-[#e0f5fc]", color: "text-[#2196c8]" },
    { value: "58", label: "Wilayas Couvertes", icon: "location_on", bg: "bg-[#fff7ed]", color: "text-[#f97316]" },
  ];

  const categories: CategoryItem[] = [
    { icon: "computer", label: "IT & Logiciels", count: "340 offres", bg: "bg-[#e0f5fc]", iconColor: "text-[#2196c8]" },
    { icon: "architecture", label: "Ingénierie & BTP", count: "285 offres", bg: "bg-[#fff7ed]", iconColor: "text-[#f97316]" },
    { icon: "propane", label: "Énergie & Pétrole", count: "190 offres", bg: "bg-[#e0f5fc]", iconColor: "text-[#2196c8]" },
    { icon: "campaign", label: "Marketing & Vente", count: "210 offres", bg: "bg-[#fff7ed]", iconColor: "text-[#f97316]" },
    { icon: "account_balance", label: "Finance & Audit", count: "165 offres", bg: "bg-[#e0f5fc]", iconColor: "text-[#2196c8]" },
    { icon: "health_and_safety", label: "Santé & Pharma", count: "140 offres", bg: "bg-[#fff7ed]", iconColor: "text-[#f97316]" },
    { icon: "local_shipping", label: "Logistique & Supply", count: "120 offres", bg: "bg-[#e0f5fc]", iconColor: "text-[#2196c8]" },
    { icon: "support_agent", label: "RH & Recrutement", count: "115 offres", bg: "bg-[#fff7ed]", iconColor: "text-[#f97316]" },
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
    <div className="flex flex-col min-h-screen bg-[#f9fafb]">
      {/* 1. Hero: Search by Job, Wilaya & Contract + Quick Metrics */}
      <HomeHero stats={stats} />

      {/* 2. Featured & Live Job Opportunities */}
      <HomeFeaturedJobs jobs={liveJobs} />

      {/* 3. Simple 3-Step Recruitment Workflow */}
      <HomeSummitAbout />

      {/* 4. Sectors Matrix & Popular Wilayas */}
      <HomeCategories categories={categories} />

      {/* 5. Approved Training Programs Spotlight (Conditional) */}
      <HomeSponsoredAds approvedAds={approvedAds} />

      {/* 6. Trusted Employer Partners Social Proof */}
      <HomePartners partners={partners} />

      {/* 7. Conversion Cards: Candidats & Recruteurs */}
      <HomeCta />
    </div>
  );
}
