import QRCode from 'qrcode';
import { jsPDF } from 'jspdf';

function normalizeLogoUrl(rawUrl) {
  if (!rawUrl) return '';
  const trimmed = String(rawUrl).trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  if (trimmed.startsWith('/')) {
    return `https://algeriajobsummit.com${trimmed}`;
  }
  return trimmed;
}

function getInitials(name) {
  const words = String(name || 'EX')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'EX';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}

async function loadCorsSafeImage(rawUrl) {
  const url = normalizeLogoUrl(rawUrl);
  if (!url) return null;

  if (url.startsWith('data:')) {
    try {
      return await loadImageElement(url);
    } catch {
      return null;
    }
  }

  try {
    const res = await fetch(url, { mode: 'cors', cache: 'force-cache' });
    if (res.ok) {
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      try {
        return await loadImageElement(objUrl);
      } finally {
        setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
      }
    }
  } catch {
    // Fallback below
  }

  try {
    return await loadImageElement(url);
  } catch {
    return null;
  }
}

function drawImageContained(ctx, img, boxX, boxY, boxW, boxH) {
  const ratio = Math.min(boxW / img.width, boxH / img.height);
  const w = img.width * ratio;
  const h = img.height * ratio;
  const x = boxX + (boxW - w) / 2;
  const y = boxY + (boxH - h) / 2;
  ctx.drawImage(img, x, y, w, h);
}

function isInsideFinder(row, col, count) {
  const inTopLeft = row < 7 && col < 7;
  const inTopRight = row < 7 && col >= count - 7;
  const inBottomLeft = row >= count - 7 && col < 7;
  return inTopLeft || inTopRight || inBottomLeft;
}

function drawFinderPattern(ctx, x, y, cellSize, color) {
  // Outer 7x7 rounded square
  ctx.fillStyle = color;
  drawRoundedRect(ctx, x, y, cellSize * 7, cellSize * 7, cellSize * 1.4);
  ctx.fill();

  // Middle 5x5 white square
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, x + cellSize, y + cellSize, cellSize * 5, cellSize * 5, cellSize * 0.9);
  ctx.fill();

  // Inner 3x3 rounded square
  ctx.fillStyle = color;
  drawRoundedRect(ctx, x + cellSize * 2, y + cellSize * 2, cellSize * 3, cellSize * 3, cellSize * 0.6);
  ctx.fill();
}

function drawStyledQrMatrix(ctx, qrUrl, x, y, size, centerLogoImg, companyName, showCenterLogo) {
  const qr = QRCode.create(qrUrl, { errorCorrectionLevel: 'H' });
  const count = qr.modules.size;
  const data = qr.modules.data;
  const cellSize = size / count;

  // White background quiet zone
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x, y, size, size);

  // Draw data modules
  ctx.fillStyle = '#0F172A';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (isInsideFinder(row, col, count)) continue;
      if (data[row * count + col]) {
        const mx = x + col * cellSize;
        const my = y + row * cellSize;
        drawRoundedRect(ctx, mx + cellSize * 0.04, my + cellSize * 0.04, cellSize * 0.92, cellSize * 0.92, cellSize * 0.22);
        ctx.fill();
      }
    }
  }

  // Branded finder eyes
  drawFinderPattern(ctx, x, y, cellSize, '#123F78');
  drawFinderPattern(ctx, x + (count - 7) * cellSize, y, cellSize, '#123F78');
  drawFinderPattern(ctx, x, y + (count - 7) * cellSize, cellSize, '#123F78');

  // Optional centered mini logo badge (safe under Level H 30% error correction)
  if (showCenterLogo) {
    const badgeSize = Math.round(size * 0.175);
    const bx = x + (size - badgeSize) / 2;
    const by = y + (size - badgeSize) / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(18, 63, 120, 0.14)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, bx - 8, by - 8, badgeSize + 16, badgeSize + 16, 20);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = '#123F78';
    ctx.lineWidth = 3.5;
    drawRoundedRect(ctx, bx - 2, by - 2, badgeSize + 4, badgeSize + 4, 15);
    ctx.stroke();

    if (centerLogoImg) {
      ctx.save();
      drawRoundedRect(ctx, bx + 4, by + 4, badgeSize - 8, badgeSize - 8, 11);
      ctx.clip();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(bx + 4, by + 4, badgeSize - 8, badgeSize - 8);
      drawImageContained(ctx, centerLogoImg, bx + 8, by + 8, badgeSize - 16, badgeSize - 16);
      ctx.restore();
    } else {
      ctx.fillStyle = '#123F78';
      drawRoundedRect(ctx, bx + 4, by + 4, badgeSize - 8, badgeSize - 8, 11);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${Math.round(badgeSize * 0.36)}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(getInitials(companyName), x + size / 2, y + size / 2 + 2);
    }
  }
}

