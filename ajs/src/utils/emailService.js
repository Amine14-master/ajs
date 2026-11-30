import { ref, push, serverTimestamp } from 'firebase/database';
import { db } from '../firebase';

/**
 * Service centralisé et ultra-robuste d'envoi d'emails pour Algeria Job Summit
 * - Visiteur -> dcm.z.marketing@gmail.com + chafaaamine9@gmail.com
 * - Exposant -> colloqueculturcom@gmail.com + chafaaamine9@gmail.com
 * - Sponsor -> colloqueculturcom@gmail.com + chafaaamine9@gmail.com
 * - Intervenant -> colloqueculturcom@gmail.com + chafaaamine9@gmail.com
 */
export async function sendRegistrationEmail(data) {
  const type = (data.type || 'visitor').toLowerCase();
  const isVisitor = ['visitor', 'visiteur'].includes(type);
  const primaryAdmin = isVisitor ? 'dcm.z.marketing@gmail.com' : 'colloqueculturcom@gmail.com';
  const testAdmin = 'chafaaamine9@gmail.com';
  const allAdminRecipients = Array.from(new Set([primaryAdmin, testAdmin]));

  // Données enrichies avec les destinataires administratifs
  const enrichedData = {
    ...data,
    extra_admin_emails: allAdminRecipients,
    admin_recipients: allAdminRecipients
  };

  const endpoints = [
    '/api/send_email',
    '/api/sendemail',
    '/sendemail.php',
    '/api/send_email.php',
    'https://api.algeriajobsummit.com/sendemail.php',
    'http://api.algeriajobsummit.com/sendemail.php',
    'https://api.algeriajobsummit.com/send_email.php',
    'http://api.algeriajobsummit.com/send_email.php'
  ];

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
          if (json && json.success) {
            emailSentResult = json;
            console.log(`[AJS Email] Successfully dispatched via ${url}:`, json);
            break;
          }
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
      type,
      registrationId: data.id || null,
      primaryAdmin,
      testAdmin,
      adminRecipients: allAdminRecipients,
      userEmail: data.email || null,
      name: `${data.prenom || ''} ${data.nom || ''}`.trim() || data.name || '',
      phone: data.phone || null,
      organisation: data.organisation || data.company || data.denomination || null,
      pack: data.pack || null,
      sentResult: emailSentResult || { success: false, error: lastError?.message },
      createdAt: serverTimestamp()
    });
  } catch (fbErr) {
    console.error('[AJS Email] Error archiving notification in Firebase:', fbErr);
  }

  return emailSentResult || { success: false, error: lastError?.message };
}
