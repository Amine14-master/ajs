import { rtdb } from "./firebase";
import { ref, push, update, serverTimestamp, get } from "firebase/database";

// ─────────────────────────────────────────────────
// Job Creation – Atomic multi-path write
// ─────────────────────────────────────────────────
export interface CreateJobPayload {
  companyId: string;
  title: string;
  description: string;
  contractType: string;
  location: string;
  skills?: string[];
  salary?: string;
  companyName?: string;
  logoUrl?: string;
}

export async function createJob(payload: CreateJobPayload): Promise<string> {
  const newJobRef = push(ref(rtdb, "jobs"));
  const jobId = newJobRef.key!;

  let compName = (payload.companyName || "").trim();
  let logoUrl = (payload.logoUrl || "").trim();

  if (!compName || !logoUrl) {
    try {
      const compSnap = await get(ref(rtdb, `company_profiles/${payload.companyId}`));
      if (compSnap.exists()) {
        const cVal = compSnap.val();
        if (!compName && cVal?.companyName) compName = String(cVal.companyName).trim();
        if (!logoUrl && cVal?.logoUrl) logoUrl = String(cVal.logoUrl).trim();
      }
    } catch {
      // ignore fetch error
    }
  }

  const updates: Record<string, unknown> = {};
  updates[`/jobs/${jobId}`] = {
    ...payload,
    companyName: compName || "Entreprise Partenaire",
    logoUrl: logoUrl || "",
    createdAt: serverTimestamp(),
  };
  updates[`/company_jobs/${payload.companyId}/${jobId}`] = true;

  await update(ref(rtdb), updates);
  return jobId;
}

// ─────────────────────────────────────────────────
// Application Submission – Atomic multi-path write
// ─────────────────────────────────────────────────
export interface SubmitApplicationPayload {
  candidateId: string;
  candidateName?: string;
  candidateEmail?: string;
  candidateTitle?: string;
  jobId: string;
  jobTitle?: string;
  companyId?: string;
  companyName?: string;
}

export async function submitApplication(
  payload: SubmitApplicationPayload
): Promise<string> {
  const newAppRef = push(ref(rtdb, "applications"));
  const applicationId = newAppRef.key!;

  const updates: Record<string, unknown> = {};
  updates[`/applications/${applicationId}`] = {
    id: applicationId,
    candidateId: payload.candidateId,
    candidateName: payload.candidateName || "",
    candidateEmail: payload.candidateEmail || "",
    candidateTitle: payload.candidateTitle || "",
    jobId: payload.jobId,
    jobTitle: payload.jobTitle || "",
    companyId: payload.companyId || "",
    companyName: payload.companyName || "",
    status: "applied",
    appliedAt: serverTimestamp(),
  };
  updates[`/job_applications/${payload.jobId}/${applicationId}`] = true;
  updates[`/candidate_applications/${payload.candidateId}/${applicationId}`] = true;

  await update(ref(rtdb), updates);
  return applicationId;
}

export async function updateApplicationStatus(
  applicationId: string,
  candidateId: string,
  jobId: string,
  newStatus: string
): Promise<void> {
  const updates: Record<string, unknown> = {};
  updates[`/applications/${applicationId}/status`] = newStatus;
  updates[`/applications/${applicationId}/updatedAt`] = serverTimestamp();
  if (candidateId) {
    updates[`/candidate_applications/${candidateId}/${applicationId}/status`] = newStatus;
  }
  if (jobId) {
    updates[`/job_applications/${jobId}/${applicationId}/status`] = newStatus;
  }
  await update(ref(rtdb), updates);
}

// ─────────────────────────────────────────────────
// Admin Approval – Atomic multi-path write
// ─────────────────────────────────────────────────
export async function approveRecruiter(uid: string): Promise<void> {
  const updates: Record<string, unknown> = {};
  updates[`/pending_recruiters/${uid}`] = null;           // remove from queue
  updates[`/company_profiles/${uid}/status`] = "approved"; // approve the company

  await update(ref(rtdb), updates);
}

export async function rejectRecruiter(uid: string): Promise<void> {
  const updates: Record<string, unknown> = {};
  updates[`/pending_recruiters/${uid}`] = null;
  updates[`/company_profiles/${uid}/status`] = "rejected";

  await update(ref(rtdb), updates);
}

export async function setRecruiterStatus(uid: string, status: "pending" | "approved" | "rejected"): Promise<void> {
  const updates: Record<string, unknown> = {};
  updates[`/company_profiles/${uid}/status`] = status;
  if (status === "pending") {
    updates[`/pending_recruiters/${uid}`] = true;
  } else {
    updates[`/pending_recruiters/${uid}`] = null;
  }
  await update(ref(rtdb), updates);
}

