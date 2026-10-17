"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { rtdb } from "@/lib/firebase";
import { ref, onValue } from "firebase/database";
import {
  TrainingCenterProfile,
  TrainingCourse,
  TrainingRequest,
  TrainingAdvertisement,
  createTrainingCourse,
  updateTrainingCourse,
  deleteTrainingCourse,
  updateTrainingCenterProfile,
  updateTrainingRequestStatus,
  createTrainingAdvertisement,
  deleteTrainingAdvertisement,
} from "@/lib/db";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import {
  SchoolHeader,
  SchoolSidebar,
  SchoolOverviewTab,
  SchoolCoursesTab,
  SchoolRequestsTab,
  SchoolAdsTab,
  SchoolProfileTab,
  SchoolCourseModal,
  SchoolAdModal,
  SchoolCandidateDetailsModal,
  SchoolCourseCandidatesModal,
  SchoolTab,
} from "@/components/dashboard/school";

export default function SchoolDashboard() {
  const { user, role, loading, signOut } = useAuth();
  const router = useRouter();

  // Data states
  const [profile, setProfile] = useState<TrainingCenterProfile | null>(null);
  const [courses, setCourses] = useState<TrainingCourse[]>([]);
  const [requests, setRequests] = useState<TrainingRequest[]>([]);
  const [advertisements, setAdvertisements] = useState<TrainingAdvertisement[]>([]);

  // Navigation & View state
  const [activeTab, setActiveTab] = useState<"overview" | "requests" | "courses" | "advertising" | "profile">("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Candidate profiles cache & filters
  const [candidateProfiles, setCandidateProfiles] = useState<Record<string, any>>({});
  const [requestFilter, setRequestFilter] = useState<"all" | "pending" | "contacted" | "accepted" | "declined">("all");
  const [requestCourseFilter, setRequestCourseFilter] = useState<string>("all");
  const [requestWilayaFilter, setRequestWilayaFilter] = useState<string>("all");
  const [requestSearch, setRequestSearch] = useState("");
  const [courseSearch, setCourseSearch] = useState("");

  // Modals for candidate management
  const [selectedCandidateRequest, setSelectedCandidateRequest] = useState<TrainingRequest | null>(null);
  const [courseCandidatesModalCourse, setCourseCandidatesModalCourse] = useState<TrainingCourse | null>(null);

  // Course Form & Modal state (Create / Edit)
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseTitle, setCourseTitle] = useState("");
  const [courseCategory, setCourseCategory] = useState("Informatique & Tech");
  const [courseDescription, setCourseDescription] = useState("");
  const [courseSkillsInput, setCourseSkillsInput] = useState("");
  const [courseDuration, setCourseDuration] = useState("4 semaines (60h)");
  const [courseMode, setCourseMode] = useState<"Présentiel" | "En Ligne" | "Hybride">("Hybride");
  const [courseLocation, setCourseLocation] = useState("Alger");
  const [coursePrice, setCoursePrice] = useState("35 000 DZD");
  const [courseLevel, setCourseLevel] = useState<"Débutant" | "Intermédiaire" | "Avancé" | "Tous Niveaux">("Intermédiaire");
  const [submittingCourse, setSubmittingCourse] = useState(false);

  // Profile Form state
  const [profileName, setProfileName] = useState("");
  const [profileType, setProfileType] = useState("Centre de Formation Professionnelle");
  const [profileLocation, setProfileLocation] = useState("Alger");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileAccreditation, setProfileAccreditation] = useState("");
  const [profileWebsite, setProfileWebsite] = useState("");
  const [profileLogoUrl, setProfileLogoUrl] = useState("");
  const [profileDescription, setProfileDescription] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Advertising / Sponsoring Form state
  const [showAdModal, setShowAdModal] = useState(false);
  const [adTitle, setAdTitle] = useState("");
  const [adDescription, setAdDescription] = useState("");
  const [adBannerUrl, setAdBannerUrl] = useState("");
  const [adLinkUrl, setAdLinkUrl] = useState("");
  const [adPlacement, setAdPlacement] = useState<"Homepage Hero" | "Jobs Feed" | "Formation Spotlight">("Homepage Hero");
  const [adAudience, setAdAudience] = useState<"Tous" | "Candidats" | "Recruteurs">("Candidats");
  const [adDurationDays, setAdDurationDays] = useState(15);
  const [adBudget, setAdBudget] = useState("25 000 DZD");
  const [submittingAd, setSubmittingAd] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login?role=school");
        return;
      }
      if (role && role !== "training_center" && role !== "school") {
        if (role === "admin" || user.email?.toLowerCase() === "joe@gmail.com") {
          router.push("/dashboard/admin");
        } else if (role === "candidate") {
          router.push("/dashboard/candidate");
        } else if (role === "recruiter") {
          router.push("/dashboard/recruiter");
        } else {
          router.push("/auth/login?role=school");
        }
        return;
      }
    }
    if (!user || (role && role !== "training_center" && role !== "school")) return;

    // Listen to School Profile
    const profileRef = ref(rtdb, `training_center_profiles/${user.uid}`);
    const unsubProfile = onValue(profileRef, (snap) => {
      if (snap.exists()) {
        const data = snap.val() as TrainingCenterProfile;
        setProfile(data);
        setProfileName(data.name || "");
        setProfileType(data.type || "Centre de Formation Professionnelle");
        setProfileLocation(data.location || "Alger");
        setProfilePhone(data.phone || "");
        setProfileEmail(data.email || user.email || "");
        setProfileAccreditation(data.accreditation || "Agrément Ministériel N°...");
        setProfileWebsite(data.website || "");
        setProfileLogoUrl(data.logoUrl || "");
        setProfileDescription(data.description || "");
      } else {
        const initData: TrainingCenterProfile = {
          uid: user.uid,
          name: "Centre de Formation Professionnelle",
          email: user.email || "",
          type: "Centre Certifié",
          location: "Alger",
          accreditation: "Agrément Ministère de la Formation Professionnelle",
        };
        setProfile(initData);
        setProfileName(initData.name);
        setProfileEmail(initData.email);
        setProfileLocation(initData.location);
      }
    });

    // Listen to all training courses for this center
    const coursesRef = ref(rtdb, "training_courses");
    const unsubCourses = onValue(coursesRef, (snap) => {
      const list: TrainingCourse[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const item = { id: child.key!, ...child.val() };
          if (item.centerId === user.uid) {
            list.push(item);
          }
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setCourses(list);
    });

    // Listen to candidate requests for this center
    const requestsRef = ref(rtdb, "training_requests");
    const unsubRequests = onValue(requestsRef, (snap) => {
      const list: TrainingRequest[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const item = { id: child.key!, ...child.val() };
          if (item.centerId === user.uid || (profile?.name && item.centerName === profile.name)) {
            list.push(item);
          }
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setRequests(list);
    });

    // Listen to advertising campaigns created by this center
    const adsRef = ref(rtdb, "training_advertisements");
    const unsubAds = onValue(adsRef, (snap) => {
      const list: TrainingAdvertisement[] = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          const item = { id: child.key!, ...child.val() };
          if (item.centerId === user.uid) {
            list.push(item);
          }
        });
      }
      list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setAdvertisements(list);
    });

    // Listen to candidate profiles for enrichment (wilaya, phone, skills, photo, title)
    const candProfilesRef = ref(rtdb, "candidate_profiles");
    const unsubCandProfiles = onValue(candProfilesRef, (snap) => {
      if (snap.exists()) {
        setCandidateProfiles(snap.val() || {});
      }
    });

    return () => {
      unsubProfile();
      unsubCourses();
      unsubRequests();
      unsubAds();
      unsubCandProfiles();
    };
  }, [user, loading, router, profile?.name]);

  // Handle Logo Upload (Base64 conversion)
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("⚠️ Le logo ne doit pas dépasser 2 Mo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setProfileLogoUrl(event.target.result as string);
        showToast("✅ Logo importé avec succès ! N'oubliez pas d'enregistrer.");
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle Banner Upload for Ads
  const handleAdBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      showToast("⚠️ L'image ne doit pas dépasser 3 Mo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setAdBannerUrl(event.target.result as string);
        showToast("✅ Bannière importée avec succès !");
      }
    };
    reader.readAsDataURL(file);
  };

  // Save Profile
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    try {
      await updateTrainingCenterProfile(user.uid, {
        name: profileName.trim(),
        type: profileType,
        location: profileLocation,
        phone: profilePhone.trim(),
        email: profileEmail.trim(),
        accreditation: profileAccreditation.trim(),
        website: profileWebsite.trim(),
        logoUrl: profileLogoUrl,
        description: profileDescription.trim(),
      });
      showToast("🎉 Profil de l'établissement mis à jour avec succès !");
    } catch (err) {
      console.error(err);
      showToast("❌ Erreur lors de l'enregistrement du profil.");
    } finally {
      setSavingProfile(false);
    }
  };

  // Open modal to create or edit course
  const handleOpenCourseModal = (course?: TrainingCourse) => {
    if (course) {
      setEditingCourseId(course.id || null);
      setCourseTitle(course.title);
      setCourseCategory(course.category);
      setCourseDescription(course.description);
      setCourseSkillsInput((course.skills || []).join(", "));
      setCourseDuration(course.duration);
      setCourseMode(course.mode);
      setCourseLocation(course.location);
      setCoursePrice(course.price || "35 000 DZD");
      setCourseLevel(course.level || "Intermédiaire");
    } else {
      setEditingCourseId(null);
      setCourseTitle("");
      setCourseCategory("Informatique & Tech");
      setCourseDescription("");
      setCourseSkillsInput("");
      setCourseDuration("4 semaines (60h)");
      setCourseMode("Hybride");
      setCourseLocation(profile?.location || "Alger");
      setCoursePrice("35 000 DZD");
      setCourseLevel("Intermédiaire");
    }
    setShowCourseModal(true);
  };

  // Save Course (Create / Edit)
  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmittingCourse(true);

    const skillsArray = courseSkillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editingCourseId) {
        await updateTrainingCourse(editingCourseId, {
          title: courseTitle.trim(),
          category: courseCategory,
          description: courseDescription.trim(),
          skills: skillsArray,
          duration: courseDuration.trim(),
          mode: courseMode,
          location: courseLocation,
          price: coursePrice.trim(),
          level: courseLevel,
        });
        showToast("✅ Formation modifiée avec succès !");
      } else {
        await createTrainingCourse({
          centerId: user.uid,
          centerName: profile?.name || "Centre de Formation",
          centerLocation: profile?.location || courseLocation,
          title: courseTitle.trim(),
          category: courseCategory,
          description: courseDescription.trim(),
          skills: skillsArray,
          duration: courseDuration.trim(),
          mode: courseMode,
          location: courseLocation,
          price: coursePrice.trim(),
          level: courseLevel,
        });
        showToast("🎉 Nouvelle formation publiée au catalogue national !");
      }
      setShowCourseModal(false);
      setActiveTab("courses");
    } catch (err) {
      console.error(err);
      showToast("❌ Erreur lors de l'enregistrement de la formation.");
    } finally {
      setSubmittingCourse(false);
    }
  };

  // Delete Course
  const handleDeleteCourse = async (courseId: string) => {
    if (!user) return;
    if (confirm("Voulez-vous vraiment supprimer cette formation du catalogue ?")) {
      try {
        await deleteTrainingCourse(courseId, user.uid);
        showToast("🗑️ Formation supprimée du catalogue.");
      } catch (err) {
        console.error(err);
        showToast("❌ Erreur lors de la suppression.");
      }
    }
  };

  // Update Candidate Request Status
  const handleUpdateRequestStatus = async (
    requestId: string,
    newStatus: "pending" | "contacted" | "accepted" | "declined"
  ) => {
    try {
      await updateTrainingRequestStatus(requestId, newStatus);
      showToast(
        newStatus === "accepted"
          ? "🎉 Inscription validée ! Le candidat a été notifié."
          : newStatus === "contacted"
          ? "📞 Candidat marqué comme contacté."
          : newStatus === "declined"
          ? "❌ Demande refusée."
          : "Demande mise à jour."
      );
    } catch (err) {
      console.error(err);
      showToast("❌ Erreur lors de la mise à jour de la demande.");
    }
  };

  // Submit Advertising Campaign
  const handleSaveAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmittingAd(true);
    try {
      await createTrainingAdvertisement({
        centerId: user.uid,
        centerName: profile?.name || "Centre Partenaire",
        title: adTitle.trim(),
        description: adDescription.trim(),
        bannerUrl: adBannerUrl,
        linkUrl: adLinkUrl.trim(),
        placement: adPlacement,
        targetAudience: adAudience,
        durationDays: Number(adDurationDays),
        budget: adBudget.trim(),
      });
      showToast("🚀 Demande de publicité envoyée avec succès à l'administration AJS !");
      setShowAdModal(false);
      setAdTitle("");
      setAdDescription("");
      setAdBannerUrl("");
      setAdLinkUrl("");
    } catch (err) {
      console.error(err);
      showToast("❌ Erreur lors de l'envoi de la campagne publicitaire.");
    } finally {
      setSubmittingAd(false);
    }
  };

  // Delete Advertising
  const handleDeleteAd = async (adId: string) => {
    if (!user) return;
    if (confirm("Voulez-vous retirer cette campagne publicitaire ?")) {
      try {
        await deleteTrainingAdvertisement(adId, user.uid);
        showToast("🗑️ Campagne publicitaire retirée.");
      } catch (err) {
        console.error(err);
        showToast("❌ Erreur lors de la suppression de la publicité.");
      }
    }
  };

  // Helper to resolve candidate info from request or cached candidate profile
  const getCandidateInfo = (req: TrainingRequest) => {
    const prof = candidateProfiles[req.candidateId] || {};
    const wilaya = req.candidateWilaya || prof.location || "";
    const phone = req.candidatePhone || prof.phone || "";
    const title = req.candidateTitle || prof.title || "";
    const skills: string[] =
      req.candidateSkills && req.candidateSkills.length > 0
        ? req.candidateSkills
        : prof.skills || [];
    const photoUrl = prof.photoUrl || "";
    const bio = prof.bio || "";
    const cvUrl = prof.cvUrl || "";
    return { wilaya, phone, title, skills, photoUrl, bio, cvUrl };
  };

  // Filtered Requests with multi-filters
  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const candInfo = getCandidateInfo(r);
      const matchStatus = requestFilter === "all" || r.status === requestFilter;
      const matchCourse =
        requestCourseFilter === "all" ||
        r.courseId === requestCourseFilter ||
        r.courseTitle === requestCourseFilter;
      const matchWilaya =
        requestWilayaFilter === "all" ||
        candInfo.wilaya.toLowerCase().includes(requestWilayaFilter.toLowerCase());

      const query = requestSearch.toLowerCase().trim();
      const matchSearch =
        !query ||
        r.candidateName.toLowerCase().includes(query) ||
        r.courseTitle.toLowerCase().includes(query) ||
        r.candidateEmail.toLowerCase().includes(query) ||
        candInfo.phone.toLowerCase().includes(query) ||
        candInfo.title.toLowerCase().includes(query) ||
        candInfo.wilaya.toLowerCase().includes(query) ||
        (r.jobTitle && r.jobTitle.toLowerCase().includes(query)) ||
        (r.companyName && r.companyName.toLowerCase().includes(query)) ||
        candInfo.skills.some((s) => s.toLowerCase().includes(query));

      return matchStatus && matchCourse && matchWilaya && matchSearch;
    });
  }, [requests, requestFilter, requestCourseFilter, requestWilayaFilter, requestSearch, candidateProfiles]);

  // Filtered Courses
  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      return (
        !courseSearch ||
        c.title.toLowerCase().includes(courseSearch.toLowerCase()) ||
        c.category.toLowerCase().includes(courseSearch.toLowerCase()) ||
        c.skills.some((s) => s.toLowerCase().includes(courseSearch.toLowerCase()))
      );
    });
  }, [courses, courseSearch]);

  // Key stats
  const pendingRequestsCount = requests.filter((r) => r.status === "pending").length;
  const approvedAdsCount = advertisements.filter((a) => a.status === "approved").length;
  const pendingAdsCount = advertisements.filter((a) => a.status === "pending").length;

  if (loading || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 flex font-sora">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900/95 backdrop-blur-xl text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700/80 animate-fade-in">
          <span className="material-symbols-outlined text-[#ed952b] text-xl">verified</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Sidebar */}
      <SchoolSidebar
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profileName={profileName}
        profileLogoUrl={profileLogoUrl}
        pendingRequestsCount={pendingRequestsCount}
        coursesCount={courses.length}
        approvedAdsCount={approvedAdsCount}
        onSignOut={signOut}
      />

      {/* Main Body */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-72"
        }`}
      >
        {/* Top Header */}
        <SchoolHeader
          profileName={profileName}
          profileType={profile.type}
          profileLocation={profile.location}
          setMobileMenuOpen={setMobileMenuOpen}
          onOpenCourseModal={() => handleOpenCourseModal()}
          onOpenAdModal={() => setShowAdModal(true)}
        />

        {/* Content Container */}
        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto flex-1 space-y-8">
          {activeTab === "overview" && (
            <SchoolOverviewTab
              setActiveTab={setActiveTab}
              courses={courses}
              requests={requests}
              advertisements={advertisements}
              pendingRequestsCount={pendingRequestsCount}
              approvedAdsCount={approvedAdsCount}
              pendingAdsCount={pendingAdsCount}
              handleUpdateRequestStatus={handleUpdateRequestStatus}
              setSelectedCandidateRequest={(req) => setSelectedCandidateRequest(req)}
              setShowAdModal={setShowAdModal}
            />
          )}

          {activeTab === "requests" && (
            <SchoolRequestsTab
              requests={requests}
              filteredRequests={filteredRequests}
              courses={courses}
              pendingRequestsCount={pendingRequestsCount}
              requestSearch={requestSearch}
              setRequestSearch={setRequestSearch}
              requestCourseFilter={requestCourseFilter}
              setRequestCourseFilter={setRequestCourseFilter}
              requestWilayaFilter={requestWilayaFilter}
              setRequestWilayaFilter={setRequestWilayaFilter}
              requestFilter={requestFilter}
              setRequestFilter={setRequestFilter}
              getCandidateInfo={getCandidateInfo}
              handleUpdateRequestStatus={handleUpdateRequestStatus}
              setSelectedCandidateRequest={(req) => setSelectedCandidateRequest(req)}
            />
          )}

          {activeTab === "courses" && (
            <SchoolCoursesTab
              filteredCourses={filteredCourses}
              courseSearch={courseSearch}
              setCourseSearch={setCourseSearch}
              requests={requests}
              handleOpenCourseModal={handleOpenCourseModal}
              handleDeleteCourse={handleDeleteCourse}
              setCourseCandidatesModalCourse={setCourseCandidatesModalCourse}
            />
          )}

          {activeTab === "advertising" && (
            <SchoolAdsTab
              advertisements={advertisements}
              setShowAdModal={setShowAdModal}
              handleDeleteAd={handleDeleteAd}
            />
          )}

          {activeTab === "profile" && (
            <SchoolProfileTab
              profileLogoUrl={profileLogoUrl}
              setProfileLogoUrl={setProfileLogoUrl}
              handleLogoUpload={handleLogoUpload}
              profileName={profileName}
              setProfileName={setProfileName}
              profileType={profileType}
              setProfileType={setProfileType}
              profileAccreditation={profileAccreditation}
              setProfileAccreditation={setProfileAccreditation}
              profileLocation={profileLocation}
              setProfileLocation={setProfileLocation}
              profilePhone={profilePhone}
              setProfilePhone={setProfilePhone}
              profileEmail={profileEmail}
              setProfileEmail={setProfileEmail}
              profileWebsite={profileWebsite}
              setProfileWebsite={setProfileWebsite}
              profileDescription={profileDescription}
              setProfileDescription={setProfileDescription}
              savingProfile={savingProfile}
              handleSaveProfile={handleSaveProfile}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <SchoolCourseModal
        isOpen={showCourseModal}
        onClose={() => setShowCourseModal(false)}
        editingCourseId={editingCourseId}
        courseTitle={courseTitle}
        setCourseTitle={setCourseTitle}
        courseCategory={courseCategory}
        setCourseCategory={setCourseCategory}
        courseMode={courseMode}
        setCourseMode={setCourseMode}
        courseDuration={courseDuration}
        setCourseDuration={setCourseDuration}
        courseLocation={courseLocation}
        setCourseLocation={setCourseLocation}
        coursePrice={coursePrice}
        setCoursePrice={setCoursePrice}
        courseSkillsInput={courseSkillsInput}
        setCourseSkillsInput={setCourseSkillsInput}
        courseDescription={courseDescription}
        setCourseDescription={setCourseDescription}
        submittingCourse={submittingCourse}
        onSubmit={handleSaveCourse}
      />

      <SchoolAdModal
        isOpen={showAdModal}
        onClose={() => setShowAdModal(false)}
        adTitle={adTitle}
        setAdTitle={setAdTitle}
        adDescription={adDescription}
        setAdDescription={setAdDescription}
        adBannerUrl={adBannerUrl}
        handleAdBannerUpload={handleAdBannerUpload}
        adPlacement={adPlacement}
        setAdPlacement={setAdPlacement}
        adAudience={adAudience}
        setAdAudience={setAdAudience}
        adDurationDays={adDurationDays}
        setAdDurationDays={setAdDurationDays}
        adLinkUrl={adLinkUrl}
        setAdLinkUrl={setAdLinkUrl}
        submittingAd={submittingAd}
        onSubmit={handleSaveAd}
      />

      <SchoolCourseCandidatesModal
        course={courseCandidatesModalCourse}
        onClose={() => setCourseCandidatesModalCourse(null)}
        requests={requests}
        getCandidateInfo={getCandidateInfo}
        handleUpdateRequestStatus={handleUpdateRequestStatus}
        onSelectCandidate={(req) => setSelectedCandidateRequest(req)}
        onFilterByCourseInRequestsTab={(courseId) => {
          setRequestCourseFilter(courseId);
          setActiveTab("requests");
          setCourseCandidatesModalCourse(null);
        }}
      />

      <SchoolCandidateDetailsModal
        request={selectedCandidateRequest}
        onClose={() => setSelectedCandidateRequest(null)}
        getCandidateInfo={getCandidateInfo}
        handleUpdateRequestStatus={handleUpdateRequestStatus}
        setSelectedCandidateRequest={setSelectedCandidateRequest}
      />
    </div>
  );
}
