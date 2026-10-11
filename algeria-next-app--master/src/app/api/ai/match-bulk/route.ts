import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface CandidateInput {
  id: string;
  title?: string;
  bio?: string;
  skills?: string[];
  location?: string;
}

interface JobInput {
  id?: string;
  title: string;
  description?: string;
  location?: string;
  contractType?: string;
  requiredSkills?: string[];
  skills?: string[];
}

// Intelligent deterministic fallback algorithm when Gemini is offline or unconfigured
function calculateLocalMatchScores(job: JobInput, candidates: CandidateInput[]) {
  const jobTitle = (job.title || "").toLowerCase();
  const jobDesc = (job.description || "").toLowerCase();
  const rawSkills = job.requiredSkills || job.skills || [];
  const jobSkills = rawSkills.map((s) => s.toLowerCase().trim()).filter(Boolean);
  const jobLocation = (job.location || "").toLowerCase();

  return candidates.map((candidate) => {
    const candTitle = (candidate.title || "").toLowerCase();
    const candBio = (candidate.bio || "").toLowerCase();
    const candSkills = (candidate.skills || []).map((s) => s.toLowerCase().trim()).filter(Boolean);
    const candLocation = (candidate.location || "").toLowerCase();

    // 1. Skill Matching
    const matchedSkills: string[] = [];
    const missingSkills: string[] = [];

    if (jobSkills.length > 0) {
      for (const reqSkill of jobSkills) {
        const found = candSkills.some(
          (cs) => cs.includes(reqSkill) || reqSkill.includes(cs)
        ) || candBio.includes(reqSkill) || candTitle.includes(reqSkill);

        if (found) {
          matchedSkills.push(reqSkill);
        } else {
          missingSkills.push(reqSkill);
        }
      }
    } else {
      // If job has no listed skills, infer overlap from common industry keywords
      candSkills.forEach((cs) => {
        if (jobDesc.includes(cs) || jobTitle.includes(cs)) {
          matchedSkills.push(cs);
        }
      });
    }

    // 2. Title and domain alignment
    const jobTokens = jobTitle.split(/[\s,/-]+/).filter((t) => t.length > 2);
    const titleTokenMatches = jobTokens.filter(
      (token) => candTitle.includes(token) || candBio.includes(token)
    ).length;
    const titleMatchRatio = jobTokens.length > 0 ? titleTokenMatches / jobTokens.length : 0.5;

    // 3. Location alignment
    const isLocationMatch =
      !jobLocation ||
      !candLocation ||
      jobLocation === "toutes" ||
      jobLocation === "télétravail" ||
      jobLocation === "remote" ||
      jobLocation.includes(candLocation) ||
      candLocation.includes(jobLocation);

    // 4. Calculate Score (0 - 100)
    let score = 50; // base score

    if (jobSkills.length > 0) {
      const skillRatio = matchedSkills.length / jobSkills.length;
      score += Math.round(skillRatio * 35);
    } else {
      score += Math.min(matchedSkills.length * 8, 30);
    }

    score += Math.round(titleMatchRatio * 10);
    if (isLocationMatch) score += 5;

    // Clamp score
    score = Math.max(45, Math.min(97, score));

    // 5. Generate concise, professional reason in French
    let reason = "";
    const capFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
    const matchedNames = matchedSkills.slice(0, 3).map(capFirst).join(", ");
    const missingNames = missingSkills.slice(0, 2).map(capFirst).join(", ");

    if (score >= 82) {
      reason = matchedNames
        ? `Excellente compatibilité : profil très qualifié avec maîtrise des compétences clés requises (${matchedNames}) pour le poste de ${job.title}.`
        : `Profil de haut niveau, parfaitement aligné avec les exigences et responsabilités du poste de ${job.title}.`;
    } else if (score >= 65) {
      reason = matchedNames
        ? `Bonne adéquation : correspondances solides sur ${matchedNames}. ${missingNames ? `Quelques compétences complémentaires (${missingNames}) valorisables.` : "Profil prometteur."}`
        : `Profil intéressant et pertinent, avec de bonnes bases pour évoluer rapidement sur ce poste.`;
    } else {
      reason = missingNames
        ? `Adéquation partielle : des compétences cibles telles que ${missingNames} restent à renforcer pour répondre à toutes les attentes de l'offre.`
        : `Profil en reconversion ou compétences générales pouvant nécessiter un accompagnement sur les spécificités du poste.`;
    }

    return {
      candidateId: candidate.id,
      score,
      reason,
    };
  });
}

export async function POST(req: Request) {
  let parsedBody: any = {};

  try {
    parsedBody = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Format JSON de la requête invalide." },
      { status: 400 }
    );
  }

  const { job, candidates } = parsedBody;

  if (!job || !candidates || !Array.isArray(candidates) || candidates.length === 0) {
    return NextResponse.json(
      { success: false, error: "Offre ou candidats manquants." },
      { status: 400 }
    );
  }

  // If Gemini API Key is available, try Gemini 1.5 Flash
  if (process.env.GEMINI_API_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        generationConfig: { responseMimeType: "application/json" },
      });

      const requiredSkillsList = job.requiredSkills || job.skills || [];

      const systemPrompt = `Tu es un expert en recrutement IA pour la plateforme Algeria Job Summit.
Ton rôle est d'évaluer la compatibilité entre une offre d'emploi et une liste de candidats.
Tu dois prendre en compte les compétences, l'expérience (bio) et le titre du profil.

Pour CHAQUE candidat, tu dois retourner un objet JSON dans un tableau global.
L'objet doit contenir :
1. "candidateId": (string) l'ID du candidat (fourni dans la liste)
2. "score": (number) Un score de 0 à 100 estimant la compatibilité.
3. "reason": (string) Une explication concise de 1 à 2 phrases justifiant le score en français professionnel.

Voici l'offre d'emploi :
Titre: ${job.title}
Lieu: ${job.location || "Non précisé"}
Compétences requises: ${requiredSkillsList.join(", ") || "Non précisé"}
Description: ${job.description || "Non précisée"}

Voici la liste des candidats à évaluer :
${candidates
  .map(
    (c: any, index: number) => `
[Candidat ${index + 1}]
ID: ${c.id}
Titre: ${c.title || "Non précisé"}
Bio: ${c.bio || "Non précisé"}
Compétences: ${c.skills?.join(", ") || "Non précisé"}
`
  )
  .join("\n")}

Retourne UNIQUEMENT un tableau JSON valide (exemple: [{"candidateId":"123", "score":85, "reason":"..."}]).`;

      const result = await model.generateContent(systemPrompt);
      const response = await result.response;
      let text = response.text().trim();

      if (text.startsWith("```json")) {
        text = text.replace(/^```json/, "").replace(/```$/, "").trim();
      } else if (text.startsWith("```")) {
        text = text.replace(/^```/, "").replace(/```$/, "").trim();
      }

      const data = JSON.parse(text);
      if (Array.isArray(data) && data.length > 0) {
        return NextResponse.json({ success: true, scores: data });
      }
    } catch (geminiError: any) {
      console.warn("⚠️ [Gemini match-bulk] Fallback to deterministic matching engine:", geminiError?.message || geminiError);
    }
  }

  // Graceful deterministic fallback: accurate matching without failing or returning 500
  const localScores = calculateLocalMatchScores(job, candidates);
  return NextResponse.json({
    success: true,
    scores: localScores,
    engine: "local-matching-v2",
  });
}
