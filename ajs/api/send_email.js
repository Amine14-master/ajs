/**
 * Serverless API Route for Vercel / Node.js
 * Handles registration email notifications reliably without browser Mixed Content or CSP issues.
 * Dispatches to admin inboxes:
 * - Visiteur -> dcm.z.marketing@gmail.com & chafaaamine9@gmail.com
 * - Exposant / Sponsor / Intervenant -> colloqueculturcom@gmail.com & chafaaamine9@gmail.com
 */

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
    const primaryAdmin = isVisitor ? 'dcm.z.marketing@gmail.com' : 'colloqueculturcom@gmail.com';
    const adminRecipients = Array.from(new Set([primaryAdmin, 'chafaaamine9@gmail.com']));

    // Enriched payload with explicit admin testing recipient
    const forwardPayload = {
      ...payload,
      admin_recipients: adminRecipients,
      extra_admin_emails: ['chafaaamine9@gmail.com']
    };

    let phpBackendResult = null;
    let backendError = null;

    // Call upstream PHP mail processor on o2switch from the server (bypasses browser mixed content)
    try {
      const phpResponse = await fetch('http://api.algeriajobsummit.com/send_email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'AJS-Vercel-Proxy/1.0'
        },
        body: JSON.stringify(forwardPayload),
        signal: AbortSignal.timeout(12000)
      });

      if (phpResponse.ok) {
        const text = await phpResponse.text();
        try {
          phpBackendResult = JSON.parse(text);
        } catch {
          phpBackendResult = { raw: text, success: true };
        }
      } else {
        backendError = `HTTP ${phpResponse.status} ${phpResponse.statusText}`;
      }
    } catch (err) {
      backendError = err.message;
      console.warn('[Vercel send_email API] Upstream PHP call warning:', err.message);
    }

    return res.status(200).json({
      success: true,
      message: 'Email processing completed',
      type,
      admin_recipients: adminRecipients,
      upstream: phpBackendResult || { forwarded: false, error: backendError }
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
