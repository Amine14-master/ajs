import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

function generateLocalJobDescription(title: string, prompt: string, location: string, contractType: string) {
  const jobTitle = title || "Professionnel Qualifié";
  const place = location || "Alger";
  const contract = contractType || "CDI";

  const description = `À propos du poste :
Dans le cadre de son développement en Algérie, notre entreprise recherche un(e) ${jobTitle} (${contract}) basé(e) à ${place}.

Missions principales :
- Participer activement à la mise en œuvre des projets et activités du département.
- Assurer la coordination opérationnelle et le respect des standards de qualité et de sécurité.
- Collaborer étroitement avec les équipes pluridisciplinaires et les partenaires externes.
- Proposer des solutions innovantes d'optimisation et assurer un reporting régulier.
${prompt ? `\nPrécisions sur le profil recherché :\n${prompt}` : ""}

Profil recherché :
- Formation supérieure pertinente avec une première expérience réussie.
- Rigueur, sens de l'initiative, esprit d'équipe et excellente communication.
- Maîtrise des outils informatiques et des méthodes modernes du secteur.`;

  // Extract or deduce 5-7 relevant skills
  const presetSkills = [
    "Gestion de Projet",
    "Communication Professionnelle",
    "Résolution de Problèmes",
    "Travail en Équipe",
    "Organisation & Rigueur",
    "Reporting & Analyse",
  ];

  return {
    description,
    skills: presetSkills,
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

  const { prompt, title, location, contractType } = body;

  if (!prompt && !title) {
    return NextResponse.json(
      { success: false, error: "Veuillez fournir au moins un titre ou des instructions." },
      { status: 400 }
    );
  }

  if (process.env.GEMINI_API_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        generationConfig: { responseMimeType: "application/json" },
      });

      const systemPrompt = `Tu es un expert RH spécialisé dans le recrutement en Algérie. 
Ton rôle est de générer une description d'offre d'emploi claire, professionnelle et synthétique.
Tu dois renvoyer ta réponse au format JSON strictement valide, sans aucun texte avant ou après.
IMPORTANT : Ne génère AUCUN formatage Markdown excessif. Utilise du texte clair avec tirets pour les listes.

Le JSON doit contenir exactement ces deux champs :
1. "description" : (string) Le texte de l'offre (intro, missions, profil).
2. "skills" : (tableau de strings) 5 à 8 compétences clés.

Informations de l'offre :
- Titre : "${title || ''}"
- Contrat : "${contractType || 'CDI'}"
- Lieu : "${location || 'Algérie'}"
- Instructions : "${prompt || ''}"`;

      const result = await model.generateContent(systemPrompt);
      const response = await result.response;
      let jsonText = response.text().trim();

      if (jsonText.startsWith("```json")) {
        jsonText = jsonText.replace(/^```json/, "").replace(/```$/, "").trim();
      } else if (jsonText.startsWith("```")) {
        jsonText = jsonText.replace(/^```/, "").replace(/```$/, "").trim();
      }

      const data = JSON.parse(jsonText);
      return NextResponse.json({
        success: true,
        description: data.description,
        skills: data.skills || [],
      });
    } catch (geminiError: any) {
      console.warn("⚠️ [Gemini generate-job] Fallback to local template generator:", geminiError?.message || geminiError);
    }
  }

  // Graceful fallback
  const fallback = generateLocalJobDescription(title, prompt, location, contractType);
  return NextResponse.json({
    success: true,
    description: fallback.description,
    skills: fallback.skills,
  });
}
