import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export interface AtsCvData {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  portfolio: string;
  professionalTitle: string;
  professionalSummary: string;
  experiences: Array<{
    title: string;
    company: string;
    location: string;
    period: string;
    bullets: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
    details?: string;
  }>;
  certifications: string[];
  languages: Array<{
    language: string;
    level: string;
  }>;
  computerSkills: string[];
  coreCompetencies: string[];
  interests: string;
  generatedAt: number;
}

// High-quality deterministic ATS fallback generator (Zero hallucination, strictly respects candidate input)
function generateDeterministicAtsCv(profile: any): AtsCvData {
  const firstName = (profile.firstName || "").trim() || "Candidat";
  const lastName = (profile.lastName || "").trim() || "";
  const fullName = `${lastName.toUpperCase()} ${firstName}`.trim();
  const title = (profile.title || "").trim();
  const phone = (profile.phone || "").trim();
  const email = (profile.email || "").trim();
  const location = (profile.location || "").trim();
  const linkedin = (profile.linkedin || "").trim();
  const portfolio = (profile.portfolio || "").trim();
  const skills: string[] = Array.isArray(profile.skills) ? profile.skills : [];
  const computerSkills: string[] = Array.isArray(profile.computerSkills) ? profile.computerSkills : [];

  const summary = (profile.bio || "").trim();

  // ONLY map REAL experiences provided by candidate
  const rawExperiences = Array.isArray(profile.experiences) ? profile.experiences : [];
  const experiences = rawExperiences
    .filter((exp: any) => exp && (exp.title || exp.company))
    .map((exp: any) => {
      let bullets: string[] = [];
      if (Array.isArray(exp.bullets) && exp.bullets.length > 0) {
        bullets = exp.bullets;
      } else if (exp.description && typeof exp.description === "string") {
        bullets = exp.description
          .split(/[\n•\-\*]+/)
          .map((b: string) => b.trim())
          .filter((b: string) => b.length > 0);
      }
      return {
        title: exp.title || "Poste",
        company: exp.company || "",
        location: exp.location || location,
        period: exp.period || "",
        bullets,
      };
    });

  // ONLY map REAL education provided by candidate
  const rawEducation = Array.isArray(profile.education) ? profile.education : [];
  const education = rawEducation
    .filter((edu: any) => edu && (edu.degree || edu.institution))
    .map((edu: any) => ({
      degree: edu.degree || "Diplôme",
      institution: edu.institution || "",
      period: edu.period || "",
      details: edu.details || "",
    }));

  // ONLY map REAL certifications provided by candidate
  const certifications = Array.isArray(profile.certifications)
    ? profile.certifications.filter((c: any) => typeof c === "string" && c.trim().length > 0)
    : [];

  // ONLY map REAL languages provided by candidate
  const rawLanguages = Array.isArray(profile.languages) ? profile.languages : [];
  const languages = rawLanguages
    .filter((l: any) => l && l.language)
    .map((l: any) => ({
      language: l.language,
      level: l.level || "Intermédiaire",
    }));

  return {
    fullName,
    phone,
    email,
    location: location ? (location.includes("Algérie") ? location : `${location}, Algérie`) : "",
    linkedin,
    portfolio,
    professionalTitle: title ? title.toUpperCase() : "",
    professionalSummary: summary,
    experiences,
    education,
    certifications,
    languages,
    computerSkills,
    coreCompetencies: skills,
    interests: (profile.interests || "").trim(),
    generatedAt: Date.now(),
  };
}

