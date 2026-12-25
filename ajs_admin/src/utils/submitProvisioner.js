import { initializeApp, getApps } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  inMemoryPersistence,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updatePassword,
  signOut,
} from 'firebase/auth';
import { ref, get, update } from 'firebase/database';
import { db, firebaseConfig } from '../firebase';

export const SUBMIT_BASE_URL = (
  import.meta.env.VITE_SUBMIT_URL || 'https://cvsubmit.algeriajobsummit.com'
).replace(/\/$/, '');

export const DELETE_CV_API_URL =
  import.meta.env.VITE_DELETE_CV_API_URL || `${SUBMIT_BASE_URL}/api/delete_cv.php`;

const PROVISIONER_APP_NAME = 'AjsExposantProvisioner';

function getProvisionerAuth() {
  const existing = getApps().find((a) => a.name === PROVISIONER_APP_NAME);
  const secApp = existing || initializeApp(firebaseConfig, PROVISIONER_APP_NAME);
  try {
    return initializeAuth(secApp, { persistence: inMemoryPersistence });
  } catch {
    return getAuth(secApp);
  }
}

export function normalizeUsername(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '')
    .slice(0, 32);
}

export function usernameToLookupKey(cleanUsername) {
  return normalizeUsername(cleanUsername).replace(/\./g, ',dot,');
}

export function buildAuthEmail(cleanUsername, version = 1) {
  const local =
    normalizeUsername(cleanUsername)
      .replace(/\.+/g, '.')
      .replace(/^\.|\.$/g, '') || 'exposant';
  return `${local}.v${version}@exposant.ajs.local`;
}

export function slugifyCompany(name, idSuffix = '') {
  const base = String(name || 'exposant')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  const clean = base || 'exposant';
  return idSuffix ? `${clean}-${String(idSuffix).toLowerCase().replace(/[^a-z0-9]/g, '').slice(-4)}` : clean;
}

export function suggestUsername(companyName, fallbackId = '') {
  const slug = slugifyCompany(companyName).replace(/-/g, '.').replace(/\.+/g, '.');
  if (slug.length >= 3) return normalizeUsername(slug).replace(/^\.|\.$/g, '').slice(0, 24);
  return normalizeUsername(`exp.${fallbackId}`).slice(0, 24) || 'exposant';
}

export function generateStrongPassword(length = 10) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let result = '';
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) {
      result += chars[arr[i] % chars.length];
    }
    return result;
  }
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export function extractCompanyMeta(company) {
  const companyName = String(company.denomination || company.companyName || 'Exposant').trim();
  const sector = String(company.secteur_activite || company.industry || '').trim();
  const logo = String(company.logo || company.logo_url || '').trim();
  const website = String(company.website || '').trim();
  const collection = company.collection || (company.type === 'sponsor' ? 'Sponsor' : 'Exposant');
  return { companyName, sector, logo, website, collection };
}

export async function resolveUniqueSlug(companyName, exposantId, existingSlug = '') {
  if (existingSlug) return existingSlug;
  const candidate = slugifyCompany(companyName);
  const snap = await get(ref(db, `submit_public_exposants/${candidate}`));
  if (!snap.exists() || snap.val()?.exposantId === exposantId) {
    return candidate;
  }
  const withSuffix = slugifyCompany(companyName, exposantId);
  const snap2 = await get(ref(db, `submit_public_exposants/${withSuffix}`));
  if (!snap2.exists() || snap2.val()?.exposantId === exposantId) {
    return withSuffix;
  }
  return `${candidate}-${Date.now().toString(36).slice(-4)}`;
}