function wrapText(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text || '').trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current) lines.push(current);

  if (lines.length > maxLines) lines.length = maxLines;
  if (words.join(' ').length > lines.join(' ').length && lines.length > 0) {
    let last = lines[lines.length - 1];
    while (last.length > 3 && ctx.measureText(`${last}...`).width > maxWidth) {
      last = last.slice(0, -1);
    }
    lines[lines.length - 1] = `${last}...`;
  }
  return lines;
}

function drawCornerBrackets(ctx, x, y, w, h, len = 42, lw = 7) {
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Top-left (Navy)
  ctx.strokeStyle = '#123F78';
  ctx.beginPath();
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y + 18);
  ctx.quadraticCurveTo(x, y, x + 18, y);
  ctx.lineTo(x + len, y);
  ctx.stroke();

  // Top-right (Teal)
  ctx.strokeStyle = '#20B6B2';
  ctx.beginPath();
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w - 18, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + 18);
  ctx.lineTo(x + w, y + len);
  ctx.stroke();

  // Bottom-left (Teal)
  ctx.strokeStyle = '#20B6B2';
  ctx.beginPath();
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h - 18);
  ctx.quadraticCurveTo(x, y + h, x + 18, y + h);
  ctx.lineTo(x + len, y + h);
  ctx.stroke();

  // Bottom-right (Orange)
  ctx.strokeStyle = '#F5A126';
  ctx.beginPath();
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w - 18, y + h);
  ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 18);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
}

