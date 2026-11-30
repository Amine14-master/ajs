"use client";

import { useEffect, useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { rtdb } from "@/lib/firebase";
import { ref, onValue, get } from "firebase/database";
import { useAuth } from "@/context/AuthContext";
import { submitApplication, TrainingAdvertisement } from "@/lib/db";
import { useRouter, useSearchParams } from "next/navigation";
import { matchesFuzzyQuery } from "@/lib/searchUtils";
import {
  Job,
  ALL_WILAYAS,
  ALL_CONTRACTS,
  DEFAULT_JOBS,
  JobDetailModal,
  JobsHeaderBanner,
  JobsFilterSidebar,
  JobsSponsoredAd,
  JobCard,
} from "@/components/jobs";

function JobsPageContent() {
  const searchParams = useSearchParams();
  return <JobsPageInner key={searchParams.toString()} />;
}

function JobsPageInner() {
  const { user, role } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQ = searchParams.get("q") || searchParams.get("category") || "";
  const initialLocParam = searchParams.get("wilaya") || searchParams.get("location") || "";
  const matchedInitialWilaya = initialLocParam
    ? ALL_WILAYAS.find((w) => matchesFuzzyQuery(w, initialLocParam)) || "Toutes les wilayas"
    : "Toutes les wilayas";
  const initialTypeParam = searchParams.get("type") || "";
  const matchedInitialContract = ALL_CONTRACTS.includes(initialTypeParam)
    ? initialTypeParam
    : "Tous les contrats";
  const initialJobId = searchParams.get("job") || "";

  const [jobs, setJobs] = useState<Job[]>(DEFAULT_JOBS);
  const [loading, setLoading] = useState(false);
  const [approvedAds, setApprovedAds] = useState<TrainingAdvertisement[]>([]);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState(
    initialLocParam && matchedInitialWilaya === "Toutes les wilayas"
      ? (initialQ ? `${initialQ} ${initialLocParam}` : initialLocParam)
      : initialQ
  );
  const [selectedWilaya, setSelectedWilaya] = useState(matchedInitialWilaya);
  const [selectedContract, setSelectedContract] = useState(matchedInitialContract);
  const [selectedJobModal, setSelectedJobModal] = useState<Job | null>(
    () => (initialJobId ? DEFAULT_JOBS.find((j) => j.id === initialJobId) || null : null)
  );
  const [dismissedUrlJob, setDismissedUrlJob] = useState(false);

  // Application feedback state
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const jobsRef = ref(rtdb, "jobs");
    const compsRef = ref(rtdb, "company_profiles");

    let rawJobs: Record<string, Partial<Job>> = {};
    let rawComps: Record<string, { companyName?: string; logoUrl?: string }> = {};

    const syncJobs = () => {
      const list: Job[] = [];
      for (const [id, val] of Object.entries(rawJobs)) {
        const comp = val.companyId ? rawComps[val.companyId] : null;
        const realName = comp?.companyName?.trim() || val.companyName?.trim() || "Entreprise Partenaire";
        const realLogo = comp?.logoUrl || val.logoUrl || val.companyLogo || "";
        list.push({
          title: val.title || "Offre d'emploi",
          description: val.description || "",
          companyId: val.companyId || "",
          location: val.location || "Algérie",
          contractType: val.contractType || "CDI",
          createdAt: val.createdAt || 0,
          ...val,
          id,
          companyName: realName,
          logoUrl: realLogo,
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      const existingIds = new Set(list.map((j) => j.id));
      const merged = [...list, ...DEFAULT_JOBS.filter((j) => !existingIds.has(j.id))];
      setJobs(merged);
      setLoading(false);
    };

    const unsubJobs = onValue(jobsRef, (snap) => {
      rawJobs = snap.exists() ? snap.val() : {};
      syncJobs();
    });

    const unsubComps = onValue(compsRef, (snap) => {
      rawComps = snap.exists() ? snap.val() : {};
      syncJobs();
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

    if (user && role === "candidate") {
      const appRef = ref(rtdb, `candidate_applications/${user.uid}`);
      get(appRef).then((snap) => {
        if (snap.exists()) {
          setAppliedJobs(Object.keys(snap.val()));
        }
      });
    }

    return () => {
      unsubJobs();
      unsubComps();
      unsubAds();
    };
  }, [user, role]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleApply = async (job: Job) => {
    if (!user) {
      showToast("Veuillez vous connecter en tant que candidat pour postuler.");
      setTimeout(() => router.push("/auth/login"), 1500);
      return;
    }

    if (role !== "candidate") {
      showToast("Seuls les comptes Candidats peuvent postuler aux offres.");
      return;
    }

    if (appliedJobs.includes(job.id)) {
      showToast("Vous avez déjà postulé à cette offre.");
      return;
    }

    setApplying(true);
    try {
      let candName = "Candidat";
      let candTitle = "";
      const candSnap = await get(ref(rtdb, `candidate_profiles/${user.uid}`));
      if (candSnap.exists()) {
        const cVal = candSnap.val();
        candName = `${cVal.firstName || ""} ${cVal.lastName || ""}`.trim() || "Candidat";
        candTitle = cVal.title || "";
      }
      await submitApplication({
        candidateId: user.uid,
        candidateName: candName,
        candidateTitle: candTitle,
        candidateEmail: user.email || "",
        jobId: job.id,
        jobTitle: job.title,
        companyId: job.companyId || "",
        companyName: job.companyName || "Entreprise",
      });
      setAppliedJobs((prev) => [...prev, job.id]);
      showToast(`Candidature envoyée à ${job.companyName || "l'entreprise"} !`);
      setSelectedJobModal(null);
    } catch {
      showToast("Erreur lors de l'envoi de la candidature.");
    } finally {
      setApplying(false);
    }
  };

  const activeJobModal =
    selectedJobModal ||
    (!dismissedUrlJob && initialJobId ? jobs.find((j) => j.id === initialJobId) || null : null);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchableFields = `${job.title || ""} ${job.companyName || ""} ${job.location || ""} ${job.sector || ""} ${job.description || ""} ${(job.skills || []).join(" ")}`;
      const matchesSearch = !searchQuery || matchesFuzzyQuery(searchableFields, searchQuery);

      let matchesWilaya = true;
      if (selectedWilaya !== "Toutes les wilayas") {
        if (selectedWilaya === "Remote") {
          matchesWilaya =
            (job.location || "").toLowerCase().includes("remote") ||
            (job.location || "").toLowerCase().includes("télétravail");
        } else {
          const cleanName = selectedWilaya.includes(" - ")
            ? selectedWilaya.split(" - ")[1]
            : selectedWilaya;
          matchesWilaya = matchesFuzzyQuery(job.location || "", cleanName);
        }
      }

      const matchesContract =
        selectedContract === "Tous les contrats" || job.contractType === selectedContract;

      return matchesSearch && matchesWilaya && matchesContract;
    });
  }, [jobs, searchQuery, selectedWilaya, selectedContract]);

  const timeAgo = (ts?: number) => {
    if (!ts) return "Récent";
    const diff = Date.now() - ts;
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "Il y a quelques minutes";
    if (hours < 24) return `Il y a ${hours}h`;
    const days = Math.floor(hours / 24);
    return `Il y a ${days}j`;
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#0f172a] flex flex-col">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0f172a] text-white px-5 py-3.5 rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.16)] flex items-center gap-3 border border-[#f97316]/40">
          <span className="material-symbols-outlined text-[#f97316] text-xl">verified</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* JOB DETAILS MODAL */}
      <JobDetailModal
        job={activeJobModal}
        applied={activeJobModal ? appliedJobs.includes(activeJobModal.id) : false}
        applying={applying}
        timeAgo={timeAgo}
        onClose={() => {
          setSelectedJobModal(null);
          setDismissedUrlJob(true);
        }}
        onApply={handleApply}
      />

      {/* HERO HEADER BANNER */}
      <JobsHeaderBanner
        jobsCount={jobs.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedWilaya={selectedWilaya}
        setSelectedWilaya={setSelectedWilaya}
        selectedContract={selectedContract}
        setSelectedContract={setSelectedContract}
        jobs={jobs}
      />

      {/* MAIN CONTENT & FILTERS SIDEBAR */}
      <main className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8 flex-1 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <JobsFilterSidebar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedWilaya={selectedWilaya}
            setSelectedWilaya={setSelectedWilaya}
            selectedContract={selectedContract}
            setSelectedContract={setSelectedContract}
          />

          {/* Jobs List Grid */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-extrabold text-[#0f172a] text-base sm:text-lg font-outfit flex items-center gap-2">
                <span>
                  {filteredJobs.length} Offre{filteredJobs.length > 1 ? "s" : ""} d&apos;emploi disponible{filteredJobs.length > 1 ? "s" : ""}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa] text-xs font-black">
                  Actif
                </span>
              </h2>
              <span className="text-xs font-medium text-slate-500 hidden sm:inline">
                Classées par date de publication
              </span>
            </div>

            {/* Active Filters Bar */}
            {(searchQuery || selectedWilaya !== "Toutes les wilayas" || selectedContract !== "Tous les contrats") && (
              <div className="flex flex-wrap items-center gap-2 p-3 bg-white rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider mr-1">
                  Filtres actifs :
                </span>
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#e0f5fc] text-[#14648e] text-xs font-bold border border-[#b8e8f9]">
                    <span>Recherche : &quot;{searchQuery}&quot;</span>
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="w-4 h-4 rounded-full bg-[#2196c8]/20 hover:bg-[#2196c8] hover:text-white text-[#14648e] flex items-center justify-center text-[10px] cursor-pointer"
                    >
                      ✕
                    </button>
                  </span>
                )}
                {selectedWilaya !== "Toutes les wilayas" && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#e0f5fc] text-[#14648e] text-xs font-bold border border-[#b8e8f9]">
                    <span>Wilaya : {selectedWilaya}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedWilaya("Toutes les wilayas")}
                      className="w-4 h-4 rounded-full bg-[#2196c8]/20 hover:bg-[#2196c8] hover:text-white text-[#14648e] flex items-center justify-center text-[10px] cursor-pointer"
                    >
                      ✕
                    </button>
                  </span>
                )}
                {selectedContract !== "Tous les contrats" && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#fff7ed] text-[#c2410c] text-xs font-bold border border-[#fed7aa]">
                    <span>Contrat : {selectedContract}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedContract("Tous les contrats")}
                      className="w-4 h-4 rounded-full bg-[#f97316]/20 hover:bg-[#f97316] hover:text-white text-[#c2410c] flex items-center justify-center text-[10px] cursor-pointer"
                    >
                      ✕
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedWilaya("Toutes les wilayas");
                    setSelectedContract("Tous les contrats");
                  }}
                  className="text-xs font-bold text-[#c2410c] hover:text-rose-600 transition-colors ml-auto cursor-pointer"
                >
                  Tout effacer
                </button>
              </div>
            )}

            {/* SPONSORED FORMATION SPOTLIGHT */}
            {approvedAds.length > 0 && <JobsSponsoredAd ad={approvedAds[0]} />}

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-3 border-[#2196c8] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {filteredJobs.map((job, idx) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.25) }}
                  >
                    <JobCard
                      job={job}
                      alreadyApplied={appliedJobs.includes(job.id)}
                      timeAgo={timeAgo}
                      onSelect={() => setSelectedJobModal(job)}
                      onApply={() => handleApply(job)}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 sm:p-16 text-center border border-slate-200 shadow-xs max-w-xl mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-[#fff7ed] text-[#f97316] flex items-center justify-center mx-auto mb-4 border border-[#fed7aa]">
                  <span className="material-symbols-outlined text-3xl">
                    {jobs.length === 0 ? "work_outline" : "search_off"}
                  </span>
                </div>
                <h3 className="font-semibold text-base sm:text-lg text-[#0f172a] mb-1.5 font-outfit">
                  {jobs.length === 0
                    ? "Aucune offre d'emploi active actuellement"
                    : "Aucune offre ne correspond à votre recherche"}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
                  {jobs.length === 0
                    ? "Les entreprises partenaires publient régulièrement de nouvelles opportunités. Créez votre profil pour être alerté dès la mise en ligne !"
                    : "Essayez de réinitialiser vos critères de recherche ou de modifier la wilaya sélectionnée."}
                </p>
                {jobs.length > 0 ? (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedWilaya("Toutes les wilayas");
                      setSelectedContract("Tous les contrats");
                    }}
                    className="bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white px-6 py-2.5 rounded-xl text-xs font-extrabold transition-all shadow-md shadow-[#f97316]/20 cursor-pointer"
                  >
                    Réinitialiser les filtres
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/auth/register"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md"
                    >
                      <span>Créer mon profil</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                    <Link
                      href="/auth/login"
                      className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-xs font-bold transition-colors"
                    >
                      <span>Espace Recruteur</span>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#2196c8] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <JobsPageContent />
    </Suspense>
  );
}
