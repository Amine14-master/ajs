"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { rtdb } from "@/lib/firebase";
import { ref, onValue, get, remove, update } from "firebase/database";
import {
  approveRecruiter,
  rejectRecruiter,
  setRecruiterStatus,
  registerAdmin,
  TrainingAdvertisement,
  updateAdvertisementStatus,
  deleteTrainingAdvertisement,
  TrainingCenterProfile,
  TrainingCourse,
  updateTrainingCenterProfile,
} from "@/lib/db";
import { getFirebaseErrorMessage } from "@/lib/authErrors";
import Link from "next/link";
import {
  AdminTab,
  AdminAuthGate,
  AdminHeader,
  AdminSidebar,
  AdminApprovalsTab,
  AdminTrainingCentersTab,
  AdminAdvertisementsTab,
  AdminJobsTab,
  AdminCandidatesTab,
  AdminAnalyticsTab,
  AdminCvModal,
  AdminRejectAdModal,
  AdminCenterCoursesModal,
} from "@/components/dashboard/admin";


interface PendingRecruiter {
  uid: string;
  companyName: string;
  email: string;
  location: string;
  description: string;
  sector?: string;
  status?: "pending" | "approved" | "rejected";
}

interface AdminJob {
  id: string;
  title?: string;
  companyName?: string;
  location?: string;
  contractType?: string;
  sector?: string;
  skills?: string[];
  createdAt?: number;
}

interface AdminCandidate {
  uid: string;
  firstName?: string;
  lastName?: string;
  title?: string;
  location?: string;
  skills?: string[];
  cvUrl?: string;
}

interface AdminApplication {
  id: string;
  jobId: string;
  status?: string;
}

