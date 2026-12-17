import nodemailer from 'nodemailer';

/**
 * Serverless API Route for Vercel / Node.js
 * Multi-layer resilient email dispatcher for Algeria Job Summit (AJS)
 * 
 * Inboxes (enforced by the PHP backend):
 * - Visiteur / Exposant / Sponsor / Intervenant
 *   -> dcm.z.marketing@gmail.com AND colloqueculturcom@gmail.com
 *   -> + chafaaamine9@gmail.com (supervision)
 *   -> + masterr9111@gmail.com (contrôle réception)
 * - Participant -> confirmation on the email address they typed
 *
 * Dispatch Priority:
 * 1. o2switch PHP backend (the single mail implementation):
 *    http://api.algeriajobsummit.com/send_email.php
 *    (= public_html/api/send_email.php on the server)
 * 2. o2switch direct SMTP (mail.algeriajobsummit.com:465) if the PHP is unreachable
 * 3. Custom SMTP via env (SMTP_HOST / GMAIL_USER) as last resort
 *
 * Why a proxy at all: the website is hosted on Vercel (HTTPS) while the PHP
 * lives on o2switch. api.algeriajobsummit.com only serves a self-signed
 * certificate, so the browser cannot call it directly (untrusted cert +
 * mixed content). This function bridges HTTPS -> the PHP endpoint.
 */