// ─────────────────────────────────────────────────
// Recruiter Registration – Atomic multi-path write
// ─────────────────────────────────────────────────
export interface RegisterRecruiterPayload {
  uid: string;
  email: string;
  companyName: string;
  description: string;
  website: string;
  location: string;
}

export async function registerRecruiter(
  payload: RegisterRecruiterPayload
): Promise<void> {
  const existingRoleSnap = await get(ref(rtdb, `users/${payload.uid}/role`));
  if (existingRoleSnap.exists() && existingRoleSnap.val() !== "recruiter") {
    throw new Error(`Ce compte est déjà enregistré avec le rôle "${existingRoleSnap.val()}". Impossible de changer de rôle.`);
  }

  const updates: Record<string, unknown> = {};
  updates[`/users/${payload.uid}`] = {
    email: payload.email,
    role: "recruiter",
    createdAt: serverTimestamp(),
  };
  updates[`/company_profiles/${payload.uid}`] = {
    companyName: payload.companyName,
    logoUrl: "",
    description: payload.description,
    website: payload.website,
    location: payload.location,
    status: "pending",
  };
  updates[`/pending_recruiters/${payload.uid}`] = true;

  await update(ref(rtdb), updates);
}

// ─────────────────────────────────────────────────
// Candidate Registration – Atomic multi-path write
// ─────────────────────────────────────────────────
export interface RegisterCandidatePayload {
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  location: string;
}

export async function registerCandidate(
  payload: RegisterCandidatePayload
): Promise<void> {
  const existingRoleSnap = await get(ref(rtdb, `users/${payload.uid}/role`));
  if (existingRoleSnap.exists() && existingRoleSnap.val() !== "candidate") {
    throw new Error(`Ce compte est déjà enregistré avec le rôle "${existingRoleSnap.val()}". Impossible de changer de rôle.`);
  }

  const updates: Record<string, unknown> = {};
  updates[`/users/${payload.uid}`] = {
    email: payload.email,
    role: "candidate",
    createdAt: serverTimestamp(),
  };
  updates[`/candidate_profiles/${payload.uid}`] = {
    firstName: payload.firstName,
    lastName: payload.lastName,
    phone: payload.phone,
    location: payload.location,
    skills: [],
    cvUrl: "",
  };

  await update(ref(rtdb), updates);
}

export async function updateCandidateProfile(
  uid: string,
  data: Record<string, unknown>
): Promise<void> {
  const updates: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    updates[`/candidate_profiles/${uid}/${key}`] = value;
  }
  await update(ref(rtdb), updates);
}


// ─────────────────────────────────────────────────
// Admin Registration – Atomic write
// ─────────────────────────────────────────────────
export interface RegisterAdminPayload {
  uid: string;
  email: string;
  name?: string;
}

export async function registerAdmin(
  payload: RegisterAdminPayload
): Promise<void> {
  const updates: Record<string, unknown> = {};
  updates[`/users/${payload.uid}`] = {
    email: payload.email,
    role: "admin",
    name: payload.name || "Super Administrator",
    createdAt: serverTimestamp(),
  };

  await update(ref(rtdb), updates);
}

// ─────────────────────────────────────────────────
// Data Fetchers
// ─────────────────────────────────────────────────
export async function getUserRole(uid: string): Promise<string | null> {
  const snap = await get(ref(rtdb, `users/${uid}/role`));
  return snap.exists() ? (snap.val() as string) : null;
}

// ─────────────────────────────────────────────────
// Recruiter <-> Candidate Invitation / Offer System
// ─────────────────────────────────────────────────
export interface CandidateInvitation {
  id?: string;
  candidateId: string;
  recruiterId: string;
  companyName: string;
  jobId?: string;
  jobTitle?: string;
  message?: string;
  status: "pending" | "approved" | "rejected";
  createdAt?: number;
  respondedAt?: number;
}

export async function sendCandidateInvitation(
  payload: Omit<CandidateInvitation, "id" | "status" | "createdAt">
): Promise<string> {
  const newInvRef = push(ref(rtdb, "invitations"));
  const invitationId = newInvRef.key!;

  const updates: Record<string, unknown> = {};
  updates[`/invitations/${invitationId}`] = {
    ...payload,
    id: invitationId,
    status: "pending",
    createdAt: serverTimestamp(),
  };
  updates[`/candidate_invitations/${payload.candidateId}/${invitationId}`] = true;
  updates[`/recruiter_invitations/${payload.recruiterId}/${invitationId}`] = true;

  await update(ref(rtdb), updates);
  return invitationId;
}

