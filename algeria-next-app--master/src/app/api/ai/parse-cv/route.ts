import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import { ALL_PRESET_SKILLS } from "@/lib/skillsData";

// Extract clean text from PDF Buffer using pdf-parse
async function extractTextFromPdf(pdfBuffer: Buffer): Promise<string> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { PDFParse } = require("pdf-parse");
    const parser = new PDFParse({ data: pdfBuffer });
    await parser.load();
    const res = await parser.getText();
    return (res && res.text) ? res.text : "";
  } catch (err) {
    console.warn("⚠️ [PDF text extraction warning]:", err);
    return "";
  }
}

// Comprehensive local deterministic parser for Algerian CVs
function parseLocalCvText(rawText: string) {
  const text = (rawText || "").trim();
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // 1. Phone Extraction (Algerian mobile 05/06/07 or landline 02x/03x or intl +213 / 00213)
  let phone = "";
  const phoneRegex = /(?:(?:\+|00)213[\s.-]?(?:\(0\)\s*)?|0)(?:[567]\d{8}|[567]\d[\s.-]?\d{2}[\s.-]?\d{2}[\s.-]?\d{2}[\s.-]?\d{1}|[567]\d{2}[\s.-]?\d{2}[\s.-]?\d{2}[\s.-]?\d{2}|[567]\d[\s.-]?\d{3}[\s.-]?\d{3}|[23]\d{1}[\s.-]?\d{2}[\s.-]?\d{2}[\s.-]?\d{2})/;
  const phoneMatch = text.match(phoneRegex);
  if (phoneMatch) {
    // Normalize into standard clean format, e.g. 0550 12 34 56
    let rawNum = phoneMatch[0].replace(/[\s.-]/g, "").replace(/\(0\)/g, "");
    if (rawNum.startsWith("+2130")) {
      phone = rawNum.slice(4);
    } else if (rawNum.startsWith("+213")) {
      phone = "0" + rawNum.slice(4);
    } else if (rawNum.startsWith("002130")) {
      phone = rawNum.slice(5);
    } else if (rawNum.startsWith("00213")) {
      phone = "0" + rawNum.slice(5);
    } else {
      phone = rawNum;
    }
    if (phone.startsWith("00") && phone.length === 11) {
      phone = phone.slice(1);
    }
    // Format if 10 digits (e.g. 0550 12 34 56)
    if (phone.length === 10) {
      phone = `${phone.slice(0, 4)} ${phone.slice(4, 6)} ${phone.slice(6, 8)} ${phone.slice(8, 10)}`;
    }
  }

  // 2. Location Extraction (Match against 58 Algerian Wilayas)
  let location = "Alger";
  const lowerText = text.toLowerCase();
  for (const wil of ALGERIA_WILAYAS) {
    const wilNameLower = wil.name.toLowerCase();
    const aliases = wil.aliases || [];
    if (
      lowerText.includes(wilNameLower) ||
      aliases.some((a) => a.length > 2 && lowerText.includes(a))
    ) {
      location = wil.name;
      break;
    }
  }

  // 3. Name Extraction (Examine header lines)
  let firstName = "";
  let lastName = "";

  // Common headers/keywords to skip when searching for candidate's name
  const skipKeywords = [
    "curriculum", "vitae", "resume", "profil", "contact", "experience",
    "formation", "education", "competence", "competences", "skills", "langues",
    "sommet", "algeria", "job", "summit", "tel", "email", "adresse", "date", "permis"
  ];

  for (let i = 0; i < Math.min(lines.length, 12); i++) {
    const line = lines[i];
    const words = line.split(/\s+/).filter(Boolean);
    const lineLower = line.toLowerCase();

    // Check if line contains skip keywords or contact info
    if (skipKeywords.some((k) => lineLower.includes(k))) continue;
    if (line.includes("@") || line.includes("http") || /\d/.test(line)) continue;

    // A valid name typically has 2 to 3 alphabetical words (length between 2 and 20 chars each)
    if (words.length >= 2 && words.length <= 4) {
      const allAlpha = words.every((w) => /^[A-Za-zÀ-ÿ'-]+$/.test(w));
      if (allAlpha) {
        // Look for typical First Name / LAST NAME or Title Case patterns
        firstName = words[0].charAt(0).toUpperCase() + words[0].slice(1).toLowerCase();
        lastName = words.slice(1).map((w) => w.toUpperCase()).join(" ");
        break;
      }
    }
  }

  // Fallback name if header parsing didn't find clear words: check email username
  if (!firstName) {
    const emailMatch = text.match(/([a-zA-Z0-9._%+-]+)@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch && emailMatch[1]) {
      const parts = emailMatch[1].split(/[._-]/).filter((p) => p.length > 1 && !/\d/.test(p));
      if (parts.length >= 2) {
        firstName = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
        lastName = parts[1].toUpperCase();
      } else if (parts.length === 1) {
        firstName = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
        lastName = "CANDIDAT";
      }
    }
  }

  // 4. Job Title Extraction across Algerian job sectors
  const knownTitles: { title: string; keywords: string[] }[] = [
    // BTP, Industrie & Oil/Gas
    { title: "Ingénieur Génie Civil", keywords: ["génie civil", "genie civil", "civil engineer", "conducteur de travaux", "chantier", "robot bat"] },
    { title: "Architecte", keywords: ["architecte", "architecture", "revit", "bim"] },
    { title: "Ingénieur QHSE", keywords: ["qhse", "responsable hse", "qualité hygiène", "sécurité environnement", "iso 9001", "iso 45001"] },
    { title: "Ingénieur Électrique", keywords: ["génie électrique", "genie electrique", "ingénieur électrique", "électrotechnique"] },
    { title: "Ingénieur Électromécanique", keywords: ["électromécanique", "electromecanique", "maintenance industrielle"] },
    { title: "Ingénieur Oil & Gas", keywords: ["oil & gas", "pétrolier", "forage", "hydrocarbures", "sonatrach", "génie des procédés"] },

    // Tech & Dev
    { title: "Développeur Fullstack", keywords: ["fullstack", "full stack", "full-stack"] },
    { title: "Développeur Frontend", keywords: ["frontend", "front-end", "développeur react", "next.js"] },
    { title: "Développeur Backend", keywords: ["backend", "back-end", "développeur node", "développeur python"] },
    { title: "Développeur Web", keywords: ["développeur web", "developpeur web", "web developer"] },
    { title: "Développeur Mobile", keywords: ["développeur mobile", "flutter", "react native", "android"] },
    { title: "Ingénieur Informatique", keywords: ["ingénieur informatique", "ingenieur informatique", "computer engineer", "génie informatique"] },
    { title: "Data Scientist", keywords: ["data scientist", "machine learning", "deep learning", "intelligence artificielle"] },
    { title: "Data Analyst", keywords: ["data analyst", "analyse de données", "power bi"] },
    { title: "Administrateur Système & Réseau", keywords: ["administrateur système", "admin sys", "ingénieur réseau", "devops", "cloud docker"] },
    { title: "Designer UI/UX", keywords: ["designer ui", "ux designer", "ui/ux", "web designer"] },

    // Gestion, Finance & RH
    { title: "Comptable", keywords: ["comptable", "comptabilité générale", "bilan fiscal", "fiscalité g50", "scf"] },
    { title: "Responsable Administratif et Financier", keywords: ["responsable financier", "raf", "daf", "directeur financier", "contrôle de gestion"] },
    { title: "Responsable Ressources Humaines", keywords: ["ressources humaines", "responsable rh", "gestionnaire de paie", "chargé de recrutement"] },
    { title: "Chef de Projet", keywords: ["chef de projet", "project manager", "pmo", "scrum master"] },
    { title: "Responsable Commercial", keywords: ["responsable commercial", "responsable des ventes", "business developer", "chargé d'affaires", "commercial b2b"] },
    { title: "Responsable Marketing & Communication", keywords: ["responsable marketing", "community manager", "communication digitale", "marketing digital"] },
    { title: "Responsable Logistique & Supply Chain", keywords: ["responsable logistique", "supply chain", "gestionnaire de stocks", "transit douane"] },
    { title: "Délégué Médical", keywords: ["délégué médical", "visiteur médical", "industrie pharmaceutique"] },
  ];

  // First check if first 5 lines directly state a title
  let title = "";
  const headerText = lines.slice(0, 6).join(" ").toLowerCase();
  for (const item of knownTitles) {
    if (item.keywords.some((kw) => headerText.includes(kw))) {
      title = item.title;
      break;
    }
  }

  // If not found in header, check entire text
  if (!title) {
    for (const item of knownTitles) {
      if (item.keywords.some((kw) => lowerText.includes(kw))) {
        title = item.title;
        break;
      }
    }
  }
  if (!title) {
    title = "Professionnel Polyvalent";
  }

  // 5. Skills Extraction
  const detectedSkills: string[] = [];
  const skillAliases: Record<string, string[]> = {
    "React": ["react", "reactjs", "react.js"],
    "Node.js": ["node", "nodejs", "node.js"],
    "TypeScript": ["typescript", "ts"],
    "Python": ["python"],
    "SQL": ["sql", "mysql", "postgresql", "oracle", "sql server"],
    "Gestion de Projet": ["gestion de projet", "project management", "agile", "scrum", "pmp"],
    "Marketing Digital": ["marketing digital", "seo", "sea", "google ads", "social media"],
    "Finance & Audit": ["finance", "audit", "comptabilité", "contrôle de gestion"],
    "QHSE": ["qhse", "hse", "sécurité", "iso"],
    "Oil & Gas": ["oil & gas", "pétrole", "forage", "hydrocarbures"],
    "AutoCAD": ["autocad", "cad", "dao"],
    "SAP": ["sap", "erp"],
    "Ressources Humaines": ["ressources humaines", "rh", "recrutement", "paie"],
    "Logistique": ["logistique", "supply chain", "stock", "achats"],
    "Anglais Pro": ["anglais", "english", "toeic", "toefl"],
    "UI/UX Design": ["ui/ux", "ui design", "ux design", "figma", "prototypage"],
  };

  for (const [targetSkill, aliases] of Object.entries(skillAliases)) {
    if (aliases.some((a) => lowerText.includes(a))) {
      detectedSkills.push(targetSkill);
    }
  }

  // Also check all preset skills
  for (const skill of ALL_PRESET_SKILLS) {
    if (!detectedSkills.includes(skill)) {
      const sLower = skill.toLowerCase();
      if (lowerText.includes(sLower)) {
        detectedSkills.push(skill);
      }
    }
  }

  const finalSkills =
    detectedSkills.length > 0
      ? detectedSkills.slice(0, 10)
      : ["Gestion de Projet", "Communication", "Organisation"];

  // 6. Bio synthesis
  const bioSkillsList = finalSkills.slice(0, 3).join(", ");
  const bio = `Professionnel(le) dynamique et qualifié(e) en tant que ${title}, basé(e) à ${location}. Spécialisé(e) dans ${bioSkillsList}, motivé(e) et orienté(e) résultats pour contribuer au succès d'équipes performantes en Algérie.`;

  return {
    firstName: firstName || "",
    lastName: lastName || "",
    title,
    phone,
    location,
    bio,
    skills: finalSkills,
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

  const { pdfBase64, rawText } = body;

  if (!pdfBase64 && !rawText) {
    return NextResponse.json(
      { success: false, error: "Fichier PDF ou texte de profil manquant." },
      { status: 400 }
    );
  }

  // 1. Extract text from PDF if supplied
  let extractedPdfText = "";
  if (pdfBase64 && typeof pdfBase64 === "string") {
    try {
      let base64Data = pdfBase64;
      if (pdfBase64.startsWith("data:")) {
        const match = pdfBase64.match(/^data:(.*?);base64,(.*)$/);
        if (match) {
          base64Data = match[2];
        }
      }
      const buffer = Buffer.from(base64Data, "base64");
      extractedPdfText = await extractTextFromPdf(buffer);
    } catch (err) {
      console.warn("⚠️ [PDF parse error]:", err);
    }
  }

  const combinedText = [extractedPdfText, rawText].filter(Boolean).join("\n\n").trim();

  // 2. Try Gemini AI if API key is provided
  if (process.env.GEMINI_API_KEY && combinedText.length > 20) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({
        model: "gemini-3.8-flash",
        generationConfig: { responseMimeType: "application/json" },
      });

      const systemPrompt = `Tu es le moteur d'intelligence artificielle expert en ressources humaines et analyse de CV de la plateforme AJS Talents.
Ton rôle est d'analyser le CV ou la description fournie et d'extraire fidèlement les informations réelles du candidat en JSON strictement valide.

Voici le schéma JSON attendu :
{
  "firstName": (string) Le prénom du candidat (ex: "Amine"),
  "lastName": (string) Le nom de famille du candidat en majuscules (ex: "BOUKHELIFA"),
  "title": (string) Le titre du métier ou poste principal cible (ex: "Développeur Fullstack", "Ingénieur QHSE", "Comptable", "Architecte", "Chef de Projet"),
  "phone": (string) Le numéro de téléphone algérien détecté au format 05xx / 06xx / 07xx (ex: "0550 12 34 56"),
  "location": (string) La Wilaya de résidence parmi les 58 Wilayas d'Algérie (ex: "Alger", "Oran", "Constantine", "Blida", "Sétif"),
  "bio": (string) Une présentation courte et valorisante (2-3 phrases maximum) rédigée à la première personne,
  "linkedin": (string) Profil LinkedIn ou "",
  "portfolio": (string) Portfolio ou GitHub ou "",
  "skills": (tableau de strings) 5 à 10 compétences clés techniques ou managériales détectées,
  "computerSkills": (tableau de strings) Logiciels, frameworks, ERP, outils bureautiques détectés,
  "experiences": [
    {
      "title": (string) Intitulé du poste,
      "company": (string) Entreprise,
      "location": (string) Ville/Wilaya,
      "period": (string) Dates (ex: "2021 – Présent"),
      "description": (string) Missions et tâches résumées
    }
  ],
  "education": [
    {
      "degree": (string) Diplôme,
      "institution": (string) Université ou école,
      "period": (string) Année ou période,
      "details": (string) Spécialité ou mention
    }
  ],
  "languages": [
    { "language": (string) Nom de la langue, "level": (string) Niveau }
  ],
  "certifications": [
    (string) Nom de la certification
  ],
  "interests": (string) Centres d'intérêt mentionnés
}`;

      const promptMessage = `Voici le texte complet du CV extrait du document :\n\n${combinedText.slice(0, 15000)}`;

      const result = await model.generateContent([
        { text: systemPrompt },
        { text: promptMessage }
      ]);
      const response = await result.response;
      let text = response.text().trim();
      if (text.startsWith("```json")) {
        text = text.replace(/^```json/, "").replace(/```$/, "").trim();
      } else if (text.startsWith("```")) {
        text = text.replace(/^```/, "").replace(/```$/, "").trim();
      }
      const parsed = JSON.parse(text);

      // Complement any missing fields with deterministic local parser
      const local = parseLocalCvText(combinedText);

      return NextResponse.json({
        success: true,
        firstName: parsed.firstName || local.firstName,
        lastName: parsed.lastName || local.lastName,
        title: parsed.title || local.title,
        phone: parsed.phone || local.phone,
        location: parsed.location || local.location,
        bio: parsed.bio || local.bio,
        linkedin: parsed.linkedin || "",
        portfolio: parsed.portfolio || "",
        skills: Array.isArray(parsed.skills) && parsed.skills.length > 0 ? parsed.skills : local.skills,
        computerSkills: Array.isArray(parsed.computerSkills) ? parsed.computerSkills : [],
        experiences: Array.isArray(parsed.experiences) ? parsed.experiences : [],
        education: Array.isArray(parsed.education) ? parsed.education : [],
        languages: Array.isArray(parsed.languages) ? parsed.languages : [],
        certifications: Array.isArray(parsed.certifications) ? parsed.certifications : [],
        interests: parsed.interests || "",
      });
    } catch (geminiError: any) {
      console.warn("⚠️ [Gemini parse-cv notice - using local high-precision extractor]:", geminiError?.message || geminiError);
    }
  }

  // 3. High-precision deterministic local extractor
  const fallback = parseLocalCvText(combinedText || "Profil Candidat");
  return NextResponse.json({
    success: true,
    firstName: fallback.firstName,
    lastName: fallback.lastName,
    title: fallback.title,
    phone: fallback.phone,
    location: fallback.location,
    bio: fallback.bio,
    skills: fallback.skills,
  });
}
