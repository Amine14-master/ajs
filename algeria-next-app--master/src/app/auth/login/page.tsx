"use client";

import { Suspense, useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getUserRole } from "@/lib/db";
import { getFirebaseErrorMessage } from "@/lib/authErrors";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
          <div className="animate-spin w-8 h-8 border-4 border-[#2196c8] border-t-transparent rounded-full" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const { signIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "";
  const initialRoleParam = searchParams.get("role") || "";

  const [activeTab, setActiveTab] = useState<"candidate" | "recruiter" | "training_center">(
    initialRoleParam === "recruiter"
      ? "recruiter"
      : initialRoleParam === "training_center" || initialRoleParam === "school"
      ? "training_center"
      : "candidate"
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialRoleParam === "recruiter") {
      setActiveTab("recruiter");
    } else if (initialRoleParam === "training_center" || initialRoleParam === "school") {
      setActiveTab("training_center");
    }
  }, [initialRoleParam]);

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

    if (!password) {
      setError("Veuillez saisir votre mot de passe.");
      setLoading(false);
      return;
    }

    try {
      if (cleanEmail === "joe@gmail.com") {
        if (password !== "djalildjt") {
          setError("Mot de passe administrateur incorrect.");
          setLoading(false);
          return;
        }
      }

      await signIn(cleanEmail, password);
      const { auth } = await import("@/lib/firebase");
      const uid = auth.currentUser?.uid;
      if (uid) {
        if (cleanEmail === "joe@gmail.com") {
          router.push("/dashboard/admin");
          return;
        }

        const userActualRole = await getUserRole(uid);

        // Strict role validation against selected login tab
        if (activeTab === "candidate" && userActualRole && userActualRole !== "candidate") {
          const { signOut: fbSignOut } = await import("firebase/auth");
          await fbSignOut(auth);
          const roleLabel =
            userActualRole === "recruiter"
              ? "Recruteur / Entreprise"
              : userActualRole === "training_center" || userActualRole === "school"
              ? "Établissement de Formation"
              : "Administrateur";
          setError(
            `❌ Ce compte est enregistré en tant que ${roleLabel}. Vous ne pouvez pas vous connecter dans l'Espace Candidat avec cet email. Veuillez sélectionner l'onglet "${roleLabel}".`
          );
          setLoading(false);
          return;
        }

        if (activeTab === "recruiter" && userActualRole && userActualRole !== "recruiter") {
          const { signOut: fbSignOut } = await import("firebase/auth");
          await fbSignOut(auth);
          const roleLabel =
            userActualRole === "candidate"
              ? "Candidat"
              : userActualRole === "training_center" || userActualRole === "school"
              ? "Établissement de Formation"
              : "Administrateur";
          setError(
            `❌ Ce compte est enregistré en tant que ${roleLabel}. Vous ne pouvez pas vous connecter dans l'Espace Recruteur avec cet email. Veuillez sélectionner l'onglet "${roleLabel}".`
          );
          setLoading(false);
          return;
        }

        if (
          activeTab === "training_center" &&
          userActualRole &&
          userActualRole !== "training_center" &&
          userActualRole !== "school"
        ) {
          const { signOut: fbSignOut } = await import("firebase/auth");
          await fbSignOut(auth);
          const roleLabel =
            userActualRole === "candidate"
              ? "Candidat"
              : userActualRole === "recruiter"
              ? "Recruteur / Entreprise"
              : "Administrateur";
          setError(
            `❌ Ce compte est enregistré en tant que ${roleLabel}. Vous ne pouvez pas vous connecter dans l'Espace Établissement avec cet email. Veuillez sélectionner l'onglet "${roleLabel}".`
          );
          setLoading(false);
          return;
        }

        if (redirectUrl) {
          router.push(redirectUrl);
          return;
        }

        if (userActualRole === "recruiter") {
          router.push("/dashboard/recruiter");
        } else if (userActualRole === "training_center" || userActualRole === "school") {
          router.push("/dashboard/school");
        } else {
          router.push("/dashboard/candidate");
        }
      }
    } catch (err: unknown) {
      setError(getFirebaseErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const tabConfig = {
    candidate: {
      title: "Espace Candidat",
      subtitle: "Accédez à vos candidatures, alertes emplois et profil IA",
      icon: "person",
      activeColor: "bg-white text-slate-900 shadow-md",
      iconColor: "text-[#ed952b]",
      themeGradient: "from-[#14648e] via-[#2196c8] to-[#1a7bab]",
      buttonGradient: "from-[#E8961E] via-[#f58220] to-[#ea580c]",
      badgeText: "Candidats & Jeunes Diplômés",
      benefits: [
        {
          icon: "bolt",
          title: "Postulation Simplifiée",
          desc: "Postulez en 1 clic à des centaines d'offres en Algérie et suivez chaque étape.",
        },
        {
          icon: "psychology",
          title: "Matching IA Personnalisé",
          desc: "Recevez les offres les plus pertinentes selon vos diplômes et votre wilaya.",
        },
        {
          icon: "badge",
          title: "Pass Salons & Rencontres",
          desc: "Votre profil vous ouvre les portes des job-datings en présentiel au salon d'Alger.",
        },
      ],
    },
    recruiter: {
      title: "Espace Recruteur",
      subtitle: "Gérez vos annonces, préqualifiez les CV et recrutez vos équipes",
      icon: "business",
      activeColor: "bg-white text-slate-900 shadow-md",
      iconColor: "text-blue-600",
      themeGradient: "from-[#0a1b3a] via-[#102d5e] to-[#1d4ed8]",
      buttonGradient: "from-blue-600 to-indigo-600",
      badgeText: "Entreprises & DRH",
      benefits: [
        {
          icon: "groups",
          title: "CVthèque 50 000+ Profils",
          desc: "Sourcing rapide d'ingénieurs, commerciaux et managers qualifiés.",
        },
        {
          icon: "post_add",
          title: "Diffusion Multicanale",
          desc: "Publiez vos offres instantanément et touchez les candidats de tout le territoire.",
        },
        {
          icon: "storefront",
          title: "Stand & Visibilité au Sommet",
          desc: "Bénéficiez d'une marque employeur forte auprès des jeunes talents.",
        },
      ],
    },
    training_center: {
      title: "Espace Écoles & Centres",
      subtitle: "Administrez vos formations, certifications et partenariats",
      icon: "school",
      activeColor: "bg-white text-slate-900 shadow-md",
      iconColor: "text-[#14648e]",
      themeGradient: "from-[#0c3954] via-[#14648e] to-[#2196c8]",
      buttonGradient: "from-[#14648e] to-[#2196c8]",
      badgeText: "Universités & Instituts",
      benefits: [
        {
          icon: "school",
          title: "Promotion des Cursus",
          desc: "Exposez vos programmes diplômants auprès d'étudiants en recherche d'orientation.",
        },
        {
          icon: "handshake",
          title: "Partenariats B2B Entreprises",
          desc: "Connectez vos promotions aux recruteurs pour leurs stages et premiers emplois.",
        },
        {
          icon: "verified",
          title: "Accréditation Reconnue",
          desc: "Renforcez la notoriété de vos formations dans un cadre institutionnel sérieux.",
        },
      ],
    },
  };

  const currentConfig = tabConfig[activeTab];

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* ── LEFT BRAND BANNER (DESKTOP) ── */}
      <div
        className={`hidden lg:flex lg:w-5/12 bg-gradient-to-br ${currentConfig.themeGradient} text-white p-12 flex-col justify-between relative overflow-hidden transition-all duration-500`}
      >
        {/* Glow Effects */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#ed952b]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Logo */}
        <Link href="/" className="flex items-center gap-3 relative z-10 w-fit">
          <img src="/logo.png" alt="Algeria Job Summit" className="h-10 w-auto object-contain" />
        </Link>

        {/* Middle Value Proposition */}
        <div className="relative z-10 my-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-amber-300 font-semibold mb-6 backdrop-blur-sm">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span>{currentConfig.badgeText}</span>
          </div>

          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
            Bienvenue sur le Réseau Pro de l&apos;Emploi en Algérie
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed mb-8">
            Connectez-vous pour accéder à votre espace dédié et tirer le meilleur parti de l&apos;écosystème Algeria Job Summit.
          </p>

          <ul className="space-y-4">
            {currentConfig.benefits.map((b, idx) => (
              <li key={idx} className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 border border-white/10">
                  <span className="material-symbols-outlined text-amber-300 text-lg">
                    {b.icon}
                  </span>
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-white text-sm">{b.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{b.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Footer Quote */}
        <div className="relative z-10 text-xs text-slate-400 border-t border-white/10 pt-6">
          © {new Date().getFullYear()} Algeria Job Summit. Tous droits réservés.
        </div>
      </div>

      {/* ── RIGHT LOGIN FORM ── */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-lg">
          {/* Mobile Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-6 transition-colors"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            <span>Retour à l&apos;accueil</span>
          </Link>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl p-8 sm:p-10">
            <div className="mb-6">
              <h1 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
                {currentConfig.title}
              </h1>
              <p className="text-sm text-slate-500">{currentConfig.subtitle}</p>
            </div>

            {/* Role Switcher (3 Subtabs matching Register) */}
            <div className="grid grid-cols-3 bg-slate-100 p-1.5 rounded-2xl mb-7 gap-1">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("candidate");
                  setError("");
                }}
                className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  activeTab === "candidate"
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
                  setActiveTab("recruiter");
                  setError("");
                }}
                className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  activeTab === "recruiter"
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
                  setActiveTab("training_center");
                  setError("");
                }}
                className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  activeTab === "training_center"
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
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Mot de passe
                  </label>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    lock
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-gradient-to-r ${currentConfig.buttonGradient} hover:brightness-105 text-white font-extrabold py-3.5 px-6 rounded-xl text-sm transition-all duration-200 shadow-md disabled:opacity-50 flex items-center justify-center gap-2 mt-5 cursor-pointer`}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Connexion en cours...</span>
                  </>
                ) : (
                  <>
                    <span>
                      Se connecter en tant que{" "}
                      {activeTab === "candidate"
                        ? "Candidat"
                        : activeTab === "recruiter"
                        ? "Recruteur"
                        : "Établissement"}
                    </span>
                    <span className="material-symbols-outlined text-lg">login</span>
                  </>
                )}
              </button>
            </form>

            <div className="border-t border-slate-100 my-7" />

            <p className="text-sm text-slate-600 text-center">
              Pas encore de compte {activeTab === "candidate" ? "candidat" : activeTab === "recruiter" ? "recruteur" : "école"} ?{" "}
              <Link
                href={`/auth/register?role=${activeTab}`}
                className="text-[#2196c8] font-bold hover:underline"
              >
                Créer un compte
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