export async function provisionExposantAccount(
  company,
  { username, password, slug: customSlug = '', active = true }
) {
  const exposantId = company.id || company.exposantId;
  if (!exposantId) throw new Error('Identifiant exposant manquant.');

  const cleanUsername = normalizeUsername(username);
  if (cleanUsername.length < 3) {
    throw new Error("Le nom d'utilisateur doit contenir au moins 3 caractères (a-z, 0-9, ., _, -).");
  }
  if (!password || password.length < 6) {
    throw new Error('Le mot de passe doit contenir au moins 6 caractères.');
  }

  const lookupKey = usernameToLookupKey(cleanUsername);
  const lookupSnap = await get(ref(db, `submit_login_lookup/${lookupKey}`));
  if (lookupSnap.exists() && lookupSnap.val()?.exposantId !== exposantId) {
    throw new Error("Ce nom d'utilisateur est déjà utilisé par un autre exposant.");
  }

  const vaultSnap = await get(ref(db, `submit_admin_vault/${exposantId}`));
  const existingVault = vaultSnap.exists() ? vaultSnap.val() : null;

  const { companyName, sector, logo, website, collection } = extractCompanyMeta(company);
  const slug = customSlug
    ? slugifyCompany(customSlug)
    : await resolveUniqueSlug(companyName, exposantId, existingVault?.slug || '');

  const slugSnap = await get(ref(db, `submit_public_exposants/${slug}`));
  if (slugSnap.exists() && slugSnap.val()?.exposantId !== exposantId) {
    throw new Error(`Le lien QR "/scan/${slug}" est déjà attribué à un autre exposant.`);
  }

  const secAuth = getProvisionerAuth();
  let version = existingVault?.authVersion || 1;
  let authEmail = buildAuthEmail(cleanUsername, version);
  let uid = '';

  try {
    const canReuseExisting =
      existingVault &&
      existingVault.username === cleanUsername &&
      existingVault.authEmail &&
      existingVault.passwordDisplay;

    if (canReuseExisting) {
      try {
        const cred = await signInWithEmailAndPassword(
          secAuth,
          existingVault.authEmail,
          existingVault.passwordDisplay
        );
        if (password !== existingVault.passwordDisplay) {
          await updatePassword(cred.user, password);
        }
        uid = cred.user.uid;
        authEmail = existingVault.authEmail;
      } catch {
        // Fallback: rotate version and create fresh auth user so password reset always succeeds
        version = (existingVault.authVersion || 1) + 1;
        uid = '';
      }
    }

    if (!uid) {
      if (existingVault && existingVault.username !== cleanUsername) {
        version = 1;
      }
      let created = false;
      for (let attempt = 0; attempt < 6; attempt++) {
        authEmail = buildAuthEmail(cleanUsername, version);
        try {
          const cred = await createUserWithEmailAndPassword(secAuth, authEmail, password);
          uid = cred.user.uid;
          created = true;
          break;
        } catch (err) {
          if (err?.code === 'auth/email-already-in-use') {
            version += 1;
            continue;
          }
          throw err;
        }
      }
      if (!created || !uid) {
        throw new Error('Impossible de créer le compte exposant Firebase Auth.');
      }
    }
  } finally {
    await signOut(secAuth).catch(() => {});
  }

  const now = Date.now();
  const qrUrl = `${SUBMIT_BASE_URL}/scan/${slug}`;
  const updates = {};

  if (existingVault?.slug && existingVault.slug !== slug) {
    updates[`submit_public_exposants/${existingVault.slug}`] = null;
  }
  if (existingVault?.usernameKey && existingVault.usernameKey !== lookupKey) {
    updates[`submit_login_lookup/${existingVault.usernameKey}`] = null;
  }
  if (existingVault?.uid && existingVault.uid !== uid) {
    updates[`submit_exposant_uids/${existingVault.uid}`] = null;
  }

  updates[`submit_public_exposants/${slug}`] = {
    exposantId,
    slug,
    companyName,
    sector,
    logo,
    website,
    active: Boolean(active),
    updatedAt: now,
  };

  updates[`submit_login_lookup/${lookupKey}`] = {
    authEmail,
    exposantId,
    slug,
    username: cleanUsername,
    active: Boolean(active),
    updatedAt: now,
  };

  updates[`submit_exposant_uids/${uid}`] = {
    exposantId,
    slug,
    username: cleanUsername,
    companyName,
    sector,
    logo,
    active: Boolean(active),
    updatedAt: now,
  };

  const vaultRecord = {
    exposantId,
    collection,
    slug,
    companyName,
    sector,
    logo,
    website,
    username: cleanUsername,
    usernameKey: lookupKey,
    passwordDisplay: password,
    authEmail,
    authVersion: version,
    uid,
    qrUrl,
    active: Boolean(active),
    createdAt: existingVault?.createdAt || now,
    updatedAt: now,
  };

  updates[`submit_admin_vault/${exposantId}`] = vaultRecord;

  await update(ref(db), updates);
  return vaultRecord;
}

