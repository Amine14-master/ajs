export function getFirebaseErrorMessage(error: unknown): string {
  if (!error) return "Une erreur inconnue est survenue.";

  const errObj = typeof error === "object" && error !== null ? (error as Record<string, unknown>) : null;
  const code = typeof errObj?.code === "string" ? errObj.code : "";
  const rawMessage =
    typeof error === "string"
      ? error
      : error instanceof Error
      ? error.message
      : typeof errObj?.message === "string"
      ? errObj.message
      : String(error);

  const combined = `${code} ${rawMessage}`.toLowerCase();

  if (combined.includes("auth/email-already-in-use")) {
    return "Cette adresse email est déjà associée à un compte existant. Veuillez vous connecter.";
  }
  if (combined.includes("auth/operation-not-allowed")) {
    return "L'authentification Email/Mot de passe n'est pas encore activée dans la console Firebase (Authentication > Sign-in method > Email/Password). Veuillez l'activer.";
  }
  if (combined.includes("auth/weak-password")) {
    return "Le mot de passe doit comporter au moins 6 caractères.";
  }
  if (combined.includes("auth/invalid-email")) {
    return "L'adresse email saisie est invalide ou mal formatée (ex: contact@domaine.com).";
  }
  if (
    combined.includes("auth/user-not-found") ||
    combined.includes("auth/wrong-password") ||
    combined.includes("auth/invalid-credential")
  ) {
    return "Adresse email ou mot de passe incorrect.";
  }
  if (combined.includes("auth/too-many-requests")) {
    return "Trop de tentatives. Veuillez réessayer dans quelques instants.";
  }
  if (combined.includes("auth/network-request-failed")) {
    return "Erreur de connexion réseau. Vérifiez votre connexion internet.";
  }

  return rawMessage
    .replace(/^Firebase:\s*/i, "")
    .replace(/\s*\(auth\/[a-z0-9-]+\)\.?$/i, "");
}
