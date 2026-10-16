import { ref, push, serverTimestamp } from 'firebase/database';
import { db } from '../firebase';

/**
 * Service centralisé et résilient d'envoi d'emails pour Algeria Job Summit
 * - Visiteur -> dcm.z.marketing@gmail.com
 * - Exposant -> colloqueculturcom@gmail.com
 * - Sponsor -> colloqueculturcom@gmail.com
 * - Intervenant -> colloqueculturcom@gmail.com
 */
export async function sendRegistrationEmail(data) {
  const type = (data.type || 'visitor').toLowerCase();
  const isVisitor = ['visitor', 'visiteur'].includes(type);
  const targetAdmin = isVisitor ? 'dcm.z.marketing@gmail.com' : 'colloqueculturcom@gmail.com';

  const endpoints = [
    '/api/send_email.php',
    'http://api.algeriajobsummit.com/send_email.php'
  ];

  let emailSentResult = null;
  let lastError = null;

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        const json = await response.json();
        if (json && json.success) {
          emailSentResult = json;
          console.log(`[AJS Email] Successfully sent via ${url}:`, json);
          break;
        }
      }
    } catch (err) {
      lastError = err;
      console.warn(`[AJS Email] Attempt failed on ${url}:`, err.message);
    }
  }

  // Enregistrer également dans Firebase sous `email_notifications` pour traçabilité infaillible
  try {
    const notifRef = ref(db, 'email_notifications');
    await push(notifRef, {
      type,
      registrationId: data.id || null,
      adminRecipient: targetAdmin,
      userEmail: data.email || null,
      name: `${data.prenom || ''} ${data.nom || ''}`.trim() || data.name || '',
      phone: data.phone || null,
      organisation: data.organisation || data.company || data.denomination || null,
      sentResult: emailSentResult || { success: false, error: lastError?.message },
      createdAt: serverTimestamp()
    });
  } catch (fbErr) {
    console.error('[AJS Email] Error archiving notification in Firebase:', fbErr);
  }

  return emailSentResult || { success: false, error: lastError?.message };
}