export async function respondToInvitation(
  invitationId: string,
  status: "approved" | "rejected"
): Promise<void> {
  await update(ref(rtdb, `invitations/${invitationId}`), {
    status,
    respondedAt: serverTimestamp(),
  });
}

// ─────────────────────────────────────────────────
// Training Center / School Ecosystem & Course Requests
// ─────────────────────────────────────────────────
export interface TrainingCenterProfile {
  uid: string;
  name: string;
  email: string;
  type: string;
  location: string;
  phone?: string;
  accreditation?: string;
  description?: string;
  website?: string;
  logoUrl?: string;
  status?: "pending" | "approved";
  createdAt?: number;
}

export interface RegisterTrainingCenterPayload {
  uid: string;
  email: string;
  name: string;
  type: string;
  location: string;
  phone?: string;
  accreditation?: string;
  description?: string;
  website?: string;
}

export async function registerTrainingCenter(
  payload: RegisterTrainingCenterPayload
): Promise<void> {
  const existingRoleSnap = await get(ref(rtdb, `users/${payload.uid}/role`));
  if (
    existingRoleSnap.exists() &&
    existingRoleSnap.val() !== "training_center" &&
    existingRoleSnap.val() !== "school"
  ) {
    throw new Error(`Ce compte est déjà enregistré avec le rôle "${existingRoleSnap.val()}". Impossible de changer de rôle.`);
  }

  const updates: Record<string, unknown> = {};
  updates[`/users/${payload.uid}`] = {
    email: payload.email,
    role: "training_center",
    createdAt: serverTimestamp(),
  };
  updates[`/training_center_profiles/${payload.uid}`] = {
    uid: payload.uid,
    name: payload.name,
    email: payload.email,
    type: payload.type || "Centre de Formation Professionnelle",
    location: payload.location,
    phone: payload.phone || "",
    accreditation: payload.accreditation || "Agrément Étatique / Certifié",
    description: payload.description || "",
    website: payload.website || "",
    status: "approved",
    createdAt: serverTimestamp(),
  };

  await update(ref(rtdb), updates);
}

export interface TrainingCourse {
  id?: string;
  centerId: string;
  centerName: string;
  centerLocation?: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  duration: string;
  mode: "Présentiel" | "En Ligne" | "Hybride";
  location: string;
  price?: string;
  level?: "Débutant" | "Intermédiaire" | "Avancé" | "Tous Niveaux";
  badge?: string;
  createdAt?: number;
}

export async function createTrainingCourse(
  payload: Omit<TrainingCourse, "id" | "createdAt">
): Promise<string> {
  const newCourseRef = push(ref(rtdb, "training_courses"));
  const courseId = newCourseRef.key!;

  const updates: Record<string, unknown> = {};
  updates[`/training_courses/${courseId}`] = {
    ...payload,
    id: courseId,
    createdAt: serverTimestamp(),
  };
  updates[`/center_courses/${payload.centerId}/${courseId}`] = true;

  await update(ref(rtdb), updates);
  return courseId;
}

export interface TrainingRequest {
  id?: string;
  courseId: string;
  courseTitle: string;
  courseCategory?: string;
  courseDuration?: string;
  coursePrice?: string;
  courseMode?: string;
  courseLocation?: string;
  courseDescription?: string;
  courseSkills?: string[];
  centerId: string;
  centerName: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone?: string;
  candidateWilaya?: string;
  candidateSkills?: string[];
  candidateTitle?: string;
  jobId?: string;
  jobTitle?: string;
  companyName?: string;
  message?: string;
  status: "pending" | "contacted" | "accepted" | "declined";
  createdAt?: number;
  updatedAt?: number;
}

export async function submitTrainingRequest(
  payload: Omit<TrainingRequest, "id" | "status" | "createdAt">
): Promise<string> {
  const newReqRef = push(ref(rtdb, "training_requests"));
  const requestId = newReqRef.key!;

  const updates: Record<string, unknown> = {};
  updates[`/training_requests/${requestId}`] = {
    ...payload,
    id: requestId,
    status: "pending",
    createdAt: serverTimestamp(),
  };
  updates[`/center_requests/${payload.centerId}/${requestId}`] = true;
  updates[`/candidate_training_requests/${payload.candidateId}/${requestId}`] = true;

  await update(ref(rtdb), updates);
  return requestId;
}

