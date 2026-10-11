import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

function generateLocalCoachReply(lastUserMessage: string, profile: any): string {
  const query = (lastUserMessage || "").toLowerCase();
  const name = profile?.firstName ? profile.firstName : "cher candidat";
  const title = profile?.title || "votre domaine";

  if (query.includes("cv") || query.includes("curriculum")) {
    return `Bonjour ${name} ! Pour booster votre CV dans le secteur de ${title} en Algérie :

1. **Mettez en avant vos réalisations quantifiées** : Ne listez pas seulement vos tâches, mentionnez l'impact (ex: budgets gérés, délais réduits, projets livrés).
2. **Adaptez vos mots-clés aux offres locales** : Reprenez les intitulés précis des offres d'emploi ciblées (logiciels, certifications).
3. **Clarté et sobriété** : 1 à 2 pages claires, avec un titre percutant et vos compétences techniques en tête.

N'hésitez pas à télécharger votre CV sur la plateforme pour que les recruteurs du sommet puissent le consulter directement !`;
  }

  if (query.includes("entretien") || query.includes("interview") || query.includes("questions")) {
    return `Excellente question, ${name} ! Voici les 3 clés pour réussir votre entretien d'embauche :

1. **Renseignez-vous sur l'entreprise** : Visitez leur site et comprenez leurs projets en Algérie. Les recruteurs adorent les candidats bien informés.
2. **Structurez vos réponses avec la méthode STAR** : Situation, Tâche, Action, Résultat. C'est la méthode la plus convaincante.
3. **Préparez vos questions de fin d'entretien** : Demandez par exemple les priorités des 3 premiers mois ou les perspectives de l'équipe.

Gardez confiance, votre profil en ${title} a de réels atouts à faire valoir !`;
  }

  if (query.includes("salaire") || query.includes("rémunération") || query.includes("negocier")) {
    return `Concernant la négociation salariale en Algérie pour un profil ${title} :

- Renseignez-vous sur les fourchettes du marché selon votre niveau d'expérience et la wilaya.
- Prenez en compte le package global (transport, panier, primes sur objectifs, couverture santé).
- Proposez une fourchette réaliste et justifiez-la par la valeur concrète que vous apportez à l'entreprise.`;
  }

  return `Bonjour ${name} ! En tant que coach de l'Algeria Job Summit, je suis là pour vous accompagner.

Pour maximiser vos opportunités sur le poste de ${title} :
- Assurez-vous que vos compétences (${profile?.skills?.slice(0, 4)?.join(", ") || "clés"}) sont bien à jour sur votre profil.
- Postulez aux offres dont le score de compatibilité IA est élevé.
- Soignez votre message d'introduction lorsque vous postulez.

Que souhaitez-vous préparer aujourd'hui : votre CV, un entretien ou votre stratégie de candidature ?`;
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

  const { messages, profile } = body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { success: false, error: "Messages manquants ou invalides." },
      { status: 400 }
    );
  }

  const lastUserMsg = [...messages].reverse().find((m: any) => m.role === "user")?.content || "";

  if (process.env.GEMINI_API_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const systemPrompt = `Tu es "Coach Rakiza", un assistant IA bienveillant et expert en recrutement basé en Algérie.
Ton rôle est d'aider les candidats du sommet de l'emploi à réussir.
Tu donnes des conseils pratiques, courts et encourageants (préparation d'entretien, amélioration du CV, compétences).

Candidat :
- Nom : ${profile?.firstName || "Candidat"} ${profile?.lastName || ""}
- Titre : ${profile?.title || "Non renseigné"}
- Localisation : ${profile?.location || "Algérie"}
- Compétences : ${profile?.skills?.join(", ") || "Non renseigné"}

Consignes :
1. Réponses concises (2 à 4 paragraphes courts).
2. Ton professionnel, chaleureux et constructif en français.`;

      const recentMessages = messages.slice(-8);
      let conversationText = systemPrompt + "\n\n--- HISTORIQUE ---\n";
      for (const msg of recentMessages) {
        if (msg.role === "user") {
          conversationText += `\nCandidat: ${msg.content}`;
        } else {
          conversationText += `\nCoach Rakiza: ${msg.content}`;
        }
      }
      conversationText += "\n\nCoach Rakiza:";

      const result = await model.generateContent(conversationText);
      const response = await result.response;
      const text = response.text().trim();

      if (text) {
        return NextResponse.json({ success: true, message: text });
      }
    } catch (geminiError: any) {
      console.warn("⚠️ [Gemini Chat] Fallback to local coach engine:", geminiError?.message || geminiError);
    }
  }

  // Graceful local coach engine fallback
  const fallbackMessage = generateLocalCoachReply(lastUserMsg, profile);
  return NextResponse.json({ success: true, message: fallbackMessage });
}
