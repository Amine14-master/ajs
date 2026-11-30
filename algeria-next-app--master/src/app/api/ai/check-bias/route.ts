import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

function analyzeLocalInclusion(text: string): string {
  const lower = text.toLowerCase();
  const issues: string[] = [];

  if (lower.includes("homme de terrain") || lower.includes("homme fort")) {
    issues.push("• Le terme 'homme de terrain' peut être perçu comme restrictif quant au genre. Privilégiez : 'Professionnel de terrain' ou 'Profil mobile sur le terrain'.");
  }
  if (lower.includes("jeune et dynamique") || lower.includes("moins de 30 ans") || lower.includes("jeune diplômé uniquement")) {
    issues.push("• La mention 'jeune et dynamique' ou les restrictions d'âge directes peuvent exclure les profils expérimentés. Privilégiez : 'Candidat motivé et proactif'.");
  }
  if (lower.includes("bonne présentation physique") || lower.includes("photo obligatoire")) {
    issues.push("• La formulation sur la présentation ou la photo peut susciter des interrogations sur les critères d'évaluation. Privilégiez l'évaluation sur les compétences professionnelles.");
  }

  if (issues.length > 0) {
    return `Suggestions d'amélioration pour rendre votre offre encore plus inclusive :\n\n${issues.join("\n\n")}\n\nEn appliquant ces ajustements, vous attirerez un vivier de talents plus large et qualifié !`;
  }

  return `✅ Excellent ! Votre offre est claire, professionnelle et respecte les bonnes pratiques de diversité et d'égalité des chances. Aucun biais majeur détecté.`;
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

  const { description } = body;

  if (!description) {
    return NextResponse.json(
      { success: false, error: "Veuillez fournir la description de l'offre." },
      { status: 400 }
    );
  }

  if (process.env.GEMINI_API_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-3.8-flash" });

      const systemPrompt = `Tu es un expert en inclusion, diversité et ressources humaines, spécialisé dans l'analyse de descriptions de postes en Algérie.
Ton rôle est d'analyser l'offre d'emploi suivante et de détecter tout langage potentiellement discriminant ou non-inclusif (âge, genre, etc.).

Si l'offre est déjà bien formulée, réponds avec un encouragement court.
Si tu détectes des problèmes :
1. Indique les termes posant problème.
2. Explique brièvement pourquoi.
3. Propose une reformulation neutre et constructive.

Description :
"""
${description}
"""`;

      const result = await model.generateContent(systemPrompt);
      const response = await result.response;
      const text = response.text().trim();

      if (text) {
        return NextResponse.json({ success: true, feedback: text });
      }
    } catch (geminiError: any) {
      console.warn("⚠️ [Gemini check-bias] Fallback to local inclusion engine:", geminiError?.message || geminiError);
    }
  }

  // Graceful local inclusion analyzer
  const feedback = analyzeLocalInclusion(description);
  return NextResponse.json({ success: true, feedback });
}
