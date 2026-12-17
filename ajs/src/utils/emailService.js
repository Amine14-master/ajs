import { ref, push, serverTimestamp } from 'firebase/database';
import { db } from '../firebase';

/**
 * Firebase Realtime Database interdit les caractères . # $ / [ ] dans les clés.
 * La réponse du serveur SMTP contient `admin_details` indexé par adresse email
 * (ex: "dcm.z.marketing@gmail.com") : sans assainissement, `push` échoue et la
 * notification n'est jamais archivée dans `email_notifications`.
 */
function sanitizeFirebaseValue(value) {
  if (Array.isArray(value)) {
    return value.map(sanitizeFirebaseValue);
  }
  if (value && typeof value === 'object') {
    const clean = {};
    Object.entries(value).forEach(([key, val]) => {
      clean[String(key).replace(/[.#$/[\]]/g, '_')] = sanitizeFirebaseValue(val);
    });
    return clean;
  }
  return value;
}

/**
 * Service centralisé et ultra-robuste d'envoi d'emails pour Algeria Job Summit
 * Quel que soit le type (visiteur, exposant, sponsor, intervenant),
 * les DEUX adresses administrateurs reçoivent la notification :
 * - dcm.z.marketing@gmail.com
 * - colloqueculturcom@gmail.com
 * - chafaaamine9@gmail.com (supervision)
 * - masterr9111@gmail.com (contrôle réception)
 * Le participant reçoit sa confirmation sur l'email qu'il a saisi.
 */
export async function sendRegistrationEmail(data) {
  const allAdminRecipients = [
    'dcm.z.marketing@gmail.com',
    'colloqueculturcom@gmail.com',
    'chafaaamine9@gmail.com',
    'masterr9111@gmail.com'
  ];

  // Données enrichies avec les destinataires administratifs
  const enrichedData = {
    ...data,
    extra_admin_emails: allAdminRecipients,
    admin_recipients: allAdminRecipients
  };

  // Try the same-origin serverless route first, then the production Vercel
  // route explicitly. The public site can be served from Firebase Hosting,
  // where a relative /api/send_email request is rewritten to index.html.
  //
  // IMPORTANT : le site est hébergé sur Vercel (www.algeriajobsummit.com),
  // PAS sur o2switch. Un POST vers /api/send_email.php tombait sur le fichier
  // PHP statique déposé dans dist/api/ et Vercel répondait 405 Method Not Allowed
  // => aucun email n'était envoyé.
  //
  // On appelle donc la fonction Vercel /api/send_email (HTTPS, même origine),
  // qui relaie vers l'unique implémentation PHP :
  //   http://api.algeriajobsummit.com/send_email.php  (= public_html/api/send_email.php)
  const endpoints = Array.from(new Set([
    '/api/send_email',
    'https://www.algeriajobsummit.com/api/send_email'
  ]));

  let emailSentResult = null;
  let lastError = null;

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(enrichedData),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const json = await response.json();
          // A successful admin notification is not enough: the visitor must
          // also be confirmed as delivered when a participant email exists.
          const userDeliveryConfirmed = !data.email || json?.user_sent === true;
          if (json && json.success && userDeliveryConfirmed) {
            emailSentResult = json;
            console.log(`[AJS Email] Successfully dispatched via ${url}:`, json);
            break;
          }
          lastError = new Error(
            json?.user_sent === false
              ? 'The email service reported that the visitor email was not delivered.'
              : 'The email service returned an incomplete delivery result.'
          );
        } else {
          // Si le serveur a retourné une page HTML (ex: index.html sur rewrite), ignorer et essayer l'endpoint suivant
          console.warn(`[AJS Email] Non-JSON response from ${url} (${contentType}), trying next endpoint...`);
        }
      }
    } catch (err) {
      lastError = err;
      console.warn(`[AJS Email] Attempt failed on ${url}:`, err.message);
    }
  }

  // Archivage infaillible dans Firebase sous `email_notifications` pour consultation en temps réel
  try {
    const notifRef = ref(db, 'email_notifications');
    await push(notifRef, {
      type: (data.type || 'visitor').toLowerCase(),
      registrationId: data.id || null,
      adminRecipients: allAdminRecipients,
      userEmail: data.email || null,
      name: `${data.prenom || ''} ${data.nom || ''}`.trim() || data.name || '',
      phone: data.phone || null,
      organisation: data.organisation || data.company || data.denomination || null,
      pack: data.pack || null,
      sentResult: sanitizeFirebaseValue(emailSentResult || { success: false, error: lastError?.message }),
      createdAt: serverTimestamp()
    });
  } catch (fbErr) {
    console.error('[AJS Email] Error archiving notification in Firebase:', fbErr);
  }

  return emailSentResult || { success: false, error: lastError?.message };
}
