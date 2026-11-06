import crypto from 'crypto';

/**
 * Serverless API Route for Vercel / Node.js
 * Meta Conversions API (CAPI) Endpoint
 * 
 * Securely dispatches server-side conversion events to Meta Graph API.
 * Reads META_PIXEL_ID and META_CAPI_ACCESS_TOKEN from server-side environment variables.
 * Never exposes META_CAPI_ACCESS_TOKEN to client-side code.
 */

// Helper to hash a normalized string with SHA-256
function sha256(value) {
  if (!value || typeof value !== 'string') return null;
  const cleaned = value.trim().toLowerCase();
  if (!cleaned) return null;
  // If already SHA-256 (64 hex characters), don't double hash
  if (/^[a-f0-9]{64}$/i.test(cleaned)) {
    return cleaned.toLowerCase();
  }
  return crypto.createHash('sha256').update(cleaned).digest('hex');
}

// Normalize phone number (especially Algerian numbers e.g. 0555123456 -> 213555123456)
function normalizeAndHashPhone(phone) {
  if (!phone || typeof phone !== 'string') return null;
  const cleaned = phone.trim();
  if (!cleaned) return null;
  if (/^[a-f0-9]{64}$/i.test(cleaned)) {
    return cleaned.toLowerCase();
  }
  
  let digits = cleaned.replace(/\D/g, '');
  if (!digits) return null;

  // Handle Algerian mobile/landline formats
  if (digits.startsWith('0') && digits.length === 10) {
    digits = '213' + digits.slice(1);
  } else if (!digits.startsWith('213') && digits.length === 9) {
    digits = '213' + digits;
  }

  return crypto.createHash('sha256').update(digits).digest('hex');
}

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed. Use POST.' });
  }

  try {
    const pixelId = process.env.META_PIXEL_ID || '2218440338719998';
    const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
    const envTestCode = process.env.META_TEST_EVENT_CODE;

    const {
      eventName,
      eventId,
      eventSourceUrl,
      customData = {},
      userData = {},
      testEventCode
    } = req.body || {};

    if (!eventName) {
      return res.status(400).json({ success: false, message: 'Missing required field: eventName' });
    }

    // Extract client IP (handle proxies & Vercel forwarded headers)
    const clientIp = (
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.headers['x-real-ip'] ||
      req.socket?.remoteAddress ||
      ''
    );

    // Extract client user agent
    const clientUserAgent = req.headers['user-agent'] || userData.clientUserAgent || '';

    // Prepare hashed user data following Meta specifications
    const formattedUserData = {
      client_ip_address: clientIp,
      client_user_agent: clientUserAgent
    };

    if (userData.email) {
      const emHash = sha256(userData.email);
      if (emHash) formattedUserData.em = [emHash];
    }

    if (userData.phone) {
      const phHash = normalizeAndHashPhone(userData.phone);
      if (phHash) formattedUserData.ph = [phHash];
    }

    if (userData.firstName) {
      const fnHash = sha256(userData.firstName);
      if (fnHash) formattedUserData.fn = [fnHash];
    }

    if (userData.lastName) {
      const lnHash = sha256(userData.lastName);
      if (lnHash) formattedUserData.ln = [lnHash];
    }

    if (userData.city) {
      const ctHash = sha256(userData.city);
      if (ctHash) formattedUserData.ct = [ctHash];
    }

    // Country default to Algeria (dz)
    const countryVal = userData.country || 'dz';
    const countryHash = sha256(countryVal);
    if (countryHash) formattedUserData.country = [countryHash];

    // Click ID & Browser Pixel Cookie (fbc & fbp) for accurate deduplication & match quality
    if (userData.fbp) {
      formattedUserData.fbp = userData.fbp;
    }
    if (userData.fbc) {
      formattedUserData.fbc = userData.fbc;
    }

    // Format custom event parameters
    const formattedCustomData = { ...customData };

    // Format event object according to Meta CAPI specification
    const currentUnixTime = Math.floor(Date.now() / 1000);
    const eventPayload = {
      event_name: eventName,
      event_time: currentUnixTime,
      event_id: eventId || `${eventName.toLowerCase()}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      event_source_url: eventSourceUrl || req.headers['referer'] || 'https://algeriajobsummit.com/',
      action_source: 'website',
      user_data: formattedUserData,
      custom_data: formattedCustomData
    };

    const requestPayload = {
      data: [eventPayload]
    };

    // Forward test_event_code if supplied via body or server env (for Events Manager Test Events)
    const effectiveTestCode = testEventCode || envTestCode;
    if (effectiveTestCode) {
      requestPayload.test_event_code = effectiveTestCode;
    }

    // If access token is not configured in environment, return simulated response
    if (!accessToken) {
      console.warn('[Meta CAPI] Server environment variable META_CAPI_ACCESS_TOKEN is not configured.');
      return res.status(200).json({
        success: true,
        warning: 'META_CAPI_ACCESS_TOKEN not configured in environment. Event logged.',
        eventId: eventPayload.event_id,
        simulated: true
      });
    }

    // Send server-side event to Meta Graph API
    const metaGraphUrl = `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`;
    const response = await fetch(metaGraphUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestPayload)
    });

    const metaResponse = await response.json();

    if (!response.ok) {
      console.error('[Meta CAPI] Graph API Error:', metaResponse);
      return res.status(response.status).json({
        success: false,
        eventId: eventPayload.event_id,
        error: metaResponse.error?.message || 'Meta CAPI request failed'
      });
    }

    return res.status(200).json({
      success: true,
      events_received: metaResponse.events_received,
      fbtrace_id: metaResponse.fbtrace_id,
      eventId: eventPayload.event_id,
      deduplication_ready: true
    });

  } catch (err) {
    console.error('[Meta CAPI] Internal Handler Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to process Meta CAPI event',
      error: err.message
    });
  }
}

