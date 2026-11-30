/**
 * Serverless API Route for Vercel / Node.js
 * Meta Lead Ads Webhook Handler (Facebook & Instagram Instant Forms)
 * 
 * Automatically captures leads submitted via Meta Instant Forms in Facebook & Instagram Ads
 * and inserts them directly into Firebase Realtime Database (/exhibitors).
 */

const RTDB_BASE_URL = 'https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app';
const VERIFY_TOKEN = process.env.META_WEBHOOK_VERIFY_TOKEN || 'ajs_meta_lead_token_2027';

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Hub-Signature, X-Hub-Signature-256');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 1. Webhook Verification (Meta Challenge)
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && (token === VERIFY_TOKEN || token === process.env.META_PIXEL_ID || token === '2218440338719998')) {
      console.log('[Meta Webhook] Webhook verified successfully!');
      return res.status(200).send(challenge);
    } else {
      console.warn('[Meta Webhook] Verification failed. Token mismatch.');
      return res.status(403).send('Forbidden: Token mismatch');
    }
  }

  // 2. Incoming Lead Notification from Facebook/Instagram
  if (req.method === 'POST') {
    try {
      const body = req.body || {};

      // Meta sends object: 'page'
      if (body.object === 'page' && Array.isArray(body.entry)) {
        const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

        for (const entry of body.entry) {
          if (!Array.isArray(entry.changes)) continue;

          for (const change of entry.changes) {
            if (change.field === 'leadgen' && change.value) {
              const leadgenId = change.value.leadgen_id;
              const formId = change.value.form_id;
              const createdTime = change.value.created_time;

              console.log(`[Meta Webhook] New lead received: ID ${leadgenId}, Form: ${formId}`);

              let leadData = {
                source: 'facebook_instant_form',
                form_id: formId,
                meta_lead_id: leadgenId,
                status: 'pending',
                type: 'exhibitor',
                createdAt: createdTime ? Number(createdTime) * 1000 : Date.now()
              };

              // If Meta access token is available, fetch the full lead form data from Meta Graph API
              if (accessToken && leadgenId) {
                try {
                  const leadUrl = `https://graph.facebook.com/v21.0/${leadgenId}?access_token=${encodeURIComponent(accessToken)}`;
                  const graphRes = await fetch(leadUrl);
                  
                  if (graphRes.ok) {
                    const graphJson = await graphRes.json();
                    const fieldData = graphJson.field_data || [];

                    fieldData.forEach(field => {
                      const name = (field.name || '').toLowerCase();
                      const val = Array.isArray(field.values) ? field.values[0] : field.values;

                      if (name.includes('email')) {
                        leadData.email = val;
                      } else if (name.includes('phone') || name.includes('telephone') || name.includes('tel')) {
                        leadData.phone = val;
                      } else if (name.includes('company') || name.includes('entreprise') || name.includes('societe') || name.includes('denomination')) {
                        leadData.denomination = val;
                      } else if (name.includes('full_name') || name.includes('nom_complet')) {
                        const parts = (val || '').trim().split(' ');
                        leadData.prenom = parts[0] || '';
                        leadData.nom = parts.slice(1).join(' ') || '';
                      } else if (name.includes('first_name') || name.includes('prenom')) {
                        leadData.prenom = val;
                      } else if (name.includes('last_name') || name.includes('nom')) {
                        leadData.nom = val;
                      } else if (name.includes('city') || name.includes('ville') || name.includes('wilaya')) {
                        leadData.wilaya = val;
                      } else if (name.includes('pack') || name.includes('offre')) {
                        leadData.pack = val;
                      } else if (name.includes('job') || name.includes('fonction') || name.includes('poste')) {
                        leadData.fonction = val;
                      } else if (name.includes('sector') || name.includes('secteur')) {
                        leadData.secteur_activite = val;
                      } else if (name.includes('message')) {
                        leadData.message = val;
                      }
                    });
                  } else {
                    console.warn('[Meta Webhook] Failed to fetch lead details from Graph API:', await graphRes.text());
                  }
                } catch (fetchErr) {
                  console.error('[Meta Webhook] Error retrieving lead from Graph API:', fetchErr);
                }
              }

              // Fallbacks
              leadData.denomination = leadData.denomination || leadData.companyName || `${leadData.nom || 'Entreprise'} ${leadData.prenom || ''}`.trim() || 'Exposant Ads Meta';
              leadData.pack = leadData.pack || 'Pack Connect';

              // Write directly to Firebase RTDB (/exhibitors)
              const writeUrl = `${RTDB_BASE_URL}/exhibitors.json`;
              const dbRes = await fetch(writeUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(leadData)
              });

              if (dbRes.ok) {
                const dbJson = await dbRes.json();
                console.log('[Meta Webhook] Lead saved to Firebase RTDB with key:', dbJson?.name);

                // Notify colloqueculturcom@gmail.com + chafaaamine9@gmail.com for new Meta exposant lead
                try {
                  const notifyPayload = {
                    id: dbJson?.name || `META-${leadgenId}`,
                    type: 'exhibitor',
                    denomination: leadData.denomination,
                    company: leadData.denomination,
                    nom: leadData.nom || '',
                    prenom: leadData.prenom || '',
                    email: leadData.email || '',
                    phone: leadData.phone || '',
                    wilaya: leadData.wilaya || '',
                    fonction: leadData.fonction || '',
                    secteur_activite: leadData.secteur_activite || '',
                    pack: leadData.pack || 'Pack Connect',
                    message: leadData.message || '',
                    source: 'facebook_instant_form',
                    admin_recipients: ['colloqueculturcom@gmail.com', 'chafaaamine9@gmail.com'],
                    extra_admin_emails: ['colloqueculturcom@gmail.com', 'chafaaamine9@gmail.com']
                  };
                  await fetch('http://api.algeriajobsummit.com/send_email.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(notifyPayload),
                    signal: AbortSignal.timeout(4000)
                  });
                } catch (mailErr) {
                  console.warn('[Meta Webhook] Failed to dispatch notification email:', mailErr.message);
                }
              } else {
                console.error('[Meta Webhook] Firebase write failed:', await dbRes.text());
              }
            }
          }
        }

        // Meta requires a 200 OK fast response
        return res.status(200).send('EVENT_RECEIVED');
      }

      return res.status(200).send('OK');

    } catch (err) {
      console.error('[Meta Webhook] Error processing event:', err);
      // Return 200 so Meta doesn't continuously retry on parsing errors
      return res.status(200).json({ success: false, error: err.message });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}