export async function generateQrCardDataUrl({
  qrUrl,
  companyName = 'Exposant',
  logoUrl = '',
  slug = 'exposant',
  format = 'poster',
  showCenterLogo = true,
}) {
  const logoImg = await loadCorsSafeImage(logoUrl);
  const isSquare = format === 'square';

  const width = isSquare ? 1080 : 1200;
  const height = isSquare ? 1080 : 1500;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#F8FAFC');
  bgGrad.addColorStop(0.5, '#EFF6FF');
  bgGrad.addColorStop(1, '#ECFEFF');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft decorative orbs
  ctx.fillStyle = 'rgba(32, 182, 178, 0.12)';
  ctx.beginPath();
  ctx.arc(width * 0.9, height * 0.08, isSquare ? 220 : 280, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(245, 161, 38, 0.11)';
  ctx.beginPath();
  ctx.arc(width * 0.08, height * 0.92, isSquare ? 190 : 250, 0, Math.PI * 2);
  ctx.fill();

  // Main white card
  const pad = isSquare ? 44 : 60;
  const cardX = pad;
  const cardY = isSquare ? 44 : 50;
  const cardW = width - pad * 2;
  const cardH = height - (isSquare ? 88 : 100);

  ctx.save();
  ctx.shadowColor = 'rgba(18, 63, 120, 0.12)';
  ctx.shadowBlur = 45;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 44);
  ctx.fill();
  ctx.restore();

  // Top tricolor accent bar clipped to card
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 44);
  ctx.clip();
  const barGrad = ctx.createLinearGradient(cardX, 0, cardX + cardW, 0);
  barGrad.addColorStop(0, '#123F78');
  barGrad.addColorStop(0.55, '#20B6B2');
  barGrad.addColorStop(1, '#F5A126');
  ctx.fillStyle = barGrad;
  ctx.fillRect(cardX, cardY, cardW, isSquare ? 14 : 18);
  ctx.restore();

  ctx.strokeStyle = 'rgba(18, 63, 120, 0.08)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 44);
  ctx.stroke();

  if (isSquare) {
    // Top Exposant Logo Box
    if (logoImg) {
      drawImageContained(ctx, logoImg, width / 2 - 210, cardY + 38, 420, 125);
    } else {
      ctx.fillStyle = '#123F78';
      drawRoundedRect(ctx, width / 2 - 58, cardY + 46, 116, 116, 26);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 44px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(getInitials(companyName), width / 2, cardY + 106);
    }

    // Center QR frame
    const frameSize = 620;
    const frameX = (width - frameSize) / 2;
    const frameY = cardY + 188;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 32);
    ctx.fill();
    ctx.stroke();
    drawCornerBrackets(ctx, frameX - 10, frameY - 10, frameSize + 20, frameSize + 20, 38, 6);

    drawStyledQrMatrix(ctx, qrUrl, frameX + 36, frameY + 36, frameSize - 72, logoImg, companyName, showCenterLogo);

    // Company Name & CTA
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 36px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lines = wrapText(ctx, companyName, cardW - 120, 1);
    ctx.fillText(lines[0] || companyName, width / 2, frameY + frameSize + 58);

    ctx.fillStyle = '#123F78';
    ctx.font = '700 24px Inter, sans-serif';
    ctx.fillText('Scannez pour déposer votre CV (PDF)', width / 2, frameY + frameSize + 108);

    ctx.fillStyle = '#64748B';
    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillText(`cvsubmit.algeriajobsummit.com/scan/${slug}`, width / 2, frameY + frameSize + 148);

    return canvas.toDataURL('image/png', 1.0);
  }

  // POSTER FORMAT (1200 x 1500)
  // Top Exposant Logo Showcase
  const logoBoxW = 480;
  const logoBoxH = 165;
  const logoBoxX = (width - logoBoxW) / 2;
  const logoBoxY = cardY + 55;

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, logoBoxX, logoBoxY, logoBoxW, logoBoxH, 28);
  ctx.fill();
  ctx.stroke();

  if (logoImg) {
    drawImageContained(ctx, logoImg, logoBoxX + 26, logoBoxY + 18, logoBoxW - 52, logoBoxH - 36);
  } else {
    ctx.fillStyle = '#123F78';
    drawRoundedRect(ctx, width / 2 - 58, logoBoxY + 25, 116, 116, 28);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 46px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(getInitials(companyName), width / 2, logoBoxY + 85);
  }

  // Company Name
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 44px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  const nameLines = wrapText(ctx, companyName, cardW - 130, 2);
  let textY = logoBoxY + logoBoxH + 28;
  nameLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, textY + idx * 52);
  });

  // Subtitle pill
  const pillY = textY + nameLines.length * 52 + 16;
  const pillText = 'ESPACE RECRUTEMENT & DÉPÔT DE CV';
  ctx.font = '800 20px Inter, sans-serif';
  const pillW = Math.min(cardW - 120, ctx.measureText(pillText).width + 64);
  ctx.fillStyle = 'rgba(32, 182, 178, 0.12)';
  drawRoundedRect(ctx, (width - pillW) / 2, pillY, pillW, 46, 999);
  ctx.fill();
  ctx.fillStyle = '#0F766E';
  ctx.textBaseline = 'middle';
  ctx.fillText(pillText, width / 2, pillY + 24);

  // Dead-center QR frame
  const qrFrameSize = 650;
  const qrFrameX = (width - qrFrameSize) / 2;
  const qrFrameY = Math.max(pillY + 76, 445);

  ctx.save();
  ctx.shadowColor = 'rgba(18, 63, 120, 0.08)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, qrFrameX, qrFrameY, qrFrameSize, qrFrameSize, 36);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, qrFrameX, qrFrameY, qrFrameSize, qrFrameSize, 36);
  ctx.stroke();

  drawCornerBrackets(ctx, qrFrameX - 12, qrFrameY - 12, qrFrameSize + 24, qrFrameSize + 24, 46, 7);

  drawStyledQrMatrix(
    ctx,
    qrUrl,
    qrFrameX + 42,
    qrFrameY + 42,
    qrFrameSize - 84,
    logoImg,
    companyName,
    showCenterLogo
  );

  // Bottom CTA pill
  const ctaY = qrFrameY + qrFrameSize + 52;
  const ctaW = 780;
  const ctaH = 84;
  const ctaGrad = ctx.createLinearGradient((width - ctaW) / 2, ctaY, (width + ctaW) / 2, ctaY);
  ctaGrad.addColorStop(0, '#123F78');
  ctaGrad.addColorStop(1, '#0C58CB');
  ctx.fillStyle = ctaGrad;
  drawRoundedRect(ctx, (width - ctaW) / 2, ctaY, ctaW, ctaH, 999);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 30px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SCANNEZ POUR DÉPOSER VOTRE CV (PDF)', width / 2, ctaY + ctaH / 2 + 1);

  // Direct link & footer branding
  ctx.fillStyle = '#475569';
  ctx.font = '600 24px Inter, sans-serif';
  ctx.fillText(`cvsubmit.algeriajobsummit.com/scan/${slug}`, width / 2, ctaY + ctaH + 46);

  ctx.fillStyle = '#123F78';
  ctx.font = '900 24px Inter, sans-serif';
  ctx.fillText('ALGERIA JOB SUMMIT  •  OFFICIEL', width / 2, cardY + cardH - 52);

  return canvas.toDataURL('image/png', 1.0);
}

export async function downloadQrPng(options) {
  const dataUrl = await generateQrCardDataUrl(options);
  const link = document.createElement('a');
  const suffix = options.format === 'square' ? '_carre' : '';
  link.href = dataUrl;
  link.download = `QR_${options.slug || 'exposant'}${suffix}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return dataUrl;
}

export async function downloadQrPdf(options) {
  const dataUrl = await generateQrCardDataUrl({ ...options, format: 'poster' });
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  // Poster aspect 1200x1500 => 190mm x 237.5mm centered on A4 (210x297mm)
  pdf.addImage(dataUrl, 'PNG', 10, 29.75, 190, 237.5, undefined, 'FAST');
  pdf.save(`QR_${options.slug || 'exposant'}_A4.pdf`);
  return dataUrl;
}
