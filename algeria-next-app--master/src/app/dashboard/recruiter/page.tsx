"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { rtdb } from "@/lib/firebase";
import { ref, onValue, get, update, remove } from "firebase/database";
import { createJob, sendCandidateInvitation, CandidateInvitation } from "@/lib/db";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import {
  CompanyProfile,
  JobPosting,
  CandidateInfo,
  JobApplicant,
  CompanyApplicant,
  RecruiterTab,
  RecruiterHeader,
  RecruiterSidebar,
  RecruiterOverviewTab,
  RecruiterPostingsTab,
  RecruiterCandidatesTab,
  RecruiterCvthequeTab,
  RecruiterNotificationsTab,
  RecruiterProfileTab,
  RecruiterInviteModal,
  RecruiterEditProfileModal,
  RecruiterJobModal,
  RecruiterJobApplicantsModal,
  RecruiterCandidateDetailModal,
  RecruiterCvModal,
} from "@/components/dashboard/recruiter";

export default function RecruiterDashboard() {
  const { user, role, loading, signOut } = useAuth();
  const router = useRouter();

  const [company, setCompany] = useState<CompanyProfile | null>(null);
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [candidatesDb, setCandidatesDb] = useState<CandidateInfo[]>([]);
  const [selectedJobApplicants, setSelectedJobApplicants] = useState<{
    job: JobPosting;
    applicants: JobApplicant[];
  } | null>(null);
  const [matchScores, setMatchScores] = useState<Record<string, { score: number, reason: string }>>({});
  const [isScoringCandidates, setIsScoringCandidates] = useState(false);

  const [activeTab, setActiveTab] = useState<"dashboard" | "postings" | "candidates" | "cvtheque" | "profile" | "notifications">("dashboard");
  const [allCompanyApplicants, setAllCompanyApplicants] = useState<
    (JobApplicant & { jobTitle: string; jobId: string })[]
  >([]);
  const [selectedCandidateDetail, setSelectedCandidateDetail] = useState<
    (JobApplicant & { jobTitle?: string; jobId?: string }) | null
  >(null);

  // Filters for selectedJobApplicants modal
  const [modalCandidateSearch, setModalCandidateSearch] = useState("");
  const [modalStatusFilter, setModalStatusFilter] = useState("all");

  // Filters for "candidates" tab
  const [allCandidatesSearch, setAllCandidatesSearch] = useState("");
  const [allCandidatesJobFilter, setAllCandidatesJobFilter] = useState("all");
  const [allCandidatesStatusFilter, setAllCandidatesStatusFilter] = useState("all");

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Job posting modal
  const [showPostForm, setShowPostForm] = useState(false);
  const [newJob, setNewJob] = useState({
    title: "",
    description: "",
    contractType: "CDI",
    location: "Alger",
    skills: [] as string[],
  });
  const [customSkillInput, setCustomSkillInput] = useState("");
  const [posting, setPosting] = useState(false);

  // Job Writer state
  const [jobPrompt, setJobPrompt] = useState("");
  const [isGeneratingJob, setIsGeneratingJob] = useState(false);
  const [aiSuggestedSkills, setAiSuggestedSkills] = useState<string[]>([]);

  // Inclusion Guard state
  const [isCheckingBias, setIsCheckingBias] = useState(false);
  const [biasFeedback, setBiasFeedback] = useState<string | null>(null);

  // AI Functions
  const handleGenerateJob = async () => {
    if (!jobPrompt.trim()) {
      showToast("Veuillez entrer une description courte (ex: Développeur React avec 3 ans d'XP).");
      return;
    }
    setIsGeneratingJob(true);
    try {
      const res = await fetch("/api/ai/generate-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            prompt: jobPrompt,
            title: newJob.title,
            location: newJob.location,
            contractType: newJob.contractType
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNewJob(prev => ({ 
            ...prev, 
            description: data.description,
            skills: Array.from(new Set([...prev.skills, ...(data.skills || [])]))
        }));
        if (data.skills && data.skills.length > 0) {
            setAiSuggestedSkills(data.skills);
        }
        showToast("✅ Description et compétences générées avec succès !");
      } else {
        showToast("Erreur IA: " + data.error);
      }
    } catch (err) {
      showToast("Erreur lors de la connexion à l'IA.");
    } finally {
      setIsGeneratingJob(false);
    }
  };

  const handleCheckBias = async () => {
    if (!newJob.description.trim()) {
      showToast("Veuillez d'abord remplir la description.");
      return;
    }
    setIsCheckingBias(true);
    setBiasFeedback(null);
    try {
      const res = await fetch("/api/ai/check-bias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: newJob.description }),
      });
      const data = await res.json();
      if (data.success) {
        setBiasFeedback(data.feedback);
        showToast("✅ Analyse terminée.");
      } else {
        showToast("Erreur IA: " + data.error);
      }
    } catch (err) {
      showToast("Erreur lors de la connexion à l'IA.");
    } finally {
      setIsCheckingBias(false);
    }
  };

  // Edit Company Profile & Logo Modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [editCompanyName, setEditCompanyName] = useState("");
  const [editSector, setEditSector] = useState("IT & Logiciels / IA");
  const [editLocation, setEditLocation] = useState("");
  const [editWebsite, setEditWebsite] = useState("");
  const [editContactName, setEditContactName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editLogoUrl, setEditLogoUrl] = useState("");
  const [editSkills, setEditSkills] = useState<string[]>([]);
  const [customCompanySkillInput, setCustomCompanySkillInput] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // CVtheque Search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string>("");

  // Candidate Invitation & Offer Proposal Modal
  const [inviteModalCandidate, setInviteModalCandidate] = useState<CandidateInfo | null>(null);
  const [inviteJobId, setInviteJobId] = useState<string>("");
  const [inviteMessage, setInviteMessage] = useState<string>("");
  const [sendingInvite, setSendingInvite] = useState<boolean>(false);
  const [sentInvitations, setSentInvitations] = useState<CandidateInvitation[]>([]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [viewingCv, setViewingCv] = useState<{ name: string; url: string } | null>(null);
  const [notifications, setNotifications] = useState<any[]>([]);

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

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login?role=recruiter");
        return;
      }
      if (role && role !== "recruiter") {
        if (role === "admin" || user.email?.toLowerCase() === "joe@gmail.com") {
          router.push("/dashboard/admin");
        } else if (role === "candidate") {
          router.push("/dashboard/candidate");
        } else if (role === "training_center" || role === "school") {
          router.push("/dashboard/school");
        } else {
          router.push("/auth/login?role=recruiter");
        }
        return;
      }
    }
    if (!user || (role && role !== "recruiter")) return;

    const companyRef = ref(rtdb, `company_profiles/${user.uid}`);
    const unsubCompany = onValue(companyRef, (snap) => {
      if (snap.exists()) {
        const data = snap.val() as CompanyProfile;
        setCompany(data);
      } else {
        const init: CompanyProfile = {
          companyName: "",
          status: "pending",
          location: "Alger",
          description: "Société participant au Algeria Job Summit 2026.",
          sector: "IT & Logiciels / IA",
        };
        setCompany(init);
      }
    });

    const jobsIndexRef = ref(rtdb, `company_jobs/${user.uid}`);
    const unsubJobs = onValue(jobsIndexRef, async (snap) => {
      if (!snap.exists()) {
        setJobs([]);
        setAllCompanyApplicants([]);
        return;
      }
      const jobIds = Object.keys(snap.val());
      const list: JobPosting[] = [];
      const allApps: (JobApplicant & { jobTitle: string; jobId: string })[] = [];

      for (const jobId of jobIds) {
        const jobSnap = await get(ref(rtdb, `jobs/${jobId}`));
        if (jobSnap.exists()) {
          const jobData = jobSnap.val();
          const appSnap = await get(ref(rtdb, `job_applications/${jobId}`));
          const applicantCount = appSnap.exists() ? Object.keys(appSnap.val()).length : 0;
          list.push({ id: jobId, ...jobData, applicantCount });

          if (appSnap.exists()) {
            const entries = appSnap.val();
            for (const appId of Object.keys(entries)) {
              let candId = entries[appId]?.candidateId;
              let status = entries[appId]?.status || "applied";
              let appliedAt = entries[appId]?.appliedAt || Date.now();

              const fullAppSnap = await get(ref(rtdb, `applications/${appId}`));
              if (fullAppSnap.exists()) {
                const appData = fullAppSnap.val();
                if (appData.candidateId) candId = appData.candidateId;
                if (appData.status) status = appData.status;
                if (appData.appliedAt) appliedAt = appData.appliedAt;
              }

              if (!candId) continue;

              let candInfo: CandidateInfo = {
                uid: candId,
                firstName: "Candidat",
                lastName: "",
              };
              const candSnap = await get(ref(rtdb, `candidate_profiles/${candId}`));
              if (candSnap.exists()) {
                candInfo = { uid: candId, ...candSnap.val() };
              }

              allApps.push({
                applicationId: appId,
                candidateId: candId,
                status,
                appliedAt,
                candidate: candInfo,
                jobId,
                jobTitle: jobData.title || "Poste",
              });
            }
          }
        }
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      allApps.sort((a, b) => (b.appliedAt || 0) - (a.appliedAt || 0));
      setJobs(list);
      setAllCompanyApplicants(allApps);
    });

    const candRef = ref(rtdb, "candidate_profiles");
    const unsubCand = onValue(candRef, (snap) => {
      const list: CandidateInfo[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ uid: child.key!, ...child.val() });
        });
      }
      setCandidatesDb(list);
    });


    const invRef = ref(rtdb, "invitations");
    const unsubInv = onValue(invRef, (snap) => {
      const list: CandidateInvitation[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const inv = child.val() as CandidateInvitation;
          if (inv.recruiterId === user.uid) {
            list.push({ ...inv, id: child.key! });
          }
        });
      }
      setSentInvitations(list);
    });

    const notifRef = ref(rtdb, "notifications");
    const unsubNotif = onValue(notifRef, (snap) => {
      const list: any[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const notif = child.val();
          if (notif.userId === user.uid) {
            list.push({ ...notif, id: child.key! });
          }
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setNotifications(list);
    });

    return () => {
      unsubCompany();
      unsubJobs();
      unsubCand();
      unsubNotif();
      unsubInv();
    };
  }, [user, role, loading, router]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const openEditModal = () => {
    if (!company) return;
    setEditCompanyName(company.companyName || "");
    setEditSector(company.sector || "IT & Logiciels / IA");
    setEditLocation(company.location || "Alger");
    setEditWebsite(company.website || "");
    setEditContactName(company.contactName || "");
    setEditPhone(company.phone || "");
    setEditDescription(company.description || "");
    setEditLogoUrl(company.logoUrl || "");
    setEditSkills(company.skills || []);
    setShowEditModal(true);
  };

  const toggleCompanySkill = (skill: string) => {
    if (editSkills.includes(skill)) {
      setEditSkills(editSkills.filter((s) => s !== skill));
    } else {
      setEditSkills([...editSkills, skill]);
    }
  };

  const addCustomCompanySkill = () => {
    if (!customCompanySkillInput.trim()) return;
    const newSk = customCompanySkillInput.trim();
    if (!editSkills.includes(newSk)) {
      setEditSkills([...editSkills, newSk]);
    }
    setCustomCompanySkillInput("");
  };

  const handleLogoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("⚠️ Le fichier logo ne doit pas dépasser 2 Mo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setEditLogoUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCompanyProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    try {
      await update(ref(rtdb, `company_profiles/${user.uid}`), {
        companyName: editCompanyName,
        sector: editSector,
        location: editLocation,
        website: editWebsite,
        contactName: editContactName,
        phone: editPhone,
        description: editDescription,
        logoUrl: editLogoUrl,
        skills: editSkills,
      });

      // Synchronize company name & real logo onto all active jobs posted by this company
      if (jobs && jobs.length > 0) {
        const syncUpdates: Record<string, unknown> = {};
        for (const j of jobs) {
          syncUpdates[`/jobs/${j.id}/companyName`] = editCompanyName.trim();
          syncUpdates[`/jobs/${j.id}/logoUrl`] = editLogoUrl;
        }
        await update(ref(rtdb), syncUpdates);
      }

      setShowEditModal(false);
      showToast("🎉 Profil entreprise et compétences enregistrés !");
    } catch {
      showToast("Erreur lors de la sauvegarde du profil entreprise.");
    } finally {
      setSavingProfile(false);
    }
  };

  const toggleJobSkill = (skill: string) => {
    setNewJob((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const addCustomJobSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customSkillInput.trim();
    if (trimmed && !newJob.skills.includes(trimmed)) {
      setNewJob((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
      setCustomSkillInput("");
    }
  };

  const handleOpenPostJobModal = () => {
    if (company?.status !== "approved") {
      showToast("⚠️ Votre compte recruteur doit être approuvé par l'administrateur pour publier des offres.");
      return;
    }
    setNewJob({
      title: "",
      location: company?.location || "Alger",
      contractType: "CDI",
      description: "",
      skills: [], // Company skills are displayed but NOT selected by default
    });
    setAiSuggestedSkills([]);
    setShowPostForm(true);
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (company?.status !== "approved") {
      showToast("⚠️ Votre compte recruteur doit être approuvé par l'administrateur pour publier des offres.");
      return;
    }
    setPosting(true);
    try {
      await createJob({
        companyId: user.uid,
        title: newJob.title,
        description: newJob.description,
        contractType: newJob.contractType,
        location: newJob.location,
        skills: newJob.skills,
        companyName: company?.companyName || "",
        logoUrl: company?.logoUrl || "",
      });
      setNewJob({ title: "", description: "", contractType: "CDI", location: "Alger", skills: [] });
      setCustomSkillInput("");
      setShowPostForm(false);
      showToast("✅ Nouvelle offre d'emploi publiée avec ses compétences !");
    } catch (err) {
      console.error(err);
      showToast("Erreur lors de la publication de l'offre.");
    } finally {
      setPosting(false);
    }
  };

  const openInviteModal = (candidate: CandidateInfo) => {
    if (company?.status !== "approved") {
      showToast("⚠️ Votre compte recruteur doit être approuvé par l'administrateur pour contacter les candidats.");
      return;
    }
    setInviteModalCandidate(candidate);
    setInviteJobId(jobs[0]?.id || "");
    setInviteMessage(
      `Bonjour ${candidate.firstName}, votre profil sur la CVthèque nous intéresse beaucoup pour nos opportunités lors du Sommet.`
    );
  };

  const handleSendCandidateInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !company || !inviteModalCandidate) return;
    setSendingInvite(true);
    try {
      const selectedJob = jobs.find((j) => j.id === inviteJobId);
      await sendCandidateInvitation({
        candidateId: inviteModalCandidate.uid,
        recruiterId: user.uid,
        companyName: company.companyName || "Entreprise",
        jobId: selectedJob ? selectedJob.id : "",
        jobTitle: selectedJob ? selectedJob.title : "Invitation d'entretien générale",
        message: inviteMessage,
      });
      setInviteModalCandidate(null);
      showToast(`🎉 Invitation & Offre envoyées à ${inviteModalCandidate.firstName} !`);
    } catch {
      showToast("Erreur lors de l'envoi de l'invitation.");
    } finally {
      setSendingInvite(false);
    }
  };

  const handleViewApplicants = async (job: JobPosting) => {
    const appRef = ref(rtdb, `job_applications/${job.id}`);
    const snap = await get(appRef);
    const applicantsList: JobApplicant[] = [];
    if (snap.exists()) {
      const entries = snap.val();
      for (const appId of Object.keys(entries)) {
        let candId = entries[appId]?.candidateId;
        let status = entries[appId]?.status || "applied";
        let appliedAt = entries[appId]?.appliedAt || Date.now();

        const fullAppSnap = await get(ref(rtdb, `applications/${appId}`));
        if (fullAppSnap.exists()) {
          const appData = fullAppSnap.val();
          if (appData.candidateId) candId = appData.candidateId;
          if (appData.status) status = appData.status;
          if (appData.appliedAt) appliedAt = appData.appliedAt;
        }

        if (!candId) continue;

        let candInfo: CandidateInfo = {
          uid: candId,
          firstName: "Candidat",
          lastName: "",
        };
        const candSnap = await get(ref(rtdb, `candidate_profiles/${candId}`));
        if (candSnap.exists()) {
          candInfo = { uid: candId, ...candSnap.val() };
        }
        applicantsList.push({
          applicationId: appId,
          candidateId: candId,
          status,
          appliedAt,
          candidate: candInfo,
        });
      }
    }
    setSelectedJobApplicants({ job, applicants: applicantsList });
  };

  const handleBulkMatchScore = async () => {
    if (!selectedJobApplicants || selectedJobApplicants.applicants.length === 0) return;
    setIsScoringCandidates(true);
    
    try {
      const candidatesToScore = selectedJobApplicants.applicants.map(app => ({
        id: app.candidate.uid,
        title: app.candidate.title,
        bio: app.candidate.bio,
        skills: app.candidate.skills
      }));

      const BATCH_SIZE = 30;
      const totalBatches = Math.ceil(candidatesToScore.length / BATCH_SIZE);
      let allScores: any[] = [];
      
      for (let i = 0; i < totalBatches; i++) {
        showToast(`🤖 Analyse IA en cours... Lot ${i + 1}/${totalBatches}`);
        const batch = candidatesToScore.slice(i * BATCH_SIZE, (i + 1) * BATCH_SIZE);
        
        const res = await fetch("/api/ai/match-bulk", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            job: selectedJobApplicants.job, 
            candidates: batch 
          }),
        });

        const data = await res.json();
        if (data.success && data.scores) {
          allScores = [...allScores, ...data.scores];
        } else {
           throw new Error(data.error || "Erreur inconnue API");
        }
      }

      const newScores: Record<string, {score: number, reason: string}> = { ...matchScores };
      allScores.forEach((s: any) => {
        newScores[s.candidateId] = { score: s.score, reason: s.reason };
      });
      setMatchScores(newScores);

      // Sort applicants by score
      setSelectedJobApplicants(prev => {
        if (!prev) return prev;
        const sorted = [...prev.applicants].sort((a, b) => {
           const scoreA = newScores[a.candidate.uid]?.score || 0;
           const scoreB = newScores[b.candidate.uid]?.score || 0;
           return scoreB - scoreA;
        });
        return { ...prev, applicants: sorted };
      });

      showToast("✅ Triage par IA terminé !");
    } catch (error: any) {
      console.error(error);
      showToast(`⚠️ Erreur lors du MatchScore: ${error.message || "Erreur réseau"}`);
    } finally {
      setIsScoringCandidates(false);
    }
  };

  const handleUpdateApplicantStatus = async (
    applicationId: string,
    candidateId: string,
    newStatus: string,
    targetJobId?: string
  ) => {
    try {
      await update(ref(rtdb, `applications/${applicationId}`), { status: newStatus });
      await update(ref(rtdb, `candidate_applications/${candidateId}/${applicationId}`), {
        status: newStatus,
      });
      const effectiveJobId = targetJobId || selectedJobApplicants?.job.id;
      if (effectiveJobId) {
        await update(ref(rtdb, `job_applications/${effectiveJobId}/${applicationId}`), {
          status: newStatus,
          candidateId,
        });
      }
      const statusLabels: Record<string, string> = {
        applied: "Candidature Reçue",
        reviewing: "En cours d'examen",
        interview: "Convocation Entretien",
        selected: "Retenu au Sommet (Accepté)",
        rejected: "Non Retenu (Refusé)",
      };
      showToast(`✅ Statut mis à jour : ${statusLabels[newStatus] || newStatus}`);
      if (selectedJobApplicants) {
        setSelectedJobApplicants({
          ...selectedJobApplicants,
          applicants: selectedJobApplicants.applicants.map((a) =>
            a.applicationId === applicationId ? { ...a, status: newStatus } : a
          ),
        });
      }
      setAllCompanyApplicants((prev) =>
        prev.map((a) => (a.applicationId === applicationId ? { ...a, status: newStatus } : a))
      );
      if (selectedCandidateDetail && selectedCandidateDetail.applicationId === applicationId) {
        setSelectedCandidateDetail((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
    } catch {
      showToast("Erreur lors de la mise à jour du statut.");
    }
  };

  const handleDeleteApplicant = async (
    applicationId: string,
    candidateId: string,
    jobId: string
  ) => {
    if (
      !window.confirm(
        "Êtes-vous sûr de vouloir supprimer définitivement cette candidature ? Cette action est irréversible."
      )
    ) {
      return;
    }
    try {
      await remove(ref(rtdb, `applications/${applicationId}`));
      await remove(ref(rtdb, `candidate_applications/${candidateId}/${applicationId}`));
      await remove(ref(rtdb, `job_applications/${jobId}/${applicationId}`));

      // Update selectedJobApplicants
      setSelectedJobApplicants((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          applicants: prev.applicants.filter((a) => a.applicationId !== applicationId),
        };
      });

      // Update allCompanyApplicants
      setAllCompanyApplicants((prev) =>
        prev.filter((a) => a.applicationId !== applicationId)
      );

      // Update applicantCount in jobs
      setJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? { ...j, applicantCount: Math.max(0, (j.applicantCount || 1) - 1) }
            : j
        )
      );

      if (selectedCandidateDetail?.applicationId === applicationId) {
        setSelectedCandidateDetail(null);
      }

      showToast("🗑️ Candidature supprimée avec succès.");
    } catch (err) {
      console.error(err);
      showToast("Erreur lors de la suppression de la candidature.");
    }
  };

  const handleDeleteJob = async (jobId: string, jobTitle?: string) => {
    if (!user) return;
    if (
      !window.confirm(
        `Êtes-vous sûr de vouloir supprimer définitivement l'offre "${jobTitle || "sélectionnée"}" ?`
      )
    ) {
      return;
    }
    try {
      await remove(ref(rtdb, `jobs/${jobId}`));
      await remove(ref(rtdb, `company_jobs/${user.uid}/${jobId}`));
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
      showToast(`🗑️ Offre "${jobTitle || jobId}" supprimée avec succès.`);
    } catch (err) {
      console.error(err);
      showToast("❌ Erreur lors de la suppression de l'offre.");
    }
  };

  const filteredCandidates = useMemo(() => {
    return candidatesDb.filter((c) => {
      const matchesQuery =
        !searchQuery ||
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.title && c.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (c.location && c.location.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesSkill =
        !selectedSkillFilter ||
        (c.skills && c.skills.some((s) => s.toLowerCase() === selectedSkillFilter.toLowerCase()));

      return matchesQuery && matchesSkill;
    });
  }, [candidatesDb, searchQuery, selectedSkillFilter]);

  const filteredModalApplicants = useMemo(() => {
    if (!selectedJobApplicants) return [];
    return selectedJobApplicants.applicants.filter((app) => {
      const q = modalCandidateSearch.toLowerCase().trim();
      const matchesSearch =
        !q ||
        `${app.candidate.firstName} ${app.candidate.lastName}`.toLowerCase().includes(q) ||
        (app.candidate.title && app.candidate.title.toLowerCase().includes(q)) ||
        (app.candidate.skills &&
          app.candidate.skills.some((sk) => sk.toLowerCase().includes(q)));

      const matchesStatus =
        modalStatusFilter === "all" || app.status === modalStatusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [selectedJobApplicants, modalCandidateSearch, modalStatusFilter]);

  const filteredAllApplicants = useMemo(() => {
    return allCompanyApplicants.filter((app) => {
      const q = allCandidatesSearch.toLowerCase().trim();
      const matchesSearch =
        !q ||
        `${app.candidate.firstName} ${app.candidate.lastName}`.toLowerCase().includes(q) ||
        (app.candidate.title && app.candidate.title.toLowerCase().includes(q)) ||
        (app.candidate.location && app.candidate.location.toLowerCase().includes(q)) ||
        app.jobTitle.toLowerCase().includes(q) ||
        (app.candidate.skills && app.candidate.skills.some((s) => s.toLowerCase().includes(q)));

      const matchesJob =
        allCandidatesJobFilter === "all" || app.jobId === allCandidatesJobFilter;

      const matchesStatus =
        allCandidatesStatusFilter === "all" || app.status === allCandidatesStatusFilter;

      return matchesSearch && matchesJob && matchesStatus;
    });
  }, [allCompanyApplicants, allCandidatesSearch, allCandidatesJobFilter, allCandidatesStatusFilter]);

  if (loading || !company) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin w-10 h-10 border-4 border-[#ed952b] border-t-transparent rounded-full" />
      </div>
    );
  }

  const totalApplicants = jobs.reduce((sum, j) => sum + j.applicantCount, 0);

  const sidebarLinks = [
    {
      id: "dashboard",
      label: "Vue d'ensemble",
      icon: "dashboard",
    },
    {
      id: "postings",
      label: "Offres d'Emploi",
      icon: "work",
      badge: jobs.length,
      badgeColor: "bg-amber-50 text-amber-700 border border-amber-200/80",
    },
    {
      id: "candidates",
      label: "Gestion des Candidats",
      icon: "person_search",
      badge: allCompanyApplicants.length || undefined,
      badgeColor: "bg-emerald-50 text-emerald-700 border border-emerald-200/80",
    },
    {
      id: "cvtheque",
      label: "Cvthèque Nationale",
      icon: "groups",
      badge: candidatesDb.length,
      badgeColor: "bg-blue-50 text-blue-700 border border-blue-200/80",
    },
    {
      id: "notifications",
      label: "Smart Alertes IA",
      icon: "notifications_active",
      badge: notifications.filter(n => !n.read).length || undefined,
      badgeColor: "bg-rose-50 text-rose-700 border border-rose-200/80",
    },
    {
      id: "profile",
      label: "Profil Entreprise",
      icon: "storefront",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sora">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.12)] flex items-center gap-3 border border-slate-700">
          <span className="material-symbols-outlined text-orange-500 text-xl">verified</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* ── CANDIDATE INVITATION & OFFER MODAL ── */}
      <RecruiterInviteModal
        candidate={inviteModalCandidate}
        jobs={jobs}
        inviteJobId={inviteJobId}
        setInviteJobId={setInviteJobId}
        inviteMessage={inviteMessage}
        setInviteMessage={setInviteMessage}
        sendingInvite={sendingInvite}
        onSend={handleSendCandidateInvitation}
        onClose={() => setInviteModalCandidate(null)}
      />

      {/* ── COMPANY PROFILE & REAL LOGO MODAL ── */}
      <RecruiterEditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleSaveCompanyProfile}
        savingProfile={savingProfile}
        editLogoUrl={editLogoUrl}
        onLogoFileUpload={handleLogoFileUpload}
        editCompanyName={editCompanyName}
        setEditCompanyName={setEditCompanyName}
        editSector={editSector}
        setEditSector={setEditSector}
        editContactName={editContactName}
        setEditContactName={setEditContactName}
        editPhone={editPhone}
        setEditPhone={setEditPhone}
        editLocation={editLocation}
        setEditLocation={setEditLocation}
        editWebsite={editWebsite}
        setEditWebsite={setEditWebsite}
        editDescription={editDescription}
        setEditDescription={setEditDescription}
        editSkills={editSkills}
        toggleCompanySkill={toggleCompanySkill}
        customCompanySkillInput={customCompanySkillInput}
        setCustomCompanySkillInput={setCustomCompanySkillInput}
        addCustomCompanySkill={addCustomCompanySkill}
      />

      {/* ── NEW JOB POSTING MODAL ── */}
      <RecruiterJobModal
        isOpen={showPostForm}
        onClose={() => setShowPostForm(false)}
        newJob={newJob}
        setNewJob={setNewJob}
        jobPrompt={jobPrompt}
        setJobPrompt={setJobPrompt}
        handleGenerateJob={handleGenerateJob}
        isGeneratingJob={isGeneratingJob}
        handleCheckBias={handleCheckBias}
        isCheckingBias={isCheckingBias}
        biasFeedback={biasFeedback}
        company={company}
        aiSuggestedSkills={aiSuggestedSkills}
        toggleJobSkill={toggleJobSkill}
        customSkillInput={customSkillInput}
        setCustomSkillInput={setCustomSkillInput}
        addCustomJobSkill={addCustomJobSkill}
        onSubmit={handlePostJob}
        posting={posting}
      />

      {/* ── APPLICANTS LIST MODAL (WHEN CLICKING A JOB) ── */}
      <RecruiterJobApplicantsModal
        selectedJobApplicants={selectedJobApplicants}
        onClose={() => {
          setSelectedJobApplicants(null);
          setModalCandidateSearch("");
          setModalStatusFilter("all");
        }}
        onBulkMatchScore={handleBulkMatchScore}
        isScoringCandidates={isScoringCandidates}
        matchScores={matchScores}
        modalCandidateSearch={modalCandidateSearch}
        setModalCandidateSearch={setModalCandidateSearch}
        modalStatusFilter={modalStatusFilter}
        setModalStatusFilter={setModalStatusFilter}
        filteredModalApplicants={filteredModalApplicants}
        onUpdateApplicantStatus={handleUpdateApplicantStatus}
        onDeleteApplicant={handleDeleteApplicant}
        onViewCv={setViewingCv}
        onSelectCandidateDetail={setSelectedCandidateDetail}
      />

      {/* ── TOP FULL-WIDTH HEADER BAR ── */}
      <RecruiterHeader
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        activeTab={activeTab}
        onOpenEditModal={openEditModal}
        onOpenPostJobModal={handleOpenPostJobModal}
      />

      {/* ── COLLAPSIBLE VERTICAL SIDEBAR ── */}
      <RecruiterSidebar
        company={company}
        sidebarCollapsed={sidebarCollapsed}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarLinks={sidebarLinks as any}
        onSignOut={signOut}
        onOpenPostJobModal={handleOpenPostJobModal}
      />

      {/* ── MAIN CONTENT AREA ── */}
      <div
        className={`flex-1 pt-16 flex flex-col min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-72"
        }`}
      >
        <main className="p-4 sm:p-8 max-w-[1200px] w-full mx-auto flex-1 space-y-8">
          {activeTab === "dashboard" && (
            <RecruiterOverviewTab
              company={company}
              jobs={jobs}
              candidatesDb={candidatesDb}
              onViewAllPostings={() => setActiveTab("postings")}
              onViewApplicants={handleViewApplicants}
              onOpenPostJobModal={handleOpenPostJobModal}
            />
          )}

          {activeTab === "postings" && (
            <RecruiterPostingsTab
              jobs={jobs}
              onOpenPostJobModal={handleOpenPostJobModal}
              onViewApplicants={handleViewApplicants}
              onDeleteJob={handleDeleteJob}
            />
          )}

          {activeTab === "candidates" && (
            <RecruiterCandidatesTab
              allCompanyApplicants={allCompanyApplicants}
              filteredAllApplicants={filteredAllApplicants}
              jobs={jobs}
              allCandidatesSearch={allCandidatesSearch}
              setAllCandidatesSearch={setAllCandidatesSearch}
              allCandidatesJobFilter={allCandidatesJobFilter}
              setAllCandidatesJobFilter={setAllCandidatesJobFilter}
              allCandidatesStatusFilter={allCandidatesStatusFilter}
              setAllCandidatesStatusFilter={setAllCandidatesStatusFilter}
              onViewAllPostings={() => setActiveTab("postings")}
              onOpenPostJobModal={handleOpenPostJobModal}
              onNavigateToCvtheque={() => setActiveTab("cvtheque")}
              onUpdateApplicantStatus={handleUpdateApplicantStatus}
              onDeleteApplicant={handleDeleteApplicant}
              onViewCv={setViewingCv}
              onSelectCandidateDetail={setSelectedCandidateDetail}
              onOpenInviteModal={openInviteModal}
            />
          )}

          {activeTab === "cvtheque" && (
            <RecruiterCvthequeTab
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedSkillFilter={selectedSkillFilter}
              setSelectedSkillFilter={setSelectedSkillFilter}
              filteredCandidates={filteredCandidates}
              sentInvitations={sentInvitations}
              onViewCv={setViewingCv}
              onOpenInviteModal={openInviteModal}
            />
          )}

          {activeTab === "notifications" && (
            <RecruiterNotificationsTab notifications={notifications} />
          )}

          {activeTab === "profile" && (
            <RecruiterProfileTab
              company={company}
              onOpenEditModal={openEditModal}
            />
          )}
        </main>

        {/* Responsive Dashboard Footer */}
        <footer className="mt-auto border-t border-slate-200/80 bg-white/70 backdrop-blur-sm px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 sm:gap-2">
            <span className="font-bold text-slate-700">Algeria Job Summit 2026</span>
            <span className="hidden sm:inline">—</span>
            <span>Espace Recruteur</span>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4 font-semibold text-slate-600 mt-2 sm:mt-0">
            <Link href="/" className="hover:text-[#ed952b] transition-colors">
              Accueil
            </Link>
            <Link href="/jobs" className="hover:text-[#ed952b] transition-colors">
              Offres
            </Link>
            <span>Support: contact@algeriajobsummit.com</span>
          </div>
        </footer>
      </div>

      {/* ── CV PREVIEW & DOWNLOAD MODAL ── */}
      <RecruiterCvModal
        viewingCv={viewingCv}
        onClose={() => setViewingCv(null)}
        onDownload={handleDownloadCv}
      />

      {/* ── CANDIDATE FULL DETAILS MODAL ── */}
      <RecruiterCandidateDetailModal
        candidateDetail={selectedCandidateDetail}
        onClose={() => setSelectedCandidateDetail(null)}
        onUpdateStatus={handleUpdateApplicantStatus}
        onDelete={handleDeleteApplicant}
        onViewCv={setViewingCv}
        onOpenInvite={openInviteModal}
        matchScores={matchScores}
      />
    </div>
  );
}
