import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { rtdb } from "@/lib/firebase";
import { ref, get, push, set } from "firebase/database";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    // Optionnel : Vercel Cron envoie un Bearer token secret
    // if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    //   return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    // }

    // 1. Fetch all active jobs
    const jobsSnap = await get(ref(rtdb, "jobs"));
    if (!jobsSnap.exists()) {
      return NextResponse.json({ success: true, message: "No jobs found" });
    }
    const allJobs: any[] = [];
    jobsSnap.forEach((child) => {
      allJobs.push({ id: child.key, ...child.val() });
    });

    // 2. Fetch all candidates (users with role 'candidate')
    const usersSnap = await get(ref(rtdb, "users"));
    if (!usersSnap.exists()) {
      return NextResponse.json({ success: true, message: "No users found" });
    }
    const candidates: any[] = [];
    usersSnap.forEach((child) => {
      const user = child.val();
      if (user.role === "candidate" || !user.role) { // Assume candidate if no role for fallback
        candidates.push({
          id: child.key,
          title: user.title || "",
          bio: user.bio || "",
          skills: user.skills || [],
          firstName: user.firstName || "Candidat",
          lastName: user.lastName || ""
        });
      }
    });

    if (candidates.length === 0) {
      return NextResponse.json({ success: true, message: "No candidates found" });
    }

    // 3. Process matches using Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
    const model = genAI.getGenerativeModel({ 
        model: "gemini-3.5-flash-lite",
        generationConfig: { responseMimeType: "application/json" }
    });

    let notificationsSent = 0;

    // To avoid hitting rate limits or taking too long, we only process the 5 most recent jobs in this cron run
    // In a real production app, we would query jobs created in the last 24h
    const recentJobs = allJobs
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
        .slice(0, 5);

    for (const job of recentJobs) {
      // Chunk candidates by 30 to avoid prompt limit
      const BATCH_SIZE = 30;
      for (let i = 0; i < candidates.length; i += BATCH_SIZE) {
        const batch = candidates.slice(i, i + BATCH_SIZE);
        
        const systemPrompt = `Tu es un assistant RH (Career Twin).
        Offre d'emploi : ${job.title} chez ${job.companyName} (${job.location})
        Description : ${job.description}
        
        Voici un lot de candidats. Tu dois comparer chaque candidat à cette offre et attribuer un score de 0 à 100%.
        Renvoie STRICTEMENT un objet JSON contenant un tableau "scores" avec "candidateId", "score" et "reason" (courte).
        
        Candidats à analyser:
        ${batch.map((c: any) => `ID: ${c.id}\nTitre: ${c.title}\nBio: ${c.bio}\nCompétences: ${c.skills.join(", ")}`).join("\n\n")}`;

        try {
          const result = await model.generateContent(systemPrompt);
          const response = await result.response;
          const text = response.text();
          const data = JSON.parse(text);

          if (data.scores) {
            for (const s of data.scores) {
              if (s.score >= 80) { // TOP CANDIDATE THRESHOLD
                const candidateInfo = candidates.find(c => c.id === s.candidateId);
                
                // --- 1. Notification for Candidate ---
                const candNotifRef = push(ref(rtdb, "notifications"));
                await set(candNotifRef, {
                    userId: s.candidateId,
                    role: "candidate",
                    type: "ai_match",
                    title: "Offre Parfaite (Top Match !)",
                    message: `Notre IA Rakiza a détecté que votre profil correspond à ${s.score}% pour le poste "${job.title}" chez ${job.companyName}. ${s.reason}`,
                    jobId: job.id,
                    score: s.score,
                    read: false,
                    createdAt: Date.now()
                });

                // --- 2. Notification for Recruiter ---
                if (job.recruiterId) {
                    const recNotifRef = push(ref(rtdb, "notifications"));
                    await set(recNotifRef, {
                        userId: job.recruiterId,
                        role: "recruiter",
                        type: "ai_match",
                        title: "Nouveau Talent Recommandé !",
                        message: `L'IA a identifié un candidat (${candidateInfo?.firstName || 'Anonyme'} ${candidateInfo?.lastName || ''}) correspondant à ${s.score}% pour votre offre "${job.title}".`,
                        jobId: job.id,
                        candidateId: s.candidateId,
                        score: s.score,
                        read: false,
                        createdAt: Date.now()
                    });
                }
                
                notificationsSent++;
              }
            }
          }
        } catch (err) {
           console.error("Batch processing error for job", job.id, err);
        }
      }
    }

    return NextResponse.json({ 
        success: true, 
        message: `Cron job completed successfully. ${notificationsSent} notifications created.` 
    });
  } catch (error: any) {
    console.error("Cron Job Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
