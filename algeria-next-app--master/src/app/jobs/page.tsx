"use client";

import { useEffect, useState, useMemo, Suspense } from "react";
import Link from "next/link";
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
  JobDetailModal,
  JobsHeaderBanner,
  JobsFilterSidebar,
  JobsSponsoredAd,
  JobCard,
} from "@/components/jobs";

function JobsPageContent() {
  const { user, role } = useAuth();
  const router = useRouter();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [approvedAds, setApprovedAds] = useState<TrainingAdvertisement[]>([]);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWilaya, setSelectedWilaya] = useState("Toutes les wilayas");
  const [selectedContract, setSelectedContract] = useState("Tous les contrats");
  const [selectedJobModal, setSelectedJobModal] = useState<Job | null>(null);

  // Application feedback state
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const jobsRef = ref(rtdb, "jobs");
    const compsRef = ref(rtdb, "company_profiles");

    let rawJobs: Record<string, any> = {};
    let rawComps: Record<string, any> = {};

    const syncJobs = () => {
      const list: Job[] = [];
      for (const [id, val] of Object.entries(rawJobs)) {
        const comp = val.companyId ? rawComps[val.companyId] : null;
        const realName = comp?.companyName?.trim() || val.companyName?.trim() || "Entreprise Partenaire";
        const realLogo = comp?.logoUrl || val.logoUrl || val.companyLogo || "";
        list.push({
          id,
          ...val,
          companyName: realName,
          logoUrl: realLogo,
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setJobs(list);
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
      showToast(`🎉 Candidature envoyée à ${job.companyName || "l'entreprise"} !`);
      setSelectedJobModal(null);
    } catch {
      showToast("Erreur lors de l'envoi de la candidature.");
    } finally {
      setApplying(false);
    }
  };

  const searchParams = useSearchParams();

  useEffect(() => {
    const q = searchParams.get("q");
    const loc = searchParams.get("location");
    const type = searchParams.get("type");

    if (q) setSearchQuery(q);
    if (loc) {
      const match = ALL_WILAYAS.find((w) => matchesFuzzyQuery(w, loc));
      if (match) setSelectedWilaya(match);
      else setSearchQuery((prev) => (prev ? `${prev} ${loc}` : loc));
    }
    if (type) setSelectedContract(type);
  }, [searchParams]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchableFields = `${job.title || ""} ${job.companyName || ""} ${job.location || ""} ${job.description || ""} ${(job.skills || []).join(" ")}`;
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
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.12)] flex items-center gap-3 border border-slate-700">
          <span className="material-symbols-outlined text-orange-500 text-xl">verified</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* JOB DETAILS MODAL */}
      <JobDetailModal
        job={selectedJobModal}
        applied={selectedJobModal ? appliedJobs.includes(selectedJobModal.id) : false}
        applying={applying}
        timeAgo={timeAgo}
        onClose={() => setSelectedJobModal(null)}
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
      <main className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8 flex-1">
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
              <h2 className="font-semibold text-slate-900 text-base sm:text-lg">
                {filteredJobs.length} Offre{filteredJobs.length > 1 ? "s" : ""} disponible{filteredJobs.length > 1 ? "s" : ""}
              </h2>
              <span className="text-xs font-medium text-slate-500">
                Classées par date de publication
              </span>
            </div>

            {/* SPONSORED FORMATION SPOTLIGHT */}
            {approvedAds.length > 0 && <JobsSponsoredAd ad={approvedAds[0]} />}

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    alreadyApplied={appliedJobs.includes(job.id)}
                    timeAgo={timeAgo}
                    onSelect={() => setSelectedJobModal(job)}
                    onApply={() => handleApply(job)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 sm:p-16 text-center border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] max-w-xl mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-sky-50 text-[#2196c8] flex items-center justify-center mx-auto mb-4 border border-sky-100">
                  <span className="material-symbols-outlined text-3xl">
                    {jobs.length === 0 ? "work_outline" : "search_off"}
                  </span>
                </div>
                <h3 className="font-semibold text-base sm:text-lg text-slate-900 mb-1.5 font-outfit">
                  {jobs.length === 0
                    ? "Aucune offre d'emploi active actuellement"
                    : "Aucune offre ne correspond à votre recherche"}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
                  {jobs.length === 0
                    ? "Les recruteurs partenaires finalisent leurs campagnes de recrutement pour le sommet. Créez votre profil pour être prévenu en avant-première !"
                    : "Essayez de réinitialiser vos critères de recherche ou de modifier la wilaya sélectionnée."}
                </p>
                {jobs.length > 0 ? (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedWilaya("Toutes les wilayas");
                      setSelectedContract("Tous les contrats");
                    }}
                    className="bg-[#2196c8] hover:bg-[#14648e] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-cyan-600/20 cursor-pointer"
                  >
                    Réinitialiser les filtres
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/auth/register"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2196c8] to-[#14648e] hover:from-[#E8961E] hover:to-[#ea580c] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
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
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <JobsPageContent />
    </Suspense>
  );
}
