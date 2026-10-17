"use client";

import { Suspense, useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { registerCandidate, registerRecruiter, registerTrainingCenter } from "@/lib/db";
import { getFirebaseErrorMessage } from "@/lib/authErrors";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
          <div className="animate-spin w-8 h-8 border-4 border-[#E8961E] border-t-transparent rounded-full" />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}

function RegisterForm() {
  const { signUp } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRole = searchParams.get("role") || "";
  const defaultRole =
    rawRole === "training_center" || rawRole === "school"
      ? "training_center"
      : rawRole === "recruiter"
      ? "recruiter"
      : "candidate";

  const [role, setRole] = useState<"candidate" | "recruiter" | "training_center">(defaultRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [schoolType, setSchoolType] = useState("Centre de Formation Professionnelle");
  const [schoolPhone, setSchoolPhone] = useState("");
  const [schoolAccreditation, setSchoolAccreditation] = useState("Agrément Étatique / Ministère");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (rawRole === "recruiter") {
      setRole("recruiter");
    } else if (rawRole === "training_center" || rawRole === "school") {
      setRole("training_center");
    } else if (rawRole === "candidate") {
      setRole("candidate");
    }
  }, [rawRole]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const cleanEmail = (email || "")
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .trim()
      .toLowerCase();
    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setError("Veuillez saisir une adresse email valide (ex: contact@exemple.com).");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit comporter au moins 6 caractères.");
      setLoading(false);
      return;
    }

    if (cleanEmail === "joe@gmail.com") {
      setError("Cette adresse email est strictement réservée à l'administration centrale du Sommet.");
      setLoading(false);
      return;
    }

    try {
      const user = await signUp(cleanEmail, password);
      if (role === "candidate") {
        await registerCandidate({
          uid: user.uid,
          email: cleanEmail,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phone: "",
          location: location.trim(),
        });
        router.push("/dashboard/candidate");
      } else if (role === "recruiter") {
        await registerRecruiter({
          uid: user.uid,
          email: cleanEmail,
          companyName: companyName.trim(),
          description: "",
          website: "",
          location: location.trim(),
        });
        router.push("/dashboard/recruiter");
      } else {
        await registerTrainingCenter({
          uid: user.uid,
          email: cleanEmail,
          name: schoolName.trim() || "Centre de Formation Professionnelle",
          type: schoolType,
          location: location.trim() || "Alger",
          phone: schoolPhone.trim(),
          accreditation: schoolAccreditation.trim() || "Agrément État",
        });
        router.push("/dashboard/school");
      }
    } catch (err: any) {
      if (err?.code === "auth/email-already-in-use") {
        setError(
          "❌ Cette adresse email est déjà enregistrée sur Algeria Job Summit. Chaque compte est strictement lié à un rôle unique (Candidat, Recruteur ou Établissement). Si vous possédez déjà un compte, veuillez vous connecter dans l'espace correspondant."
        );
      } else {
        setError(getFirebaseErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  };

  const roleConfig = {
    candidate: {
      tag: "Compte Candidat",
      title: "Rejoignez le Premier Vivier de Talents",
      gradient: "from-[#14648e] via-[#2196c8] to-[#1a7bab]",
      buttonGradient: "from-[#E8961E] via-[#f58220] to-[#ea580c]",
      accentColor: "text-[#E8961E]",
      benefits: [
        {
          icon: "bolt",
          title: "Matching Intelligent",
          desc: "Notre algorithme IA connecte instantanément votre profil aux offres compatibles dans votre wilaya.",
        },
        {
          icon: "groups",
          title: "Réseau de 480+ Entreprises",
          desc: "Accédez aux recruteurs de Sonatrach, Cevital, Ooredoo, Sanofi et des centaines d'autres.",
        },
        {
          icon: "verified",
          title: "Visibilité Nationale",
          desc: "Développez votre carrière et accédez aux journées de job-dating en présentiel au salon d'Alger.",
        },
      ],
    },
    recruiter: {
      tag: "Compte Recruteur",
      title: "Recrutez Vos Futurs Talents avec l'AJS",
      gradient: "from-[#0a1b3a] via-[#102d5e] to-[#1d4ed8]",
      buttonGradient: "from-blue-600 to-indigo-600",
      accentColor: "text-blue-400",
      benefits: [
        {
          icon: "groups",
          title: "50 000+ Profils Préqualifiés",
          desc: "Accédez à une CVthèque nationale d'ingénieurs, managers et techniciens qualifiés.",
        },
        {
          icon: "dashboard_customize",
          title: "Tableau de Bord Intuitif",
          desc: "Diffusez vos offres, filtrez par critères précis et téléchargez les CV en un clic.",
        },
        {
          icon: "storefront",
          title: "Stand & Marque Employeur",
          desc: "Exposez au salon physique d'Alger et boostez votre attractivité auprès des jeunes diplômés.",
        },
      ],
    },
    training_center: {
      tag: "Compte Établissement",
      title: "Faites Rayonner vos Formations",
      gradient: "from-[#0c3954] via-[#14648e] to-[#2196c8]",
      buttonGradient: "from-[#14648e] to-[#2196c8]",
      accentColor: "text-sky-300",
      benefits: [
        {
          icon: "school",
          title: "Visibilité Étudiants & Pros",
          desc: "Présentez vos diplômes, certifications et bootcamps à un public en quête d'orientation.",
        },
        {
          icon: "handshake",
          title: "Partenariats Écoles-Entreprises",
          desc: "Nouez des partenariats stratégiques pour faciliter les stages et PFE de vos promotions.",
        },
        {
          icon: "verified",
          title: "Accréditation Reconnue",
          desc: "Mettez en avant vos agréments ministériels dans un écosystème sérieux et dynamique.",
        },
      ],
    },
  };

  const currentRole = roleConfig[role];

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* ── LEFT BRAND BANNER (DESKTOP) ── */}
      <div
        className={`hidden lg:flex lg:w-5/12 bg-gradient-to-br ${currentRole.gradient} text-white p-12 flex-col justify-between relative overflow-hidden transition-all duration-500`}
      >
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#ed952b]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 relative z-10 w-fit">
          <img src="/logo.png" alt="Algeria Job Summit" className="h-10 w-auto object-contain" />
        </Link>

        {/* Benefits List */}
        <div className="relative z-10 my-auto">
          <span
            className={`inline-block px-3.5 py-1 rounded-full bg-white/10 ${currentRole.accentColor} text-xs font-bold tracking-wide uppercase mb-6 backdrop-blur-sm border border-white/15`}
          >
            {currentRole.tag}
          </span>
          <h2 className="font-outfit text-3xl font-extrabold leading-tight mb-6">
            {currentRole.title}
          </h2>

          <ul className="space-y-4">
            {currentRole.benefits.map((item, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 border border-white/10">
                  <span className={`material-symbols-outlined ${currentRole.accentColor} text-lg`}>
                    {item.icon}
                  </span>
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-white text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Copyright */}
        <div className="relative z-10 text-xs text-slate-400 border-t border-white/10 pt-6">
          © {new Date().getFullYear()} Algeria Job Summit. Tous droits réservés.
        </div>
      </div>

      {/* ── RIGHT REGISTER FORM ── */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-lg">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-6 transition-colors"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            <span>Retour à l&apos;accueil</span>
          </Link>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl p-8 sm:p-10">
            <div className="mb-6">
              <h1 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                Créer un Compte
              </h1>
              <p className="text-sm text-slate-500">
                Rejoignez la plateforme leader du recrutement et de la formation en Algérie
              </p>
            </div>

            {/* Role Switcher (3 Roles) */}
            <div className="grid grid-cols-3 bg-slate-100 p-1.5 rounded-2xl mb-7 gap-1">
              <button
                type="button"
                onClick={() => {
                  setRole("candidate");
                  setError("");
                }}
                className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  role === "candidate"
                    ? "bg-white text-slate-900 shadow-md"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <span className="material-symbols-outlined text-base sm:text-lg text-[#ed952b]">
                  person
                </span>
                <span>Candidat</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("recruiter");
                  setError("");
                }}
                className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  role === "recruiter"
                    ? "bg-white text-slate-900 shadow-md"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <span className="material-symbols-outlined text-base sm:text-lg text-blue-600">
                  business
                </span>
                <span>Recruteur</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("training_center");
                  setError("");
                }}
                className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  role === "training_center"
                    ? "bg-white text-slate-900 shadow-md"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <span className="material-symbols-outlined text-base sm:text-lg text-[#14648e]">
                  school
                </span>
                <span className="truncate">Écoles</span>
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-4 rounded-xl mb-6 flex items-start gap-3 shadow-sm">
                <span className="material-symbols-outlined text-red-600 shrink-0">error</span>
                <span className="flex-1 font-medium">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {role === "candidate" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Prénom
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                        person_outline
                      </span>
                      <input
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Yacine"
                        className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-[#ed952b] focus:ring-2 focus:ring-[#ed952b]/20 bg-slate-50 focus:bg-white transition-all outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Nom
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                        badge
                      </span>
                      <input
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Brahimi"
                        className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-[#ed952b] focus:ring-2 focus:ring-[#ed952b]/20 bg-slate-50 focus:bg-white transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>
              ) : role === "recruiter" ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Nom de l&apos;entreprise
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      corporate_fare
                    </span>
                    <input
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Ex: Sonatrach, Cevital, Ooredoo, Start-up..."
                      className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 bg-slate-50 focus:bg-white transition-all outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Nom de l&apos;École ou Centre de Formation *
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                        school
                      </span>
                      <input
                        required
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="Ex: ESTI Alger, Institut de Management..."
                        className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 bg-slate-50 focus:bg-white transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Type d&apos;Établissement
                      </label>
                      <select
                        value={schoolType}
                        onChange={(e) => setSchoolType(e.target.value)}
                        className="w-full px-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-emerald-600 bg-slate-50 focus:bg-white transition-all outline-none cursor-pointer"
                      >
                        <option value="École Supérieure d'Ingénieurs">École Supérieure</option>
                        <option value="Centre de Formation Professionnelle">Centre de Formation Professionnelle</option>
                        <option value="Institut Supérieur de Management">Institut de Management</option>
                        <option value="Bootcamp Tech & Digital">Bootcamp Tech & Digital</option>
                        <option value="Centre de Langues & Certifications">Centre de Langues</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Agrément / Accréditation
                      </label>
                      <input
                        value={schoolAccreditation}
                        onChange={(e) => setSchoolAccreditation(e.target.value)}
                        placeholder="Agrément Ministère, ISO..."
                        className="w-full px-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-emerald-600 bg-slate-50 focus:bg-white transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Téléphone Professionnel (contact apprenants)
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                        phone
                      </span>
                      <input
                        value={schoolPhone}
                        onChange={(e) => setSchoolPhone(e.target.value)}
                        placeholder="0550 00 00 00 / 021 00 00 00"
                        className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-emerald-600 bg-slate-50 focus:bg-white transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Adresse Email
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value.replace(/\s+/g, ""))}
                    placeholder="vous@exemple.com"
                    className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-[#2196c8] focus:ring-2 focus:ring-[#2196c8]/20 bg-slate-50 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Mot de passe (min. 6 caractères)
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    lock
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-[#2196c8] focus:ring-2 focus:ring-[#2196c8]/20 bg-slate-50 focus:bg-white transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Location Select (Wilayas d'Algérie) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Wilaya / Ville
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10">
                    location_on
                  </span>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                    className="w-full pl-11 pr-10 py-3.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:border-[#2196c8] focus:ring-2 focus:ring-[#2196c8]/20 bg-slate-50 focus:bg-white transition-all outline-none appearance-none cursor-pointer"
                  >
                    <option value="">Sélectionnez votre Wilaya...</option>
                    {ALGERIA_WILAYAS.map((w) => (
                      <option key={w.code} value={w.name}>
                        {w.code} - {w.name}
                      </option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xl">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-gradient-to-r ${currentRole.buttonGradient} hover:brightness-105 text-white font-extrabold py-3.5 px-6 rounded-xl text-sm transition-all duration-200 shadow-md disabled:opacity-50 flex items-center justify-center gap-2 mt-4 cursor-pointer`}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Création de votre compte...</span>
                  </>
                ) : (
                  <>
                    <span>
                      Créer mon compte{" "}
                      {role === "candidate"
                        ? "Candidat"
                        : role === "recruiter"
                        ? "Recruteur"
                        : "Établissement"}
                    </span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <div className="border-t border-slate-100 my-7" />

            <p className="text-sm text-slate-600 text-center">
              Vous avez déjà un compte ?{" "}
              <Link
                href={`/auth/login?role=${role}`}
                className="text-[#2196c8] font-bold hover:underline"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
