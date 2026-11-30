"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { rtdb } from "@/lib/firebase";
import { ref, onValue, update } from "firebase/database";
import { useRouter } from "next/navigation";
import {
  updateCandidateProfile,
  submitApplication,
  respondToInvitation,
  CandidateInvitation,
  TrainingCourse,
  TrainingRequest,
  submitTrainingRequest,
} from "@/lib/db";
import Link from "next/link";
import CandidateChatbot from "@/components/CandidateChatbot";
import AiFormationModal from "@/components/AiFormationModal";
import { PRESET_TRAINING_COURSES, getRecommendedFormations } from "@/lib/trainingData";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import {
  CandidateHeader,
  CandidateSidebar,
  CandidateEditProfileModal,
  CandidateOffersTab,
  CandidateApplicationsTab,
  CandidateNotificationsTab,
  CandidateProfileTab,
  CandidateTrainingsTab,
  CandidateTab,
  CandidateProfile,
  JobOffer,
  Application,
  AtsCvPreviewModal,
  CandidateExperience,
  CandidateEducation,
  CandidateLanguage,
} from "@/components/dashboard/candidate";
import { downloadAtsCvPdf } from "@/lib/atsPdfGenerator";
import { AtsCvData } from "@/app/api/ai/generate-ats-cv/route";
import { ALL_PRESET_SKILLS } from "@/lib/skillsData";

