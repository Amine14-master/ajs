import jsPDF from "jspdf";
import { AtsCvData } from "@/app/api/ai/generate-ats-cv/route";

export function generateAtsPdf(cvData: AtsCvData): jsPDF {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginLeft = 20;
  const marginRight = 20;
  const contentWidth = pageWidth - marginLeft - marginRight; // 170mm
  const marginBottom = 20;
  let y = 20;

  // Helper to handle auto page break
  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - marginBottom) {
      doc.addPage();
      y = 20;
    }
  };

  // Helper to render section title (bold uppercase with underline spacing)
  const renderSectionHeader = (title: string) => {
    checkPageBreak(14);
    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.text(title.toUpperCase(), marginLeft, y);
    y += 2;
    doc.setDrawColor(203, 213, 225); // slate-300
    doc.setLineWidth(0.3);
    doc.line(marginLeft, y, marginLeft + contentWidth, y);
    y += 5;
  };

  // ── 1. HEADER (NOM & CONTACT) ──
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(15, 23, 42);
  const fullName = cvData.fullName || "CANDIDAT AJS TALENTS";
  doc.text(fullName.toUpperCase(), pageWidth / 2, y, { align: "center" });
  y += 6;

  // Contact line
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105); // slate-600

  const contactParts = [
    cvData.location || "Algérie",
    cvData.phone || "",
    cvData.email || "",
  ].filter(Boolean);

  if (contactParts.length > 0) {
    doc.text(contactParts.join("  •  "), pageWidth / 2, y, { align: "center" });
    y += 4.5;
  }

  const linkParts = [
    cvData.linkedin ? `LinkedIn : ${cvData.linkedin}` : "",
    cvData.portfolio ? `Portfolio : ${cvData.portfolio}` : "",
  ].filter(Boolean);

  if (linkParts.length > 0) {
    doc.text(linkParts.join("  •  "), pageWidth / 2, y, { align: "center" });
    y += 5.5;
  } else {
    y += 1;
  }

  // ── 2. TITRE PROFESSIONNEL ──
  if (cvData.professionalTitle) {
    checkPageBreak(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(0, 93, 144); // Primary ATS Navy #005d90
    const titleLines = doc.splitTextToSize(cvData.professionalTitle.toUpperCase(), contentWidth);
    doc.text(titleLines, pageWidth / 2, y, { align: "center" });
    y += titleLines.length * 5 + 3;
  }

  // ── 3. RÉSUMÉ PROFESSIONNEL ──
  if (cvData.professionalSummary) {
    renderSectionHeader("Résumé Professionnel");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85); // slate-700
    const summaryLines = doc.splitTextToSize(cvData.professionalSummary, contentWidth);
    checkPageBreak(summaryLines.length * 4.5);
    doc.text(summaryLines, marginLeft, y);
    y += summaryLines.length * 4.5 + 2;
  }

  // ── 4. EXPÉRIENCE PROFESSIONNELLE ──
  if (cvData.experiences && cvData.experiences.length > 0) {
    renderSectionHeader("Expérience Professionnelle");

    cvData.experiences.forEach((exp) => {
      checkPageBreak(18);

      // Job title (Bold)
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(exp.title, marginLeft, y);

      // Period on right side
      if (exp.period) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(exp.period, marginLeft + contentWidth, y, { align: "right" });
      }
      y += 4.5;

      // Company and Location (Italic)
      doc.setFont("helvetica", "italic");
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      const companyLine = [exp.company, exp.location].filter(Boolean).join(" – ");
      doc.text(companyLine, marginLeft, y);
      y += 4.5;

      // Bullet points
      if (exp.bullets && exp.bullets.length > 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);

        exp.bullets.forEach((bullet) => {
          const bulletLines = doc.splitTextToSize(`•  ${bullet.replace(/^[•\-\*]\s*/, "")}`, contentWidth - 4);
          checkPageBreak(bulletLines.length * 4 + 1);
          doc.text(bulletLines, marginLeft + 3, y);
          y += bulletLines.length * 4.2;
        });
      }
      y += 2.5;
    });
  }

  // ── 5. FORMATION ──
  if (cvData.education && cvData.education.length > 0) {
    renderSectionHeader("Formation");

    cvData.education.forEach((edu) => {
      checkPageBreak(14);

      // Degree
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(edu.degree, marginLeft, y);

      // Period on right
      if (edu.period) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(edu.period, marginLeft + contentWidth, y, { align: "right" });
      }
      y += 4.5;

      // Institution
      doc.setFont("helvetica", "italic");
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      doc.text(edu.institution, marginLeft, y);
      y += 4.5;

      // Details / Mention
      if (edu.details) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        const detailsLines = doc.splitTextToSize(`•  ${edu.details.replace(/^[•\-\*]\s*/, "")}`, contentWidth - 4);
        checkPageBreak(detailsLines.length * 4);
        doc.text(detailsLines, marginLeft + 3, y);
        y += detailsLines.length * 4.2;
      }
      y += 2;
    });
  }

  // ── 6. CERTIFICATIONS ──
  if (cvData.certifications && cvData.certifications.length > 0) {
    renderSectionHeader("Certifications");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);

    cvData.certifications.forEach((cert) => {
      const certLines = doc.splitTextToSize(`•  ${cert.replace(/^[•\-\*]\s*/, "")}`, contentWidth - 4);
      checkPageBreak(certLines.length * 4 + 1);
      doc.text(certLines, marginLeft + 3, y);
      y += certLines.length * 4.2;
    });
    y += 2;
  }

  // ── 7. LANGUES ──
  if (cvData.languages && cvData.languages.length > 0) {
    renderSectionHeader("Langues");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);

    cvData.languages.forEach((lang) => {
      const line = `•  ${lang.language} : ${lang.level}`;
      checkPageBreak(5);
      doc.text(line, marginLeft + 3, y);
      y += 4.2;
    });
    y += 2;
  }

  // ── 8. COMPÉTENCES INFORMATIQUES & OUTILS ──
  if (cvData.computerSkills && cvData.computerSkills.length > 0) {
    renderSectionHeader("Compétences Informatiques & Outils");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);

    cvData.computerSkills.forEach((tool) => {
      const toolLines = doc.splitTextToSize(`•  ${tool.replace(/^[•\-\*]\s*/, "")}`, contentWidth - 4);
      checkPageBreak(toolLines.length * 4 + 1);
      doc.text(toolLines, marginLeft + 3, y);
      y += toolLines.length * 4.2;
    });
    y += 2;
  }

  // ── 9. COMPÉTENCES CLÉS ──
  if (cvData.coreCompetencies && cvData.coreCompetencies.length > 0) {
    renderSectionHeader("Compétences Clés");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);

    cvData.coreCompetencies.forEach((comp) => {
      const compLines = doc.splitTextToSize(`•  ${comp.replace(/^[•\-\*]\s*/, "")}`, contentWidth - 4);
      checkPageBreak(compLines.length * 4 + 1);
      doc.text(compLines, marginLeft + 3, y);
      y += compLines.length * 4.2;
    });
    y += 2;
  }

  // ── 10. CENTRES D'INTÉRÊT ──
  if (cvData.interests) {
    renderSectionHeader("Centres d'Intérêt");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    const interestLines = doc.splitTextToSize(cvData.interests, contentWidth);
    checkPageBreak(interestLines.length * 4.5);
    doc.text(interestLines, marginLeft, y);
    y += interestLines.length * 4.5 + 4;
  }

  // ── ADD PAGE NUMBERS & ATS FOOTER ──
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184); // slate-400

    // Footer divider
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(marginLeft, pageHeight - 12, marginLeft + contentWidth, pageHeight - 12);

    // Footer text
    doc.text(
      "CV généré par AJS Talents IA  •  Conforme aux standards ATS (Applicant Tracking System)",
      marginLeft,
      pageHeight - 8
    );
    doc.text(`Page ${i} / ${totalPages}`, marginLeft + contentWidth, pageHeight - 8, {
      align: "right",
    });
  }

  return doc;
}

export function downloadAtsCvPdf(cvData: AtsCvData) {
  const doc = generateAtsPdf(cvData);
  const safeName = (cvData.fullName || "Candidat").replace(/[^a-zA-Z0-9_-]/g, "_");
  doc.save(`CV_ATS_${safeName}.pdf`);
}