function buildEmailHtml(data, isAdmin = true) {
  const type = (data.type || 'visitor').toLowerCase();
  const isVisitor = ['visitor', 'visiteur'].includes(type);
  const isSponsor = type === 'sponsor';
  const isSpeaker = ['speaker', 'speakers', 'intervenant', 'intervenants'].includes(type);
  const isExhibitor = ['exhibitor', 'exposant', 'exhibiteur'].includes(type);

  const typeLabel = isVisitor ? 'Visiteur' : isSponsor ? 'Sponsor' : isSpeaker ? 'Intervenant / Speaker' : 'Exposant';
  const accentColor = isVisitor ? '#ea580c' : isSponsor ? '#d97706' : isSpeaker ? '#7c3aed' : '#059669';
  const lightBg = isVisitor ? '#fff7ed' : isSponsor ? '#fefce8' : isSpeaker ? '#faf5ff' : '#f0fdf4';
  const badgeBorder = isVisitor ? '#fdba74' : isSponsor ? '#fde047' : isSpeaker ? '#d8b4fe' : '#86efac';

  const id = data.id || ('AJS-' + Math.random().toString(36).substring(2, 8).toUpperCase());
  const nom = (data.nom || '').trim();
  const prenom = (data.prenom || '').trim();
  const fullName = `${prenom} ${nom}`.trim() || data.name || 'Participant';
  const company = data.company || data.denomination || data.organisation || '';
  const email = (data.email || '').trim();
  const phone = (data.phone || '').trim();
  const phone2 = (data.telephone_2 || '').trim();
  const wilaya = (data.wilaya || '').trim();
  const fonction = (data.fonction || data.poste || '').trim();
  const pack = (data.pack || '').trim();
  const address = (data.adress_exposant || '').trim();
  const sector = (data.secteur_activite || '').trim();
  const source = (data.source || 'Site Web').trim();
  const dateFormatted = new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Algiers' });

  // Speaker fields
  const format = (data.format || '').trim();
  const thematique = (data.thematique || '').trim();
  const titre = (data.titre || '').trim();
  const description = (data.description || '').trim();
  const biographie = (data.biographie || '').trim();
  const linkedin = (data.linkedin || '').trim();

  if (isAdmin) {
    let rowsHtml = `
      <tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; width: 35%; border-bottom: 1px solid #f1f5f9;">ID Dossier</td><td style="padding: 10px 14px; color: #0f172a; font-family: monospace; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${id}</td></tr>
      <tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Catégorie</td><td style="padding: 10px 14px; color: ${accentColor}; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${typeLabel}</td></tr>
      <tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Nom & Prénom</td><td style="padding: 10px 14px; color: #0f172a; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${fullName}</td></tr>
    `;

    if (company) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Entreprise / Organisme</td><td style="padding: 10px 14px; color: #0f172a; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${company}</td></tr>`;
    if (pack) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Formule / Pack</td><td style="padding: 10px 14px; color: #0369a1; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${pack}</td></tr>`;
    if (fonction) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Fonction / Titre</td><td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${fonction}</td></tr>`;
    if (email) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Email</td><td style="padding: 10px 14px; color: #0284c7; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${email}" style="color: #0284c7; text-decoration: none;">${email}</a></td></tr>`;
    if (phone) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Téléphone Principal</td><td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;"><a href="tel:${phone}" style="color: #0f172a; text-decoration: none;">${phone}</a></td></tr>`;
    if (phone2) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Téléphone Secondaire</td><td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${phone2}</td></tr>`;
    if (wilaya) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Wilaya</td><td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${wilaya}</td></tr>`;
    if (address) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Adresse</td><td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${address}</td></tr>`;
    if (sector) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Secteur d'activité</td><td style="padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${sector}</td></tr>`;

    if (isSpeaker) {
      if (titre) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Titre Intervention</td><td style="padding: 10px 14px; color: #0f172a; font-weight: bold; border-bottom: 1px solid #f1f5f9;">${titre}</td></tr>`;
      if (format) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Format</td><td style="padding: 10px 14px; color: #6d28d9; border-bottom: 1px solid #f1f5f9;">${format}</td></tr>`;
      if (thematique) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Thématique</td><td style="padding: 10px 14px; color: #0369a1; border-bottom: 1px solid #f1f5f9;">${thematique}</td></tr>`;
      if (description) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Description</td><td style="padding: 10px 14px; color: #334155; border-bottom: 1px solid #f1f5f9; line-height: 1.5;">${description}</td></tr>`;
      if (biographie) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Biographie</td><td style="padding: 10px 14px; color: #334155; border-bottom: 1px solid #f1f5f9; line-height: 1.5;">${biographie}</td></tr>`;
      if (linkedin) rowsHtml += `<tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">LinkedIn</td><td style="padding: 10px 14px; border-bottom: 1px solid #f1f5f9;"><a href="${linkedin}" target="_blank" style="color: #0284c7;">${linkedin}</a></td></tr>`;
    }

    rowsHtml += `
      <tr><td style="padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;">Source Inscription</td><td style="padding: 10px 14px; color: #64748b; border-bottom: 1px solid #f1f5f9;">${source}</td></tr>
      <tr><td style="padding: 10px 14px; font-weight: bold; color: #475569;">Horodatage</td><td style="padding: 10px 14px; color: #64748b;">${dateFormatted}</td></tr>
    `;

    return `
      <!DOCTYPE html>
      <html lang="fr">
      <head><meta charset="UTF-8"><title>Nouvelle Inscription AJS</title></head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
        <div style="max-width: 650px; margin: 30px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;">
          <div style="background: linear-gradient(135deg, #093b59 0%, #16658a 100%); padding: 30px 25px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: 0.5px;">ALGERIA JOB SUMMIT</h1>
            <p style="color: #94d2bd; font-size: 13px; margin: 6px 0 0; text-transform: uppercase; font-weight: 600;">Notification Officielle d'Administration</p>
          </div>
          <div style="padding: 30px 25px;">
            <div style="display: inline-block; background: ${lightBg}; color: ${accentColor}; border: 1px solid ${badgeBorder}; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 800; text-transform: uppercase; margin-bottom: 16px;">
              Nouvelle Inscription : ${typeLabel}
            </div>
            <h2 style="color: #0f172a; margin: 0 0 8px; font-size: 20px; font-weight: 700;">Détails complets du participant</h2>
            <p style="color: #64748b; font-size: 14px; margin: 0 0 20px;">Un nouvel enregistrement vient d'être validé en direct sur la plateforme AJS.</p>
            
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
              ${rowsHtml}
            </table>

            <div style="margin-top: 25px; padding: 14px 18px; background: #f8fafc; border-radius: 10px; border: 1px dashed #cbd5e1; text-align: center; color: #475569; font-size: 13px;">
              ${data.image_base64 ? 'Le badge officiel en haute définition est joint à cet email en pièce jointe.' : 'Notification archivée en temps réel dans la base de données AJS.'}
            </div>
          </div>
          <div style="background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 16px; text-align: center; color: #94a3b8; font-size: 12px;">
            Algeria Job Summit — Plateforme Officielle • ${dateFormatted}
          </div>
        </div>
      </body>
      </html>
    `;
  } else {
    // Participant confirmation email
    return `
      <!DOCTYPE html>
      <html lang="fr">
      <head><meta charset="UTF-8"><title>Confirmation Inscription AJS</title></head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
        <div style="max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;">
          <div style="background: linear-gradient(135deg, #093b59 0%, #16658a 100%); padding: 35px 25px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800;">ALGERIA JOB SUMMIT</h1>
            <p style="color: #e2e8f0; font-size: 13px; margin: 8px 0 0; text-transform: uppercase;">Confirmation officielle d'inscription</p>
          </div>
          <div style="padding: 35px 25px;">
            <h2 style="color: #0f172a; margin-top: 0; font-size: 22px; font-weight: 800;">Bonjour ${fullName},</h2>
            <p style="color: #475569; font-size: 15px; line-height: 1.6; margin-bottom: 20px;">
              Votre inscription en tant que <strong>${typeLabel}</strong> pour le salon <strong>Algeria Job Summit</strong> a été validée avec succès.
            </p>
            <div style="background: ${lightBg}; border-left: 4px solid ${accentColor}; padding: 16px 20px; border-radius: 0 10px 10px 0; margin-bottom: 25px;">
              <p style="margin: 0 0 6px; font-size: 12px; color: #64748b; font-weight: bold; text-transform: uppercase;">Identifiant unique</p>
              <p style="margin: 0; font-size: 18px; font-weight: 800; color: #0f172a; font-family: monospace;">${id}</p>
            </div>
            ${data.image_base64 ? `
              <p style="color: #475569; font-size: 14px; line-height: 1.6;">
                Votre badge officiel d'accès avec QR code sécurisé est joint à cet email. Veuillez le conserver sur votre smartphone ou l'imprimer pour le présenter à l'accueil du salon.
              </p>
            ` : `
              <p style="color: #475569; font-size: 14px; line-height: 1.6;">
                Notre équipe examinera votre demande et reviendra vers vous très prochainement avec l'ensemble des informations pratiques.
              </p>
            `}
            <div style="margin-top: 30px; border-top: 1px solid #f1f5f9; padding-top: 20px; text-align: center;">
              <p style="color: #94a3b8; font-size: 13px; margin: 0;">
                Une question ? Contactez-nous à <a href="mailto:sent@algeriajobsummit.com" style="color: #0284c7; text-decoration: none;">sent@algeriajobsummit.com</a><br>
                <strong>L'équipe Algeria Job Summit</strong>
              </p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

export default async function handler(req, res) {
  // CORS & Security Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Requested-With');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});

    const type = (payload.type || 'visitor').toLowerCase();
    const isVisitor = ['visitor', 'visiteur'].includes(type);
    const isSponsor = type === 'sponsor';
    const isSpeaker = ['speaker', 'speakers', 'intervenant', 'intervenants'].includes(type);

    // Toutes les inscriptions (visiteur, exposant, sponsor, intervenant)
    // notifient les DEUX adresses administratives + la supervision.
    const primaryAdmin = 'dcm.z.marketing@gmail.com';
    const secondaryAdmin = 'colloqueculturcom@gmail.com';
    const testAdmin = 'chafaaamine9@gmail.com';
    const checkAdmin = 'masterr9111@gmail.com';
    const incomingAdmins = [
      ...(Array.isArray(payload.admin_recipients) ? payload.admin_recipients : []),
      ...(Array.isArray(payload.extra_admin_emails) ? payload.extra_admin_emails : [])
    ]
      .map(e => (typeof e === 'string' ? e.trim() : ''))
      .filter(e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));
    const adminRecipients = Array.from(new Set([primaryAdmin, secondaryAdmin, testAdmin, checkAdmin, ...incomingAdmins]));

    const forwardPayload = {
      ...payload,
      admin_recipients: adminRecipients,
      extra_admin_emails: adminRecipients
    };

    const typeLabel = isVisitor ? 'Visiteur' : isSponsor ? 'Sponsor' : isSpeaker ? 'Intervenant' : 'Exposant';
    const id = payload.id || ('AJS-' + Math.random().toString(36).substring(2, 8).toUpperCase());
    const company = payload.company || payload.denomination || payload.organisation || '';
    const name = `${payload.prenom || ''} ${payload.nom || ''}`.trim() || payload.name || 'Participant';

    const adminSubject = `[Nouvelle Inscription ${typeLabel.toUpperCase()}] ${company ? company + ' - ' : ''}${name} (${id})`;
    const adminHtml = buildEmailHtml(forwardPayload, true);

    const userEmail = (payload.email || '').trim();
    const userSubject = isSpeaker
      ? 'Confirmation de votre candidature Speaker - Algeria Job Summit'
      : 'Confirmation de votre inscription - Algeria Job Summit';
    const userHtml = buildEmailHtml(forwardPayload, false);

    // Prepare badge attachment if available
    const attachments = [];
    if (payload.image_base64 && typeof payload.image_base64 === 'string') {
      const base64Data = payload.image_base64.replace(/^data:image\/png;base64,/, '');
      attachments.push({
        filename: `Badge_AJS_${(payload.nom || 'participant').replace(/[^a-zA-Z0-9]/g, '_')}.png`,
        content: Buffer.from(base64Data, 'base64'),
        contentType: 'image/png'
      });
    }

    let deliveryMethod = null;
    let smtpResult = null;
    let upstreamResult = null;
    let deliveryErrors = [];

    // 1. PRIMARY: the single o2switch PHP implementation.
    //    http://api.algeriajobsummit.com/send_email.php
    //    (document root of the api subdomain = public_html/api on o2switch)
    try {
      const phpResponse = await fetch('http://api.algeriajobsummit.com/send_email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'AJS-Vercel-Proxy/1.1'
        },
        body: JSON.stringify(forwardPayload),
        signal: AbortSignal.timeout(25000)
      });

      const text = await phpResponse.text();
      try {
        upstreamResult = JSON.parse(text);
      } catch {
        upstreamResult = { raw: text.slice(0, 500) };
      }

      if (phpResponse.ok && (upstreamResult?.admin_sent || upstreamResult?.user_sent)) {
        deliveryMethod = 'o2switch_php';
      } else {
        deliveryErrors.push(`Upstream PHP HTTP ${phpResponse.status}: ${JSON.stringify(upstreamResult).slice(0, 300)}`);
      }
    } catch (phpErr) {
      deliveryErrors.push(`Upstream PHP error: ${phpErr.message}`);
      console.warn('[Vercel send_email API] Upstream PHP call failed:', phpErr.message);
    }

    // The PHP service can successfully notify the administrators while the
    // participant address is rejected or temporarily unavailable. Retry only
    // the participant delivery so we do not duplicate admin notifications.
    if (deliveryMethod === 'o2switch_php' && userEmail && upstreamResult?.user_sent !== true) {
      try {
        const retryTransporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'mail.algeriajobsummit.com',
          port: parseInt(process.env.SMTP_PORT || '465', 10),
          secure: true,
          auth: {
            user: process.env.SMTP_USER || 'sent@algeriajobsummit.com',
            pass: process.env.SMTP_PASS || process.env.SENT_EMAIL_PASSWORD || 'r*rFRLc!qu4n%8DF'
          },
          tls: { rejectUnauthorized: false },
          connectionTimeout: 8000,
          greetingTimeout: 6000,
          socketTimeout: 10000
        });

        const retryInfo = await retryTransporter.sendMail({
          from: '"Algeria Job Summit" <sent@algeriajobsummit.com>',
          to: userEmail,
          subject: userSubject,
          html: userHtml,
          attachments
        });

        upstreamResult = {
          ...(upstreamResult || {}),
          user_sent: true,
          user_retry: true,
          user_retry_message_id: retryInfo.messageId
        };
      } catch (retryErr) {
        deliveryErrors.push(`Participant email retry error: ${retryErr.message}`);
        console.warn('[Vercel send_email API] Participant email retry failed:', retryErr.message);
      }
    }

    // 2. Fallback: Direct SMTP (Gmail App Password or configured SMTP via environment variables)
    const customSmtpHost = process.env.SMTP_HOST || (process.env.GMAIL_USER ? 'smtp.gmail.com' : null);
    const customSmtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    const customSmtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

    if (!deliveryMethod && customSmtpHost && customSmtpUser && customSmtpPass) {
      try {
        const isGmail = customSmtpHost.includes('gmail');
        const transporter = nodemailer.createTransport({
          host: customSmtpHost,
          port: isGmail ? 465 : parseInt(process.env.SMTP_PORT || '465', 10),
          secure: true,
          auth: {
            user: customSmtpUser,
            pass: customSmtpPass
          },
          tls: {
            rejectUnauthorized: false
          }
        });

        // Send to Admins
        const infoAdmin = await transporter.sendMail({
          from: `"Algeria Job Summit" <${customSmtpUser}>`,
          to: adminRecipients,
          subject: adminSubject,
          html: adminHtml,
          attachments
        });

        // Send to User if provided
        let infoUser = null;
        if (userEmail) {
          infoUser = await transporter.sendMail({
            from: `"Algeria Job Summit" <${customSmtpUser}>`,
            to: userEmail,
            subject: userSubject,
            html: userHtml,
            attachments
          });
        }

        deliveryMethod = 'custom_smtp';
        smtpResult = {
          success: true,
          adminMessageId: infoAdmin.messageId,
          userMessageId: infoUser?.messageId || null
        };
      } catch (customErr) {
        deliveryErrors.push(`Custom SMTP error: ${customErr.message}`);
        console.warn('[Vercel send_email API] Custom SMTP attempt failed:', customErr.message);
      }
    }

    // 3. Fallback: o2switch direct SMTP if the PHP endpoint is unreachable
    if (!deliveryMethod) {
      try {
        const o2transporter = nodemailer.createTransport({
          host: 'mail.algeriajobsummit.com',
          port: 465,
          secure: true,
          auth: {
            user: 'sent@algeriajobsummit.com',
            pass: process.env.SENT_EMAIL_PASSWORD || 'r*rFRLc!qu4n%8DF'
          },
          tls: {
            rejectUnauthorized: false
          },
          connectionTimeout: 6000,
          greetingTimeout: 5000,
          socketTimeout: 8000
        });

        const o2info = await o2transporter.sendMail({
          from: '"Algeria Job Summit" <sent@algeriajobsummit.com>',
          to: adminRecipients,
          subject: adminSubject,
          html: adminHtml,
          attachments
        });

        let o2UserInfo = null;
        if (userEmail) {
          o2UserInfo = await o2transporter.sendMail({
            from: '"Algeria Job Summit" <sent@algeriajobsummit.com>',
            to: userEmail,
            subject: userSubject,
            html: userHtml,
            attachments
          });
        }

        deliveryMethod = 'o2switch_smtp_direct';
        smtpResult = {
          success: true,
          adminMessageId: o2info.messageId,
          userMessageId: o2UserInfo?.messageId || null
        };
      } catch (o2err) {
        deliveryErrors.push(`o2switch SMTP error: ${o2err.message}`);
        console.warn('[Vercel send_email API] o2switch direct SMTP attempt failed:', o2err.message);
      }
    }

    const isSuspended = deliveryErrors.some(e => e.includes('suspended'));
    const isPhp = deliveryMethod === 'o2switch_php';
    const isCustomSmtp = deliveryMethod === 'custom_smtp';
    const isO2DirectSuccess = deliveryMethod === 'o2switch_smtp_direct';
    const actualAdminSent = isPhp ? !!upstreamResult?.admin_sent : (isCustomSmtp || isO2DirectSuccess);
    const actualUserSent = isPhp ? !!upstreamResult?.user_sent : (isCustomSmtp || isO2DirectSuccess);
    const overallSuccess = !!deliveryMethod;

    return res.status(200).json({
      success: overallSuccess,
      delivery_method: deliveryMethod || 'none',
      admin_recipients: isPhp && upstreamResult?.admin_recipients ? upstreamResult.admin_recipients : adminRecipients,
      admin_sent: actualAdminSent,
      user_sent: actualUserSent,
      type,
      smtp: smtpResult,
      upstream: upstreamResult,
      errors: deliveryErrors,
      o2switch_mail_suspended: isSuspended && !isPhp,
      diagnostics: overallSuccess ? 'Dispatched successfully' : 'Email dispatch failed'
    });

  } catch (error) {
    console.error('[Vercel send_email API] Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to process email dispatch',
      error: error.message
    });
  }
}