export default function CandidateDashboard() {
  const { user, role, loading, signOut } = useAuth();
  const router = useRouter();

  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [invitations, setInvitations] = useState<CandidateInvitation[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [jobs, setJobs] = useState<JobOffer[]>([]);

  // Navigation & Collapsible Sidebar state
  const [activeTab, setActiveTab] = useState<CandidateTab>("offers");
  const [myTrainingRequests, setMyTrainingRequests] = useState<TrainingRequest[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Onboarding / Profile Edit Modal
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [editFirstName, setEditFirstName] = useState("");
  const [editLastName, setEditLastName] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editCvUrl, setEditCvUrl] = useState("");
  const [editCvText, setEditCvText] = useState("");
  const [editPhotoUrl, setEditPhotoUrl] = useState("");
  const [editSkills, setEditSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [isParsingCv, setIsParsingCv] = useState(false);
  const [editLinkedin, setEditLinkedin] = useState("");
  const [editPortfolio, setEditPortfolio] = useState("");
  const [editExperiences, setEditExperiences] = useState<CandidateExperience[]>([]);
  const [editEducation, setEditEducation] = useState<CandidateEducation[]>([]);
  const [editCertifications, setEditCertifications] = useState<string[]>([]);
  const [editLanguages, setEditLanguages] = useState<CandidateLanguage[]>([]);
  const [editComputerSkills, setEditComputerSkills] = useState<string[]>([]);
  const [editInterests, setEditInterests] = useState("");

  // ATS CV Generator & Preview states
  const [atsCvData, setAtsCvData] = useState<AtsCvData | null>(null);
  const [isGeneratingAtsCv, setIsGeneratingAtsCv] = useState(false);
  const [showAtsPreviewModal, setShowAtsPreviewModal] = useState(false);

  // Applying feedback
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search Filters & AI Score Sorting
  const [searchQuery, setSearchQuery] = useState("");
  const [filterContract, setFilterContract] = useState("all");
  const [filterLocation, setFilterLocation] = useState("all");
  const [sortBy, setSortBy] = useState<"matchScore" | "recent">("matchScore");

  // Training Courses & AI Formation Modal
  const [trainingCourses, setTrainingCourses] = useState<TrainingCourse[]>(PRESET_TRAINING_COURSES);
  const [formationModalOpen, setFormationModalOpen] = useState(false);
  const [selectedJobForModal, setSelectedJobForModal] = useState<JobOffer | null>(null);
  const [missingSkillsForModal, setMissingSkillsForModal] = useState<string[]>([]);
  const [recommendedFormationsForModal, setRecommendedFormationsForModal] = useState<TrainingCourse[]>([]);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login?role=candidate");
        return;
      }
      if (role && role !== "candidate") {
        if (role === "admin" || user.email?.toLowerCase() === "joe@gmail.com") {
          router.push("/dashboard/admin");
        } else if (role === "recruiter") {
          router.push("/dashboard/recruiter");
        } else if (role === "training_center" || role === "school") {
          router.push("/dashboard/school");
        } else {
          router.push("/auth/login?role=candidate");
        }
        return;
      }
    }
    if (!user || (role && role !== "candidate")) return;

    const profileRef = ref(rtdb, `candidate_profiles/${user.uid}`);
    const unsubProfile = onValue(profileRef, (snap) => {
      if (snap.exists()) {
        const data = snap.val() as CandidateProfile;
        
        // Restore CV from localStorage if empty in RTDB
        if ((!data.cvUrl || data.cvUrl === "local_stored") && typeof window !== "undefined") {
          try {
            const cachedCv = localStorage.getItem(`candidate_cv_${user.uid}`);
            if (cachedCv) {
              data.cvUrl = cachedCv;
            }
          } catch (e) {
            console.warn("Storage read error:", e);
          }
        } else if (data.cvUrl && typeof window !== "undefined") {
          try {
            localStorage.setItem(`candidate_cv_${user.uid}`, data.cvUrl);
          } catch (e) {
            console.warn("Storage sync error:", e);
          }
        }

        setProfile(data);
        if (data.atsCvData) {
          setAtsCvData(data.atsCvData);
        } else if (typeof window !== "undefined") {
          try {
            const cachedAts = localStorage.getItem(`candidate_ats_cv_${user.uid}`);
            if (cachedAts) setAtsCvData(JSON.parse(cachedAts));
          } catch (e) {
            console.warn("Storage sync ats error:", e);
          }
        }
        if (!data.skills || data.skills.length === 0) {
          openEditModal(data);
        }
      } else {
        let cachedCv = "";
        if (typeof window !== "undefined") {
          try {
            cachedCv = localStorage.getItem(`candidate_cv_${user.uid}`) || "";
          } catch (e) {
            console.warn("Storage init error:", e);
          }
        }
        const initData = {
          firstName: "Talent",
          lastName: "Algérien",
          title: "Candidat AJS Talents",
          phone: "",
          location: "Alger",
          skills: [],
          cvUrl: cachedCv,
          photoUrl: "",
          bio: "",
        };
        setProfile(initData);
        openEditModal(initData);
      }
    });

    const appsRef = ref(rtdb, "applications");
    const unsubApps = onValue(appsRef, async (snap) => {
      const apps: Application[] = [];
      if (snap.exists()) {
        const allApps = snap.val();
        for (const appId of Object.keys(allApps)) {
          const app = allApps[appId];
          if (app.candidateId === user.uid) {
            apps.push({
              id: appId,
              ...app,
              jobTitle: app.jobTitle || "Offre d'emploi",
              companyName: app.companyName || "Entreprise",
            });
          }
        }
      }
      setApplications(apps);
    });

    const jobsRef = ref(rtdb, "jobs");
    const compsRef = ref(rtdb, "company_profiles");

    let rawJobs: Record<string, any> = {};
    let rawComps: Record<string, any> = {};

    const syncJobs = () => {
      const list: JobOffer[] = [];
      for (const [id, val] of Object.entries(rawJobs)) {
        const comp = val.companyId ? rawComps[val.companyId] : null;
        list.push({
          id,
          ...val,
          companyName: comp?.companyName?.trim() || val.companyName?.trim() || "Entreprise Partenaire",
          logoUrl: comp?.logoUrl || val.logoUrl || val.companyLogo || "",
        });
      }
      setJobs(list);
    };

    const unsubJobs = onValue(jobsRef, (snap) => {
      rawJobs = snap.exists() ? snap.val() : {};
      syncJobs();
    });

    const unsubComps = onValue(compsRef, (snap) => {
      rawComps = snap.exists() ? snap.val() : {};
      syncJobs();
    });

    const invRef = ref(rtdb, "invitations");
    const unsubInv = onValue(invRef, (snap) => {
      const list: CandidateInvitation[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const inv = child.val() as CandidateInvitation;
          if (inv.candidateId === user.uid) {
            list.push({ ...inv, id: child.key! });
          }
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setInvitations(list);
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

    const trainReqRef = ref(rtdb, "training_requests");
    const unsubTrainReq = onValue(trainReqRef, (snap) => {
      const list: TrainingRequest[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const req = { id: child.key!, ...child.val() } as TrainingRequest;
          if (req.candidateId === user.uid) {
            list.push(req);
          }
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setMyTrainingRequests(list);
    });

    const coursesRef = ref(rtdb, "training_courses");
    const unsubCourses = onValue(coursesRef, (snap) => {
      const list: TrainingCourse[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key!, ...child.val() });
        });
      }
      setTrainingCourses(list.length > 0 ? [...list, ...PRESET_TRAINING_COURSES] : PRESET_TRAINING_COURSES);
    });

    return () => {
      unsubProfile();
      unsubApps();
      unsubJobs();
      unsubInv();
      unsubNotif();
      unsubCourses();
      unsubTrainReq();
    };
  }, [user, role, loading, router]);

  const openEditModal = (currentData?: CandidateProfile) => {
    const data = currentData || profile;
    if (data) {
      setEditFirstName(data.firstName || "");
      setEditLastName(data.lastName || "");
      setEditTitle(data.title || "");
      setEditPhone(data.phone || "");
      setEditLocation(data.location || "Alger");
      setEditBio(data.bio || "");
      
      let cv = data.cvUrl || "";
      if ((!cv || cv === "local_stored") && user && typeof window !== "undefined") {
        try {
          cv = localStorage.getItem(`candidate_cv_${user.uid}`) || "";
        } catch (e) {
          console.warn(e);
        }
      }
      setEditCvUrl(cv);
      setEditPhotoUrl(data.photoUrl || "");
      setEditSkills(data.skills || []);
      setEditLinkedin(data.linkedin || "");
      setEditPortfolio(data.portfolio || "");
      setEditExperiences(data.experiences || []);
      setEditEducation(data.education || []);
      setEditCertifications(data.certifications || []);
      setEditLanguages(
        data.languages && data.languages.length > 0
          ? data.languages
          : [
              { language: "Arabe", level: "Langue maternelle" },
              { language: "Français", level: "Courant / Bilingue (C1/C2)" },
            ]
      );
      setEditComputerSkills(data.computerSkills || []);
      setEditInterests(data.interests || "");
    }
    setShowEditModal(true);
  };

  const toggleSkill = (skill: string) => {
    setEditSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleAddCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    const exists = editSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase());
    if (!exists) {
      setEditSkills((prev) => [...prev, trimmed]);
    }
    setCustomSkill("");
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("⚠️ La photo ne doit pas dépasser 2 Mo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setEditPhotoUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCvFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      showToast("⚠️ Le fichier CV ne doit pas dépasser 8 Mo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = async (event) => {
      if (event.target?.result) {
        const base64Str = event.target.result as string;
        setEditCvUrl(base64Str);
        // Persist immediately in localStorage so it never disappears on refresh
        if (user && typeof window !== "undefined") {
          try {
            localStorage.setItem(`candidate_cv_${user.uid}`, base64Str);
            localStorage.setItem(`candidate_cv_name_${user.uid}`, file.name);
          } catch (storageErr) {
            console.warn("Storage quota:", storageErr);
          }
        }
        showToast("✅ Fichier CV importé et sécurisé ! Cliquez sur 'Remplir mon profil avec l'IA'.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeCv = async () => {
    if (!editCvUrl.startsWith("data:") && !editCvUrl.trim() && !editCvText.trim()) {
      showToast("⚠️ Veuillez importer un CV ou écrire une description.");
      return;
    }

    setIsParsingCv(true);
    showToast("✨ Analyse IA en cours...");
    try {
      const payload: any = {};
      if (editCvUrl.startsWith("data:")) {
        payload.pdfBase64 = editCvUrl;
      } else if (editCvUrl.trim()) {
        payload.rawText = editCvUrl.trim();
      }
      if (editCvText.trim()) {
        payload.rawText = [payload.rawText, editCvText.trim()].filter(Boolean).join("\n\n");
      }

      const res = await fetch("/api/ai/parse-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        // Automatically populate all candidate fields!
        if (data.firstName) setEditFirstName(data.firstName);
        if (data.lastName) setEditLastName(data.lastName);
        if (data.title) setEditTitle(data.title);
        if (data.phone) setEditPhone(data.phone);
        if (data.location) setEditLocation(data.location);
        if (data.bio) setEditBio(data.bio);
        if (data.linkedin) setEditLinkedin(data.linkedin);
        if (data.portfolio) setEditPortfolio(data.portfolio);
        if (data.experiences && Array.isArray(data.experiences) && data.experiences.length > 0) {
          setEditExperiences(data.experiences);
        }
        if (data.education && Array.isArray(data.education) && data.education.length > 0) {
          setEditEducation(data.education);
        }
        if (data.languages && Array.isArray(data.languages) && data.languages.length > 0) {
          setEditLanguages(data.languages);
        }
        if (data.certifications && Array.isArray(data.certifications) && data.certifications.length > 0) {
          setEditCertifications(data.certifications);
        }
        if (data.computerSkills && Array.isArray(data.computerSkills) && data.computerSkills.length > 0) {
          setEditComputerSkills(data.computerSkills);
        }
        if (data.interests) setEditInterests(data.interests);
        if (data.skills && Array.isArray(data.skills)) {
          setEditSkills((prev) => Array.from(new Set([...prev, ...data.skills])));
        }
        showToast(`✨ Profil complété par l'IA avec succès (${data.skills?.length || 0} compétences détectées) !`);
      } else {
        showToast(`⚠️ Erreur IA : ${data.error || "Impossible d'analyser le CV."}`);
      }
    } catch (error) {
      console.error(error);
      showToast("⚠️ Erreur réseau lors de l'analyse du CV.");
    } finally {
      setIsParsingCv(false);
    }
  };

  const handleGenerateAtsCv = async () => {
    setIsGeneratingAtsCv(true);
    showToast("✨ Création de votre CV-ATS par l'IA en cours...");
    try {
      const payload = {
        profile: {
          firstName: profile?.firstName || editFirstName || "Candidat",
          lastName: profile?.lastName || editLastName || "",
          title: profile?.title || editTitle || "",
          phone: profile?.phone || editPhone || "",
          email: user?.email || "",
          location: profile?.location || editLocation || "",
          bio: profile?.bio || editBio || "",
          skills: profile?.skills?.length ? profile.skills : editSkills,
          linkedin: profile?.linkedin || editLinkedin || "",
          portfolio: profile?.portfolio || editPortfolio || "",
          experiences: profile?.experiences || editExperiences || [],
          education: profile?.education || editEducation || [],
          certifications: profile?.certifications || editCertifications || [],
          languages: profile?.languages || editLanguages || [],
          computerSkills: profile?.computerSkills || editComputerSkills || [],
          interests: profile?.interests || editInterests || "",
          cvText: editCvText || "",
        },
      };

      const res = await fetch("/api/ai/generate-ats-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success && data.cvData) {
        setAtsCvData(data.cvData);
        if (typeof window !== "undefined" && user?.uid) {
          try {
            localStorage.setItem(`candidate_ats_cv_${user.uid}`, JSON.stringify(data.cvData));
          } catch (e) {
            console.warn(e);
          }
        }
        if (user?.uid) {
          try {
            await update(ref(rtdb, `candidate_profiles/${user.uid}`), {
              atsCvData: data.cvData,
            });
          } catch (e) {
            console.warn(e);
          }
        }
        showToast("✨ Votre CV-ATS officiel a été généré avec succès !");
        setShowAtsPreviewModal(true);
      } else {
        showToast(`⚠️ Erreur : ${data.error || "Impossible de générer le CV ATS."}`);
      }
    } catch (err) {
      console.error(err);
      showToast("⚠️ Erreur réseau lors de la génération du CV ATS.");
    } finally {
      setIsGeneratingAtsCv(false);
    }
  };

  const handleDownloadAtsPdf = () => {
    if (!atsCvData) {
      handleGenerateAtsCv();
      return;
    }
    showToast("📥 Téléchargement de votre CV-ATS (PDF)...");
    downloadAtsCvPdf(atsCvData);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    try {
      // 1. Dual persistence: save to localStorage first
      if (typeof window !== "undefined") {
        try {
          if (editCvUrl) {
            localStorage.setItem(`candidate_cv_${user.uid}`, editCvUrl);
          } else {
            localStorage.removeItem(`candidate_cv_${user.uid}`);
          }
        } catch (storageErr) {
          console.warn("Storage warning:", storageErr);
        }
      }

      // 2. Save profile to Firebase RTDB
      const profileData: Record<string, any> = {
        firstName: editFirstName,
        lastName: editLastName,
        title: editTitle,
        phone: editPhone,
        location: editLocation,
        bio: editBio,
        photoUrl: editPhotoUrl,
        skills: editSkills,
        cvUrl: editCvUrl,
        linkedin: editLinkedin,
        portfolio: editPortfolio,
        experiences: editExperiences,
        education: editEducation,
        certifications: editCertifications,
        languages: editLanguages,
        computerSkills: editComputerSkills,
        interests: editInterests,
      };

      try {
        await updateCandidateProfile(user.uid, profileData);
      } catch (rtdbErr) {
        console.warn("RTDB update fallback:", rtdbErr);
        // If data URL exceeds RTDB size, save other fields and mark local storage
        const slimData = { ...profileData, cvUrl: editCvUrl.startsWith("data:") ? "local_stored" : editCvUrl };
        await updateCandidateProfile(user.uid, slimData);
      }

      // Update local profile state
      setProfile((prev) => ({
        ...prev,
        firstName: editFirstName,
        lastName: editLastName,
        title: editTitle,
        phone: editPhone,
        location: editLocation,
        bio: editBio,
        cvUrl: editCvUrl,
        photoUrl: editPhotoUrl,
        skills: editSkills,
        linkedin: editLinkedin,
        portfolio: editPortfolio,
        experiences: editExperiences,
        education: editEducation,
        certifications: editCertifications,
        languages: editLanguages,
        computerSkills: editComputerSkills,
        interests: editInterests,
      }));

      setShowEditModal(false);
      showToast("🎉 Profil et CV enregistrés avec succès !");
    } catch {
      showToast("Erreur lors de la sauvegarde du profil");
    } finally {
      setSavingProfile(false);
    }
  };

  const [aiScores, setAiScores] = useState<Record<string, {score: number, reason: string}>>({});
  const [loadingAiScore, setLoadingAiScore] = useState<Record<string, boolean>>({});

  const executeApplication = async (job: JobOffer, withTraining: boolean = false) => {
    if (!user) return;
    setApplyingId(job.id);
    try {
      await submitApplication({
        candidateId: user.uid,
        candidateName: `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() || "Candidat",
        candidateTitle: profile?.title || "",
        candidateEmail: user.email || "",
        jobId: job.id,
        jobTitle: job.title || "",
        companyName: job.companyName || "",
      });
      setApplications((prev) => [
        {
          id: `app-${Date.now()}`,
          jobId: job.id,
          status: "applied",
          appliedAt: Date.now(),
          jobTitle: job.title,
          companyName: job.companyName,
        },
        ...prev,
      ]);
      showToast(
        withTraining
          ? `✅ Candidature transmise & Demande d'inscription envoyée !`
          : `✅ Candidature envoyée à ${job.companyName} !`
      );
    } catch {
      showToast("Erreur lors de l'envoi de la candidature");
    } finally {
      setApplyingId(null);
    }
  };

  const handleInitiateApply = (job: JobOffer, missingSkills: string[], score: number) => {
    if (!user || !profile) return;

    // If candidate has missing skills OR score is below 82%:
    if (missingSkills.length > 0 || score < 82) {
      const skillsToSearch =
        missingSkills.length > 0 ? missingSkills : (job.requiredSkills || job.skills || []);
      const recs = getRecommendedFormations(skillsToSearch, job.title, trainingCourses);
      setSelectedJobForModal(job);
      setMissingSkillsForModal(skillsToSearch);
      setRecommendedFormationsForModal(recs);
      setFormationModalOpen(true);
      return;
    }

    // Direct apply if all skills matched
    executeApplication(job);
  };

  const handleConfirmApplyFromModal = async (courseToRequest?: TrainingCourse) => {
    if (!selectedJobForModal) return;
    const targetJob = selectedJobForModal;
    setFormationModalOpen(false);

    if (courseToRequest && courseToRequest.id && user) {
      try {
        await submitTrainingRequest({
          courseId: courseToRequest.id,
          courseTitle: courseToRequest.title,
          courseCategory: courseToRequest.category,
          courseDuration: courseToRequest.duration,
          coursePrice: courseToRequest.price,
          courseMode: courseToRequest.mode,
          courseLocation: courseToRequest.location,
          courseDescription: courseToRequest.description,
          courseSkills: courseToRequest.skills || [],
          centerId: courseToRequest.centerId,
          centerName: courseToRequest.centerName,
          candidateId: user.uid,
          candidateName: `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() || "Candidat",
          candidateEmail: user.email || "",
          candidatePhone: profile?.phone || "",
          candidateWilaya: profile?.location || "",
          candidateSkills: profile?.skills || [],
          candidateTitle: profile?.title || "",
          jobId: targetJob.id,
          jobTitle: targetJob.title,
          companyName: targetJob.companyName || "",
          message: `Demande d'inscription liée à la candidature au poste de : ${targetJob.title} (${targetJob.companyName || "Entreprise"}).`,
        });
      } catch (err) {
        console.warn("Training request error:", err);
      }
    }

    await executeApplication(targetJob, !!courseToRequest);
  };

  const handleRespondToInvitation = async (
    invitationId: string,
    status: "approved" | "rejected"
  ) => {
    try {
      await respondToInvitation(invitationId, status);
      showToast(
        status === "approved"
          ? "🎉 Invitation acceptée ! L'entreprise sera informée pour planifier votre entretien."
          : "❌ Invitation déclinée."
      );
    } catch {
      showToast("Erreur lors de la réponse à l'invitation.");
    }
  };

  const handleGetAiMatchScore = async (job: JobOffer) => {
    if (!profile) return;
    setLoadingAiScore(prev => ({ ...prev, [job.id]: true }));
    try {
      const candidatesToScore = [{
        id: user?.uid || "candidate-id",
        title: profile.title,
        bio: profile.bio,
        skills: profile.skills
      }];

      const res = await fetch("/api/ai/match-bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job, candidates: candidatesToScore }),
      });

      const data = await res.json();
      if (data.success && data.scores && data.scores.length > 0) {
        setAiScores(prev => ({ 
            ...prev, 
            [job.id]: { score: data.scores[0].score, reason: data.scores[0].reason }
        }));
      } else {
        showToast("Erreur lors du calcul du score IA.");
      }
    } catch (error) {
       console.error(error);
       showToast("Erreur réseau.");
    } finally {
       setLoadingAiScore(prev => ({ ...prev, [job.id]: false }));
    }
  };

  // ORDER OFFERS BY MATCHSCORE (SHOW BIGGEST SCORE FIRST BY DEFAULT)
  const processedOffers = useMemo(() => {
    const userSkills = (profile?.skills || []).map((s) => s.toLowerCase().trim()).filter(Boolean);
    const userTitle = (profile?.title || "").toLowerCase().trim();
    const userLocation = (profile?.location || "").toLowerCase().trim();

    const list = jobs.map((job) => {
      const rawSkills = job.requiredSkills || job.skills || [];
      const jobSkills = rawSkills.map((s) => s.trim()).filter(Boolean);

      const matchedSkills: string[] = [];
      const missingSkills: string[] = [];

      if (jobSkills.length > 0) {
        jobSkills.forEach((sk) => {
          const lower = sk.toLowerCase();
          const found = userSkills.some(
            (us) => us.includes(lower) || lower.includes(us)
          );
          if (found) {
            matchedSkills.push(sk);
          } else {
            missingSkills.push(sk);
          }
        });
      }

      // Compute local match score if aiScores not yet returned
      let computedScore = 55;
      if (jobSkills.length > 0) {
        computedScore += Math.round((matchedSkills.length / jobSkills.length) * 35);
      } else {
        computedScore += 25;
      }

      if (userTitle && job.title.toLowerCase().includes(userTitle)) {
        computedScore += 6;
      }
      if (userLocation && job.location?.toLowerCase().includes(userLocation)) {
        computedScore += 4;
      }
      computedScore = Math.max(45, Math.min(98, computedScore));

      const finalScore = aiScores[job.id]?.score ?? computedScore;

      return {
        job,
        score: finalScore,
        matchedSkills,
        missingSkills,
      };
    });

    // Sort by match score descending (Highest score first!)
    if (sortBy === "matchScore") {
      list.sort((a, b) => b.score - a.score);
    } else {
      list.sort((a, b) => (b.job.createdAt || 0) - (a.job.createdAt || 0));
    }

    return list;
  }, [jobs, profile, aiScores, sortBy]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "applied":
      case "Envoyée":
        return (
          <span className="px-3.5 py-1.5 rounded-xl bg-blue-50 text-[#3662e3] text-xs font-bold flex items-center gap-1.5 border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-[#3662e3]" />
            <span>Candidature Reçue</span>
          </span>
        );
      case "reviewing":
      case "En cours d'examen":
        return (
          <span className="px-3.5 py-1.5 rounded-xl bg-amber-50 text-amber-700 text-xs font-bold flex items-center gap-1.5 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>En cours d&apos;examen</span>
          </span>
        );
      case "interview":
        return (
          <span className="px-3.5 py-1.5 rounded-xl bg-purple-50 text-purple-700 text-xs font-bold flex items-center gap-1.5 border border-purple-200">
            <span className="material-symbols-outlined text-sm">calendar_month</span>
            <span>Entretien programmé</span>
          </span>
        );
      case "selected":
      case "accepted":
        return (
          <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center gap-1.5 border border-emerald-200">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span>Retenu(e)</span>
          </span>
        );
      case "rejected":
        return (
          <span className="px-3.5 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold flex items-center gap-1.5 border border-rose-200">
            <span className="material-symbols-outlined text-sm">cancel</span>
            <span>Non retenu(e)</span>
          </span>
        );
      default:
        return (
          <span className="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span>{status}</span>
          </span>
        );
    }
  };

  if (loading || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin w-10 h-10 border-4 border-[#ed952b] border-t-transparent rounded-full" />
      </div>
    );
  }

  const completenessScore = [
    profile.firstName,
    profile.lastName,
    profile.title,
    profile.phone,
    profile.location,
    profile.cvUrl,
    profile.photoUrl,
    (profile.skills?.length || 0) >= 3,
  ].filter(Boolean).length;
  const completenessPercentage = Math.round((completenessScore / 8) * 100);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col font-sora relative overflow-x-hidden">
      {/* Ambient Glassmorphic Background Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-[140px]" />
        <div className="absolute bottom-10 left-1/4 w-96 h-96 rounded-full bg-[#ed952b]/10 blur-[130px]" />
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900/90 backdrop-blur-xl text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-700/80 animate-fade-in">
          <span className="material-symbols-outlined text-[#ed952b] text-xl">verified</span>
          <span className="text-xs sm:text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Profile & Real Photo Modal */}
      <CandidateEditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleSaveProfile}
        savingProfile={savingProfile}
        editPhotoUrl={editPhotoUrl}
        handlePhotoFileUpload={handlePhotoFileUpload}
        editFirstName={editFirstName}
        setEditFirstName={setEditFirstName}
        editLastName={editLastName}
        setEditLastName={setEditLastName}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        editSkills={editSkills}
        toggleSkill={toggleSkill}
        presetSkills={ALL_PRESET_SKILLS}
        customSkill={customSkill}
        setCustomSkill={setCustomSkill}
        handleAddCustomSkill={handleAddCustomSkill}
        editLocation={editLocation}
        setEditLocation={setEditLocation}
        editPhone={editPhone}
        setEditPhone={setEditPhone}
        editCvUrl={editCvUrl}
        setEditCvUrl={setEditCvUrl}
        handleCvFileUpload={handleCvFileUpload}
        editCvText={editCvText}
        setEditCvText={setEditCvText}
        handleAnalyzeCv={handleAnalyzeCv}
        isParsingCv={isParsingCv}
        editBio={editBio}
        setEditBio={setEditBio}
        editLinkedin={editLinkedin}
        setEditLinkedin={setEditLinkedin}
        editPortfolio={editPortfolio}
        setEditPortfolio={setEditPortfolio}
        editExperiences={editExperiences}
        setEditExperiences={setEditExperiences}
        editEducation={editEducation}
        setEditEducation={setEditEducation}
        editCertifications={editCertifications}
        setEditCertifications={setEditCertifications}
        editLanguages={editLanguages}
        setEditLanguages={setEditLanguages}
        editComputerSkills={editComputerSkills}
        setEditComputerSkills={setEditComputerSkills}
        editInterests={editInterests}
        setEditInterests={setEditInterests}
      />

      {/* Header */}
      <CandidateHeader
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        activeTab={activeTab}
        profile={profile}
        onOpenEditModal={() => setShowEditModal(true)}
      />

      {/* Main Container */}
      <div className="flex-1 flex pt-16">
        {/* Sidebar */}
        <CandidateSidebar
          sidebarCollapsed={sidebarCollapsed}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          profile={profile}
          completenessPercentage={completenessPercentage}
          jobsCount={jobs.length}
          applicationsAndInvitationsCount={applications.length + invitations.length}
          unreadNotificationsCount={notifications.filter((n) => !n.read).length || undefined}
          trainingsCount={myTrainingRequests.length || undefined}
          acceptedTrainingsCount={myTrainingRequests.filter((r) => r.status === "accepted").length || undefined}
          onSignOut={signOut}
        />

        {/* Content Area */}
        <main
          className={`flex-1 transition-all duration-300 min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8 flex flex-col ${
            sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
          }`}
        >
          <div className="max-w-7xl mx-auto w-full space-y-6 flex-1">
            {activeTab === "offers" && (
              <CandidateOffersTab
                profile={profile}
                processedOffers={processedOffers}
                applications={applications}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filterContract={filterContract}
                setFilterContract={setFilterContract}
                filterLocation={filterLocation}
                setFilterLocation={setFilterLocation}
                sortBy={sortBy}
                setSortBy={setSortBy}
                aiScores={aiScores}
                handleGetAiMatchScore={handleGetAiMatchScore}
                loadingAiScore={loadingAiScore}
                handleInitiateApply={handleInitiateApply}
                applyingId={applyingId}
              />
            )}

            {activeTab === "applications" && (
              <CandidateApplicationsTab
                invitations={invitations}
                applications={applications}
                handleRespondToInvitation={handleRespondToInvitation}
                getStatusBadge={getStatusBadge}
              />
            )}

            {activeTab === "trainings" && (
              <CandidateTrainingsTab
                requests={myTrainingRequests}
                courses={trainingCourses}
              />
            )}

            {activeTab === "notifications" && (
              <CandidateNotificationsTab
                notifications={notifications}
                onNavigateToTrainings={() => setActiveTab("trainings")}
              />
            )}

            {activeTab === "profile" && (
              <CandidateProfileTab
                profile={profile}
                onOpenEditModal={() => setShowEditModal(true)}
                atsCvData={atsCvData}
                onGenerateAtsCv={handleGenerateAtsCv}
                onOpenAtsPreview={() => setShowAtsPreviewModal(true)}
                onDownloadAtsPdf={handleDownloadAtsPdf}
                isGeneratingAtsCv={isGeneratingAtsCv}
              />
            )}
          </div>

          {/* Footer */}
          <footer className="mt-8 border-t border-slate-200/80 bg-white/70 backdrop-blur-md px-6 py-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 sm:gap-2">
              <span className="font-extrabold text-slate-700">AJS Talents</span>
              <span className="hidden sm:inline">—</span>
              <span>Portail Officiel des Talents</span>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4 font-bold text-slate-600 mt-2 sm:mt-0">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Accueil
              </Link>
              <Link href="/jobs" className="hover:text-blue-600 transition-colors">
                Offres
              </Link>
              <span>Support : contact@ajstalents.dz</span>
            </div>
          </footer>
        </main>
      </div>
      
      {/* AI FORMATION RECOMMENDATION MODAL ON APPLY */}
      {user && selectedJobForModal && (
        <AiFormationModal
          isOpen={formationModalOpen}
          onClose={() => setFormationModalOpen(false)}
          job={selectedJobForModal}
          candidate={{
            uid: user.uid,
            name: `${profile.firstName || ""} ${profile.lastName || ""}`.trim() || "Candidat",
            email: user.email || "",
            phone: profile.phone || "",
            skills: profile.skills || [],
            location: profile.location || "",
            title: profile.title || "",
          }}
          missingSkills={missingSkillsForModal}
          recommendedFormations={recommendedFormationsForModal}
          onConfirmApply={handleConfirmApplyFromModal}
          isApplying={applyingId === selectedJobForModal.id}
        />
      )}

      {/* ATS CV PREVIEW MODAL */}
      <AtsCvPreviewModal
        isOpen={showAtsPreviewModal}
        onClose={() => setShowAtsPreviewModal(false)}
        cvData={atsCvData}
        onRegenerate={handleGenerateAtsCv}
        isGenerating={isGeneratingAtsCv}
      />

      {/* COACH RAKIZA CHATBOT */}
      <CandidateChatbot profile={profile} />
    </div>
  );
}
