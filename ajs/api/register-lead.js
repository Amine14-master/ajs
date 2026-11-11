/**
 * Serverless API Route for Vercel / Node.js
 * Guaranteed Resilient Registration Endpoint for AJS
 * 
 * Writes directly to Firebase Realtime Database via HTTPS REST.
 * Bypasses WebSocket drops, in-app browser restrictions (Facebook/Instagram WebView),
 * and network timeouts.
 */

const RTDB_BASE_URL = 'https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app';

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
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
    const { type = 'exhibitor', data = {}, source = 'direct', id: providedId } = req.body || {};

    let collection = 'exhibitors';
    if (type === 'sponsor') collection = 'sponsors';
    else if (type === 'visitor' || type === 'visiteur') collection = 'visitors';
    else if (type === 'speaker' || type === 'intervenant') collection = 'speakers';

    const payload = {
      ...data,
      status: data.status || 'pending',
      source: source || data.source || 'direct',
      createdAt: data.createdAt || Date.now()
    };

    let targetUrl;
    let method = 'POST';

    // If an ID was provided (e.g. from client push), update that specific node via PUT
    if (providedId) {
      targetUrl = `${RTDB_BASE_URL}/${collection}/${providedId}.json`;
      method = 'PUT';
    } else {
      targetUrl = `${RTDB_BASE_URL}/${collection}.json`;
      method = 'POST';
    }

    const response = await fetch(targetUrl, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('[Register Lead API] RTDB write error:', errText);
      return res.status(response.status).json({
        success: false,
        message: 'Failed to write to Firebase Realtime Database',
        error: errText
      });
    }

    const result = await response.json();
    const generatedKey = providedId || result?.name || `DOC${Date.now()}`;

    return res.status(200).json({
      success: true,
      key: generatedKey,
      collection,
      message: 'Lead registered successfully in Firebase RTDB'
    });

  } catch (error) {
    console.error('[Register Lead API] Exception:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error registering lead',
      error: error.message
    });
  }
}

