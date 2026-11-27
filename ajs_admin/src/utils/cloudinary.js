/**
 * Cloudinary Upload & Optimization Utility
 */

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dbzkhhtwx';
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'algeriajs';

/**
 * Upload an image file (or base64 data URL) to Cloudinary using unsigned upload preset
 * @param {File|Blob|string} fileOrDataUrl 
 * @param {string} folder - target folder in Cloudinary
 * @returns {Promise<{ url: string, publicId: string, secure_url: string }>}
 */
export async function uploadToCloudinary(fileOrDataUrl, folder = 'ajs/exposants') {
  if (!fileOrDataUrl) throw new Error('Aucun fichier fourni');

  const formData = new FormData();
  formData.append('file', fileOrDataUrl);
  formData.append('upload_preset', UPLOAD_PRESET);
  if (folder) {
    formData.append('folder', folder);
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

  const response = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    console.error('Cloudinary upload error:', data);
    throw new Error(data?.error?.message || 'Échec du téléversement vers Cloudinary');
  }

  return {
    url: data.secure_url || data.url,
    secure_url: data.secure_url || data.url,
    publicId: data.public_id,
    width: data.width,
    height: data.height,
    format: data.format,
  };
}

/**
 * Helper to generate responsive optimized Cloudinary image URLs
 */
export function getOptimizedCloudinaryUrl(url, { width = 400, height = null, quality = 'auto' } = {}) {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('res.cloudinary.com')) return url;

  const transforms = [`f_auto`, `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (height) transforms.push(`h_${height}`);
  transforms.push('c_limit');

  const transformStr = transforms.join(',');
  return url.replace('/upload/', `/upload/${transformStr}/`);
}

