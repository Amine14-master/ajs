/**
 * Cloudinary Helper & Optimization Utility for AJS
 */

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dbzkhhtwx';
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'algeriajs';

/**
 * Upload an image file or base64 data to Cloudinary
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
    throw new Error(data?.error?.message || 'Échec du téléversement Cloudinary');
  }

  return {
    url: data.secure_url || data.url,
    secure_url: data.secure_url || data.url,
    publicId: data.public_id,
  };
}

/**
 * Returns an optimized Cloudinary URL with auto format and auto quality
 * @param {string} url - Original image URL
 * @param {object} options
 */
export function getOptimizedCloudinaryUrl(url, { width = 400, height = null, quality = 'auto' } = {}) {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('res.cloudinary.com')) return url;

  // If URL already has transformations, don't duplicate
  if (url.includes('/upload/f_auto') || url.includes('/upload/w_')) return url;

  const transforms = ['f_auto', `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (height) transforms.push(`h_${height}`);
  transforms.push('c_limit');

  const transformStr = transforms.join(',');
  return url.replace('/upload/', `/upload/${transformStr}/`);
}