export default function AdminPortalPage() {
  const { user, role, loading, signIn, signUp, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("approvals");
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [demoMode, setDemoMode] = useState<boolean>(false);
  const [pending, setPending] = useState<PendingRecruiter[]>([]);
  const [allRecruiters, setAllRecruiters] = useState<PendingRecruiter[]>([]);
  const [recruiterFilter, setRecruiterFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");
  const [realJobs, setRealJobs] = useState<AdminJob[]>([]);
  const [realCandidates, setRealCandidates] = useState<AdminCandidate[]>([]);
  const [realApplications, setRealApplications] = useState<AdminApplication[]>([]);
  const [realApplicationsCount, setRealApplicationsCount] = useState<number>(0);
  const [advertisements, setAdvertisements] = useState<TrainingAdvertisement[]>([]);
  const [adFilter, setAdFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");
  const [rejectModalAd, setRejectModalAd] = useState<TrainingAdvertisement | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [trainingCenters, setTrainingCenters] = useState<TrainingCenterProfile[]>([]);
  const [centerCourses, setCenterCourses] = useState<TrainingCourse[]>([]);
  const [centerFilter, setCenterFilter] = useState<"all" | "approved" | "pending">("all");
  const [centerSearch, setCenterSearch] = useState<string>("");
  const [selectedCenterForCourses, setSelectedCenterForCourses] = useState<TrainingCenterProfile | null>(null);
  const [processing, setProcessing] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewingCv, setViewingCv] = useState<{ name: string; url: string } | null>(null);

  const handleDownloadCv = (url: string, candidateName: string) => {
    let ext = "pdf";
    if (url.startsWith("data:image/png")) ext = "png";
    else if (url.startsWith("data:image/jpeg") || url.startsWith("data:image/jpg")) ext = "jpg";
    else if (url.startsWith("data:image/webp")) ext = "webp";

    const a = document.createElement("a");
    a.href = url;
    a.download = `CV_${candidateName.replace(/\s+/g, "_")}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Auth Form states for restricted Admin login (Joe@gmail.com / djalildjt)
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Check if current user is admin - strictly Joe@gmail.com
  const isAdmin = user?.email?.toLowerCase() === "joe@gmail.com";

  const realWilayaDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    const addLoc = (loc?: string) => {
      if (!loc) return;
      const raw = loc.split(",")[0].split("-")[0].split("(")[0].trim().toLowerCase();
      if (!raw) return;
      const clean = raw.charAt(0).toUpperCase() + raw.slice(1);
      counts[clean] = (counts[clean] || 0) + 1;
    };

    if (realApplications.length > 0) {
      realApplications.forEach((app) => {
        const job = realJobs.find((j) => j.id === app.jobId);
        addLoc(job?.location || "Alger");
      });
    } else {
      realJobs.forEach((j) => addLoc(j.location || "Alger"));
    }

    const entries = Object.entries(counts);
    if (entries.length === 0) return [];
    const total = entries.reduce((sum, [, c]) => sum + c, 0);
    return entries
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / (total || 1)) * 100),
      }));
  }, [realApplications, realJobs]);

  const realSectorDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    const addSec = (sec?: string) => {
      if (!sec) return;
      const raw = sec.split("/")[0].trim().toLowerCase();
      if (!raw) return;
      const clean = raw.charAt(0).toUpperCase() + raw.slice(1);
      counts[clean] = (counts[clean] || 0) + 1;
    };

    if (realApplications.length > 0) {
      realApplications.forEach((app) => {
        const job = realJobs.find((j) => j.id === app.jobId);
        addSec(job?.sector || "Général");
      });
    } else {
      realJobs.forEach((j) => addSec(j.sector || "Général"));
    }

    const entries = Object.entries(counts);
    if (entries.length === 0) return [];
    const total = entries.reduce((sum, [, c]) => sum + c, 0);
    return entries
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / (total || 1)) * 100),
      }));
  }, [realApplications, realJobs]);

  const marketInsights = useMemo(() => {
    // 1. Top Demanded Skills (from realJobs)
    const jobSkillsCount: Record<string, number> = {};
    realJobs.forEach(job => {
        if (job.skills && Array.isArray(job.skills)) {
            job.skills.forEach((skill: string) => {
                const s = skill.trim().toLowerCase();
                if (s) jobSkillsCount[s] = (jobSkillsCount[s] || 0) + 1;
            });
        }
    });
    const topDemanded = Object.entries(jobSkillsCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([skill, count]) => ({ skill, count }));

    // 2. Top Available Skills (from realCandidates)
    const candidateSkillsCount: Record<string, number> = {};
    realCandidates.forEach(c => {
        if (c.skills && Array.isArray(c.skills)) {
            c.skills.forEach(skill => {
                const s = skill.trim().toLowerCase();
                if (s) candidateSkillsCount[s] = (candidateSkillsCount[s] || 0) + 1;
            });
        }
    });
    const topAvailable = Object.entries(candidateSkillsCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([skill, count]) => ({ skill, count }));

    // 3. Rare Skills (Gap)
    const demandedList = Object.entries(jobSkillsCount).sort((a, b) => b[1] - a[1]).slice(0, 20);
    const rareSkills = demandedList
        .filter(([s, c]) => (candidateSkillsCount[s] || 0) <= Math.max(1, c / 2)) // Demand is at least 2x Supply
        .slice(0, 3)
        .map(([skill, count]) => ({ skill, demand: count, supply: candidateSkillsCount[skill] || 0 }));

    return { topDemanded, topAvailable, rareSkills };
  }, [realJobs, realCandidates]);

  useEffect(() => {
    if (!user || !isAdmin) return;
    const companiesRef = ref(rtdb, "company_profiles");
    const unsubCompanies = onValue(companiesRef, async (snap) => {
      if (!snap.exists()) {
        setAllRecruiters([]);
        setPending([]);
        return;
      }
      const companiesVal = snap.val();
      const uids = Object.keys(companiesVal);
      const list: PendingRecruiter[] = [];
      for (const uid of uids) {
        try {
          const userSnap = await get(ref(rtdb, `users/${uid}`));
          const userData = userSnap.exists() ? userSnap.val() : {};
          const comp = companiesVal[uid];
          list.push({
            uid,
            companyName: comp.companyName || "Entreprise Enregistrée",
            email: userData.email || "",
            location: comp.location || "Algérie",
            description: comp.description || "",
            sector: comp.sector || "Entreprise",
            status: comp.status || "pending",
          });
        } catch {
          // Keep loop resilient
        }
      }
      setAllRecruiters(list);
      setPending(list.filter((c) => c.status === "pending"));
    });

    const jobsRef = ref(rtdb, "jobs");
    const unsubJobs = onValue(jobsRef, (snap) => {
      const list: AdminJob[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key!, ...child.val() });
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setRealJobs(list);
    });

    const candRef = ref(rtdb, "candidate_profiles");
    const unsubCand = onValue(candRef, (snap) => {
      const list: AdminCandidate[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ uid: child.key!, ...child.val() });
        });
      }
      setRealCandidates(list);
    });

    const appsRef = ref(rtdb, "applications");
    const unsubApps = onValue(appsRef, (snap) => {
      const list: AdminApplication[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key!, ...child.val() });
        });
      }
      setRealApplications(list);
      setRealApplicationsCount(list.length);
    });

    const adsRef = ref(rtdb, "training_advertisements");
    const unsubAds = onValue(adsRef, (snap) => {
      const list: TrainingAdvertisement[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key!, ...child.val() });
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setAdvertisements(list);
    });

    const centersRef = ref(rtdb, "training_center_profiles");
    const unsubCenters = onValue(centersRef, (snap) => {
      const list: TrainingCenterProfile[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ uid: child.key!, ...child.val() });
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setTrainingCenters(list);
    });

    const coursesRef = ref(rtdb, "training_courses");
    const unsubCourses = onValue(coursesRef, (snap) => {
      const list: TrainingCourse[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key!, ...child.val() });
        });
      }
      setCenterCourses(list);
    });

    return () => {
      unsubCompanies();
      unsubJobs();
      unsubCand();
      unsubApps();
      unsubAds();
      unsubCenters();
      unsubCourses();
    };
  }, [user, isAdmin]);

  const handleToggleCenterStatus = async (center: TrainingCenterProfile) => {
    const newStatus = center.status === "approved" ? "pending" : "approved";
    try {
      await updateTrainingCenterProfile(center.uid, { status: newStatus });
      showToast(
        newStatus === "approved"
          ? `✅ Établissement "${center.name}" approuvé & agréé !`
          : `⚠️ Établissement "${center.name}" placé en attente.`
      );
    } catch {
      showToast("❌ Erreur lors de la mise à jour du statut.");
    }
  };

  const handleApproveAd = async (adId: string, title?: string) => {
    try {
      await updateAdvertisementStatus(adId, "approved");
      showToast(`✅ Publicité "${title || adId}" approuvée et diffusée en ligne !`);
    } catch {
      showToast("❌ Erreur lors de l'approbation de la publicité.");
    }
  };

  const handleRejectAd = async () => {
    if (!rejectModalAd?.id) return;
    try {
      await updateAdvertisementStatus(rejectModalAd.id, "rejected", rejectReason);
      showToast(`⛔ Publicité refusée avec notification à l'école.`);
      setRejectModalAd(null);
      setRejectReason("");
    } catch {
      showToast("❌ Erreur lors du refus de la publicité.");
    }
  };

  const handleDeleteAd = async (adId: string) => {
    if (confirm("Voulez-vous supprimer définitivement cette publicité ?")) {
      try {
        await deleteTrainingAdvertisement(adId);
        showToast("🗑️ Publicité supprimée avec succès.");
      } catch {
        showToast("❌ Erreur lors de la suppression.");
      }
    }
  };

  const handleDeleteJob = async (jobId: string, jobTitle?: string) => {
    try {
      await remove(ref(rtdb, `jobs/${jobId}`));
      showToast(`✅ Offre "${jobTitle || jobId}" supprimée.`);
    } catch {
      showToast("❌ Erreur lors de la suppression de l'offre.");
    }
  };

  const handleToggleHighlightJob = async (jobId: string, currentHighlighted?: boolean, title?: string) => {
    try {
      await update(ref(rtdb, `jobs/${jobId}`), {
        isHighlighted: !currentHighlighted,
      });
      showToast(
        !currentHighlighted
          ? `✨ Offre "${title || jobId}" mise en avant !`
          : `Offre "${title || jobId}" retirée de la une.`
      );
    } catch {
      showToast("❌ Erreur lors de la mise à jour de la mise en avant.");
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    const cleanEmail = emailInput.trim().toLowerCase();
    if (cleanEmail !== "joe@gmail.com") {
      setAuthError("Accès refusé : Seul l'administrateur principal (Joe@gmail.com) est autorisé.");
      setAuthLoading(false);
      return;
    }

    if (passwordInput !== "djalildjt") {
      setAuthError("Mot de passe administrateur incorrect.");
      setAuthLoading(false);
      return;
    }

    try {
      try {
        await signIn(cleanEmail, passwordInput);
      } catch (signInErr: any) {
        if (
          signInErr?.code === "auth/user-not-found" ||
          signInErr?.code === "auth/invalid-credential"
        ) {
          try {
            await signUp(cleanEmail, passwordInput);
          } catch (signUpErr: any) {
            if (signUpErr?.code !== "auth/email-already-in-use") {
              throw signInErr;
            }
          }
        } else {
          throw signInErr;
        }
      }

      // Ensure admin role is written in RTDB for Joe
      const { auth: fbAuth } = await import("@/lib/firebase");
      if (fbAuth.currentUser) {
        await registerAdmin({
          uid: fbAuth.currentUser.uid,
          email: "joe@gmail.com",
          name: "Joe Admin",
        });
      }

      showToast("✅ Connexion Administrateur réussie");
    } catch (err: unknown) {
      setAuthError(getFirebaseErrorMessage(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleApprove = async (uid: string, companyName: string) => {
    setProcessing(uid);
    try {
      await approveRecruiter(uid);
      showToast(`✅ Recruteur "${companyName}" approuvé !`);
    } finally {
      setProcessing(null);
    }
  };

  const handleReject = async (uid: string, companyName: string) => {
    setProcessing(uid);
    try {
      await rejectRecruiter(uid);
      showToast(`⛔ Recruteur "${companyName}" refusé.`);
    } finally {
      setProcessing(null);
    }
  };

  const handleSetStatus = async (
    uid: string,
    companyName: string,
    status: "pending" | "approved" | "rejected"
  ) => {
    setProcessing(uid);
    try {
      await setRecruiterStatus(uid, status);
      const label =
        status === "approved" ? "approuvé" : status === "rejected" ? "refusé" : "remis en attente";
      showToast(`✅ Recruteur "${companyName}" ${label} !`);
    } catch {
      showToast("❌ Erreur lors de la mise à jour du statut.");
    } finally {
      setProcessing(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-[#3662e3] border-t-transparent rounded-full" />
      </div>
    );
  }

  // RESTRICTED ACCESS SCREEN
  if (!user || !isAdmin) {
    return (
      <AdminAuthGate
        authError={authError}
        setAuthError={setAuthError}
        authLoading={authLoading}
        emailInput={emailInput}
        setEmailInput={setEmailInput}
        passwordInput={passwordInput}
        setPasswordInput={setPasswordInput}
        onSubmit={handleAdminAuth}
        currentUserEmail={user?.email}
        onSignOut={signOut}
      />
    );
  }

  const filteredRecruiters = allRecruiters.filter((r) => {
    if (recruiterFilter === "all") return true;
    return (r.status || "pending") === recruiterFilter;
  });

  const stats = {
    totalJobs: realJobs.length,
    totalCandidates: realCandidates.length,
    pendingCount: pending.length,
  };

  const sidebarLinks = [
    {
      id: "approvals",
      label: "Approbations Recruteurs",
      icon: "how_to_reg",
      badge: pending.length,
      badgeColor: "bg-amber-100 text-amber-800 border border-amber-200",
    },
    {
      id: "training_centers",
      label: "Centres & Écoles Pro",
      icon: "school",
      badge: trainingCenters.length,
      badgeColor: "bg-indigo-100 text-indigo-800 border border-indigo-200",
    },
    {
      id: "advertisements",
      label: "Publicités & Sponsoring",
      icon: "campaign",
      badge: advertisements.filter((a) => a.status === "pending").length || undefined,
      badgeColor: "bg-orange-100 text-orange-800 border border-orange-200",
    },
    {
      id: "jobs",
      label: "Offres Publiées",
      icon: "work",
      badge: realJobs.length,
      badgeColor: "bg-blue-100 text-blue-800 border border-blue-200",
    },
    {
      id: "candidates",
      label: "Cvthèque & Talents",
      icon: "groups",
      badge: realCandidates.length,
      badgeColor: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    },
    {
      id: "analytics",
      label: "Analytiques Sommet 2026",
      icon: "analytics",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sora">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900/95 backdrop-blur-md text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in border border-slate-700/80">
          <span className="material-symbols-outlined text-[#ed952b] text-xl">verified</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* TOP FULL-WIDTH HEADER BAR */}
      <AdminHeader
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        activeTab={activeTab}
        adminEmail={user?.email}
      />

      {/* SIDEBAR */}
      <AdminSidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        sidebarCollapsed={sidebarCollapsed}
        userEmail={user?.email}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarLinks={sidebarLinks as any}
        onSignOut={signOut}
      />

      {/* MAIN CONTENT AREA */}
      <div
        className={`flex-1 pt-16 flex flex-col min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-72"
        }`}
      >
        <main className="p-4 sm:p-8 max-w-[1360px] w-full mx-auto flex-1 space-y-8">
          {/* KPI STATS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs relative overflow-hidden group hover:border-[#ed952b]/50 transition-all">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Recruteurs en attente
                </span>
                <span className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">pending_actions</span>
                </span>
              </div>
              <p className="font-extrabold text-2xl text-slate-900">{stats.pendingCount}</p>
              <span className="text-[11px] text-amber-600 font-medium mt-1 inline-block">
                {stats.pendingCount > 0 ? "⚠️ À valider" : "✅ À jour"}
              </span>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs relative overflow-hidden group hover:border-indigo-500/50 transition-all">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Centres & Écoles
                </span>
                <span className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">school</span>
                </span>
              </div>
              <p className="font-extrabold text-2xl text-slate-900">{trainingCenters.length}</p>
              <span className="text-[11px] text-indigo-600 font-semibold mt-1 inline-block">
                {centerCourses.length} formation{centerCourses.length > 1 ? "s" : ""} au catalogue
              </span>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs relative overflow-hidden group hover:border-orange-500/50 transition-all">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Publicités Écoles
                </span>
                <span className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">campaign</span>
                </span>
              </div>
              <p className="font-extrabold text-2xl text-slate-900">{advertisements.length}</p>
              <span className="text-[11px] text-orange-600 font-semibold mt-1 inline-block">
                {advertisements.filter((a) => a.status === "pending").length} en attente
              </span>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs relative overflow-hidden group hover:border-emerald-500/50 transition-all">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Offres Actives
                </span>
                <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">work</span>
                </span>
              </div>
              <p className="font-extrabold text-2xl text-slate-900">{stats.totalJobs}</p>
              <span className="text-[11px] text-slate-500 font-medium mt-1 inline-block">
                Offres réelles en ligne
              </span>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs relative overflow-hidden group hover:border-blue-500/50 transition-all">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Candidats Inscrits
                </span>
                <span className="w-9 h-9 rounded-xl bg-blue-50 text-[#3662e3] flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">groups</span>
                </span>
              </div>
              <p className="font-extrabold text-2xl text-slate-900">{stats.totalCandidates}</p>
              <span className="text-[11px] text-slate-500 font-medium mt-1 inline-block">
                {realApplicationsCount} candidature{realApplicationsCount > 1 ? "s" : ""}
              </span>
            </div>
          </div>

          {activeTab === "approvals" && (
            <AdminApprovalsTab
              allRecruiters={allRecruiters}
              filteredRecruiters={filteredRecruiters}
              recruiterFilter={recruiterFilter}
              setRecruiterFilter={setRecruiterFilter}
              onSetStatus={handleSetStatus}
              processing={processing}
            />
          )}

          {activeTab === "training_centers" && (
            <AdminTrainingCentersTab
              trainingCenters={trainingCenters}
              centerCourses={centerCourses}
              centerSearch={centerSearch}
              setCenterSearch={setCenterSearch}
              centerFilter={centerFilter}
              setCenterFilter={setCenterFilter}
              onSelectCenterForCourses={(center) => setSelectedCenterForCourses(center)}
              onToggleCenterStatus={handleToggleCenterStatus}
            />
          )}

          {activeTab === "advertisements" && (
            <AdminAdvertisementsTab
              advertisements={advertisements}
              adFilter={adFilter}
              setAdFilter={setAdFilter}
              onApproveAd={handleApproveAd}
              onOpenRejectModal={(ad) => setRejectModalAd(ad)}
              onDeleteAd={handleDeleteAd}
            />
          )}

          {activeTab === "jobs" && (
            <AdminJobsTab
              realJobs={realJobs}
              onToggleHighlightJob={handleToggleHighlightJob}
              onDeleteJob={handleDeleteJob}
            />
          )}

          {activeTab === "candidates" && (
            <AdminCandidatesTab
              realCandidates={realCandidates}
              onViewCv={(candidate) => setViewingCv(candidate)}
            />
          )}

          {activeTab === "analytics" && (
            <AdminAnalyticsTab
              realWilayaDistribution={realWilayaDistribution}
              realSectorDistribution={realSectorDistribution}
              marketInsights={marketInsights}
              realJobsCount={realJobs.length}
              realCandidatesCount={realCandidates.length}
            />
          )}
        </main>

        <footer className="mt-auto border-t border-slate-200/80 bg-white/50 backdrop-blur-xs py-4 px-6 text-center text-xs text-slate-400">
          Algeria Job Summit 2026 • Plateforme Centrale d&apos;Administration et Modération
        </footer>
      </div>

      <AdminCvModal
        viewingCv={viewingCv}
        onClose={() => setViewingCv(null)}
        onDownload={handleDownloadCv}
      />

      <AdminRejectAdModal
        ad={rejectModalAd}
        rejectReason={rejectReason}
        setRejectReason={setRejectReason}
        onConfirm={handleRejectAd}
        onClose={() => setRejectModalAd(null)}
      />

      <AdminCenterCoursesModal
        selectedCenter={selectedCenterForCourses}
        centerCourses={centerCourses}
        onClose={() => setSelectedCenterForCourses(null)}
      />
    </div>
  );
}