export async function updateTrainingRequestStatus(
  requestId: string,
  status: "pending" | "contacted" | "accepted" | "declined"
): Promise<void> {
  await update(ref(rtdb, `training_requests/${requestId}`), {
    status,
    updatedAt: serverTimestamp(),
  });

  try {
    const snap = await get(ref(rtdb, `training_requests/${requestId}`));
    if (snap.exists()) {
      const reqData = snap.val() as TrainingRequest;
      if (reqData.candidateId) {
        const notifRef = push(ref(rtdb, "notifications"));
        const title =
          status === "accepted"
            ? `🎉 Inscription Validée : ${reqData.courseTitle || "Formation"}`
            : status === "declined"
            ? `Information : Demande non retenue (${reqData.courseTitle || "Formation"})`
            : status === "contacted"
            ? `L'école ${reqData.centerName || "Partenaire"} a pris contact avec vous`
            : `Mise à jour : ${reqData.courseTitle || "Formation"}`;

        const message =
          status === "accepted"
            ? `Félicitations ! L'école "${reqData.centerName || "Centre de formation"}" a validé votre inscription pour la formation "${reqData.courseTitle}". Vous pouvez maintenant consulter toutes les informations détaillées dans votre espace "Mes Formations".`
            : status === "declined"
            ? `L'école "${reqData.centerName || "Centre de formation"}" vous informe que votre demande d'inscription pour "${reqData.courseTitle}" n'a pas pu être retenue pour la session actuelle.`
            : status === "contacted"
            ? `L'école "${reqData.centerName || "Centre de formation"}" a mis à jour votre dossier et vous contactera prochainement au sujet de la formation "${reqData.courseTitle}".`
            : `Le statut de votre demande de formation "${reqData.courseTitle}" a été actualisé.`;

        await update(notifRef, {
          userId: reqData.candidateId,
          title,
          message,
          type: "training_status",
          status,
          trainingRequestId: requestId,
          courseId: reqData.courseId || "",
          courseTitle: reqData.courseTitle || "",
          centerId: reqData.centerId || "",
          centerName: reqData.centerName || "",
          createdAt: Date.now(),
          read: false,
        });
      }
    }
  } catch (err) {
    console.error("Error creating training notification:", err);
  }
}

export async function updateTrainingCenterProfile(
  uid: string,
  data: Partial<TrainingCenterProfile>
): Promise<void> {
  const updates: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    updates[`/training_center_profiles/${uid}/${key}`] = value;
  }
  if (data.name) {
    updates[`/users/${uid}/name`] = data.name;
  }
  await update(ref(rtdb), updates);
}

export async function updateTrainingCourse(
  courseId: string,
  data: Partial<TrainingCourse>
): Promise<void> {
  const updates: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    updates[`/training_courses/${courseId}/${key}`] = value;
  }
  await update(ref(rtdb), updates);
}

export async function deleteTrainingCourse(
  courseId: string,
  centerId: string
): Promise<void> {
  const updates: Record<string, unknown> = {};
  updates[`/training_courses/${courseId}`] = null;
  updates[`/center_courses/${centerId}/${courseId}`] = null;
  await update(ref(rtdb), updates);
}

// ─────────────────────────────────────────────────
// Advertisements / Sponsored Campaigns Ecosystem
// ─────────────────────────────────────────────────
export interface TrainingAdvertisement {
  id?: string;
  centerId: string;
  centerName: string;
  title: string;
  description?: string;
  bannerUrl?: string;
  linkUrl?: string;
  targetAudience: "Tous" | "Candidats" | "Recruteurs";
  placement: "Homepage Hero" | "Jobs Feed" | "Formation Spotlight";
  budget?: string;
  durationDays?: number;
  status: "pending" | "approved" | "rejected";
  adminNotes?: string;
  createdAt?: number;
  approvedAt?: number;
}

export async function createTrainingAdvertisement(
  payload: Omit<TrainingAdvertisement, "id" | "status" | "createdAt">
): Promise<string> {
  const newAdRef = push(ref(rtdb, "training_advertisements"));
  const adId = newAdRef.key!;

  const updates: Record<string, unknown> = {};
  updates[`/training_advertisements/${adId}`] = {
    ...payload,
    id: adId,
    status: "pending",
    createdAt: serverTimestamp(),
  };
  updates[`/center_advertisements/${payload.centerId}/${adId}`] = true;

  await update(ref(rtdb), updates);
  return adId;
}

export async function updateAdvertisementStatus(
  adId: string,
  status: "approved" | "rejected" | "pending",
  adminNotes?: string
): Promise<void> {
  await update(ref(rtdb, `training_advertisements/${adId}`), {
    status,
    adminNotes: adminNotes || "",
    approvedAt: status === "approved" ? serverTimestamp() : null,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTrainingAdvertisement(
  adId: string,
  centerId?: string
): Promise<void> {
  const updates: Record<string, unknown> = {};
  updates[`/training_advertisements/${adId}`] = null;
  if (centerId) {
    updates[`/center_advertisements/${centerId}/${adId}`] = null;
  }
  await update(ref(rtdb), updates);
}