export async function toggleExposantActive(vaultRecord, nextActive) {
  if (!vaultRecord?.exposantId) return;
  const now = Date.now();
  const flag = Boolean(nextActive);
  const updates = {
    [`submit_admin_vault/${vaultRecord.exposantId}/active`]: flag,
    [`submit_admin_vault/${vaultRecord.exposantId}/updatedAt`]: now,
  };
  if (vaultRecord.slug) {
    updates[`submit_public_exposants/${vaultRecord.slug}/active`] = flag;
    updates[`submit_public_exposants/${vaultRecord.slug}/updatedAt`] = now;
  }
  if (vaultRecord.usernameKey) {
    updates[`submit_login_lookup/${vaultRecord.usernameKey}/active`] = flag;
    updates[`submit_login_lookup/${vaultRecord.usernameKey}/updatedAt`] = now;
  }
  if (vaultRecord.uid) {
    updates[`submit_exposant_uids/${vaultRecord.uid}/active`] = flag;
    updates[`submit_exposant_uids/${vaultRecord.uid}/updatedAt`] = now;
  }
  await update(ref(db), updates);
}

export async function syncExposantProfileToSubmit(company, vaultRecord) {
  if (!vaultRecord?.exposantId) return;
  const { companyName, sector, logo, website } = extractCompanyMeta(company);
  const now = Date.now();
  const updates = {
    [`submit_admin_vault/${vaultRecord.exposantId}/companyName`]: companyName,
    [`submit_admin_vault/${vaultRecord.exposantId}/sector`]: sector,
    [`submit_admin_vault/${vaultRecord.exposantId}/logo`]: logo,
    [`submit_admin_vault/${vaultRecord.exposantId}/website`]: website,
    [`submit_admin_vault/${vaultRecord.exposantId}/updatedAt`]: now,
  };
  if (vaultRecord.slug) {
    updates[`submit_public_exposants/${vaultRecord.slug}/companyName`] = companyName;
    updates[`submit_public_exposants/${vaultRecord.slug}/sector`] = sector;
    updates[`submit_public_exposants/${vaultRecord.slug}/logo`] = logo;
    updates[`submit_public_exposants/${vaultRecord.slug}/website`] = website;
    updates[`submit_public_exposants/${vaultRecord.slug}/updatedAt`] = now;
  }
  if (vaultRecord.uid) {
    updates[`submit_exposant_uids/${vaultRecord.uid}/companyName`] = companyName;
    updates[`submit_exposant_uids/${vaultRecord.uid}/sector`] = sector;
    updates[`submit_exposant_uids/${vaultRecord.uid}/logo`] = logo;
    updates[`submit_exposant_uids/${vaultRecord.uid}/updatedAt`] = now;
  }
  await update(ref(db), updates);
}

export async function deleteCvFileOnServer(fileName) {
  if (!fileName) return;
  try {
    await fetch(DELETE_CV_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName }),
    });
  } catch {
    // Best-effort cleanup on o2switch
  }
}

export function buildCredentialsShareText(vaultRecord) {
  return [
    `Bonjour ${vaultRecord.companyName},`,
    '',
    `Voici vos accès personnels à la plateforme Algeria Job Summit Submit pour consulter les CV reçus via votre code QR :`,
    `• Lien de connexion : ${SUBMIT_BASE_URL}/login`,
    `• Nom d'utilisateur : ${vaultRecord.username}`,
    `• Mot de passe : ${vaultRecord.passwordDisplay}`,
    '',
    `Lien direct de dépôt de CV (QR Code) : ${SUBMIT_BASE_URL}/scan/${vaultRecord.slug}`,
  ].join('\n');
}