export async function POST(req: Request) {
  let body: any = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Format JSON invalide." },
      { status: 400 }
    );
  }

  const { profile } = body;
  if (!profile) {
    return NextResponse.json(
      { success: false, error: "Profil manquant." },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-3.8-flash",
        generationConfig: { responseMimeType: "application/json" },
      });

      const systemPrompt = `Tu es l'Intelligence Artificielle carrière de la plateforme AJS Talents, spécialiste des normes de recrutement ATS (Applicant Tracking System).
Ton objectif est de générer un CV au format ATS parfait, ultra-professionnel et conforme au standard officiel ATS.
Le CV doit être rédigé en français impeccable, rigoureux, sans fioritures et avec une syntaxe professionnelle.

RÈGLE ABSOLUE DE VÉRACITÉ ET D'INTÉGRITÉ (AUCUNE INVENTION AUTORISÉE) :
1. NE JAMAIS INVENTER d'informations non fournies par le candidat.
2. N'invente AUCUNE entreprise, AUCUN poste, AUCUN diplôme, AUCUNE université, AUCUNE certification non déclarée.
3. Si le tableau d'expériences du profil est vide ou non renseigné, le tableau "experiences" dans ta réponse JSON DOIT être strictement vide [].
4. Si le tableau d'éducation/formation du profil est vide ou non renseigné, le tableau "education" DOIT être strictement vide [].
5. Si les certifications ne sont pas fournies, renvoie "certifications": [].
6. Si les langues ne sont pas renseignées, renvoie "languages": []. Ne rajoute que les langues explicitement renseignées par le candidat.
7. Pour les expériences RÉELLEMENT renseignées par le candidat :
   - Conserve les intitulés exacts, les entreprises, les villes et les périodes saisies.
   - Optimise et professionnalise la formulation des missions en puces ("bullets") avec des verbes d'action forts (ex: "Mise en place de...", "Optimisation des processus...", "Gestion des relations...") sans inventer de faux chiffres ni altérer les faits.
8. Pour le résumé professionnel ("professionalSummary") :
   - Rédige un paragraphe de synthèse ATS fluide, percutant et valorisant, basé UNIQUEMENT sur le titre réel, la bio et les compétences réelles du candidat.
9. Pour les compétences clés et compétences informatiques :
   - Structure et nettoie les compétences réelles fournies par le candidat.

Voici le schéma JSON STRICT attendu :
{
  "fullName": (string) "NOM Prénom" du candidat,
  "phone": (string) Téléphone réel ou "",
  "email": (string) Email réel ou "",
  "location": (string) Wilaya, Algérie ou "",
  "linkedin": (string) Lien LinkedIn fourni ou "",
  "portfolio": (string) Lien portfolio/site fourni ou "",
  "professionalTitle": (string) Titre professionnel réel du candidat,
  "professionalSummary": (string) Résumé professionnel optimisé ATS (3 à 5 phrases valorisant ses compétences réelles),
  "experiences": [
    {
      "title": (string) Intitulé réel du poste,
      "company": (string) Nom de l'entreprise réelle,
      "location": (string) Localisation ou wilaya,
      "period": (string) Période réelle (ex: "2021 – 2023" ou "2022 – Présent"),
      "bullets": [
        (string) Puce avec verbe d'action optimisé basée sur les tâches réelles fournies
      ]
    }
  ],
  "education": [
    {
      "degree": (string) Diplôme réel fourni,
      "institution": (string) Établissement/Université réel fourni,
      "period": (string) Année/période réelle fournie,
      "details": (string) Mention ou détails fournis ou ""
    }
  ],
  "certifications": [
    (string) Certification réelle fournie par le candidat
  ],
  "languages": [
    { "language": (string) Langue déclarée, "level": (string) Niveau déclaré }
  ],
  "computerSkills": [
    (string) Logiciel/outil technique déclaré par le candidat
  ],
  "coreCompetencies": [
    (string) Compétence déclarée par le candidat
  ],
  "interests": (string) Centres d'intérêt déclarés par le candidat ou ""
}

Règles impératives :
1. Base-toi EXCLUSIVEMENT sur les données fournies dans le profil candidat.
2. Ne génère JAMAIS de données fantômes ou inventées.
3. Renvoie UNIQUEMENT le JSON valide, sans balises Markdown.`;

      const candidateInput = JSON.stringify(profile);
      const userMessage = `Voici les informations complètes du profil candidat saisies sur la plateforme :\n${candidateInput}\n\nGénère le CV ATS optimisé complet maintenant.`;

      const result = await model.generateContent([
        { text: systemPrompt },
        { text: userMessage }
      ]);
      const response = await result.response;
      let text = response.text().trim();

      if (text.startsWith("```json")) {
        text = text.replace(/^```json/, "").replace(/```$/, "").trim();
      } else if (text.startsWith("```")) {
        text = text.replace(/^```/, "").replace(/```$/, "").trim();
      }

      const parsed: AtsCvData = JSON.parse(text);
      parsed.generatedAt = Date.now();

      return NextResponse.json({
        success: true,
        cvData: parsed,
        isAiGenerated: true,
      });
    } catch (geminiError: any) {
      console.warn("⚠️ [Gemini generate-ats-cv notice]:", geminiError?.message || geminiError);
    }
  }

  // Graceful deterministic fallback
  const fallback = generateDeterministicAtsCv(profile);
  return NextResponse.json({
    success: true,
    cvData: fallback,
    isAiGenerated: false,
  });
}

