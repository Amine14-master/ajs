<?php
/**
 * Email-safe badge HTML inspired by vertical event badges (header band + white hero + footer chip).
 * Brand: Algeria Job Summit — #21409a, accent #ED952B.
 */

declare(strict_types=1);

function ajs_mail_e(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * @param array{
 *   base_url: string,
 *   role_letter: string,
 *   role_label: string,
 *   hero_title: string,
 *   hero_subtitle?: string,
 *   code_line?: string,
 *   detail_rows?: list<array{label:string,value:string}>,
 *   qr_url?: ?string,
 *   qr_cid?: ?string,
 * } $opts
 */
function ajs_mail_build_registration_badge_html(array $opts): string
{
    $baseUrl = rtrim($opts['base_url'] ?? '', '/');
    $logoUrl = $baseUrl . '/assets/images/logo.png';

    $letter  = ajs_mail_e(mb_substr($opts['role_letter'] ?? 'V', 0, 1));
    $roleLbl = ajs_mail_e($opts['role_label'] ?? '');
    $hero    = ajs_mail_e($opts['hero_title'] ?? '');
    $sub     = isset($opts['hero_subtitle']) ? ajs_mail_e((string) $opts['hero_subtitle']) : '';
    $codeLn  = isset($opts['code_line']) ? ajs_mail_e((string) $opts['code_line']) : '';
    $rows    = $opts['detail_rows'] ?? [];
    $qrUrl   = $opts['qr_url'] ?? null;
    $qrCid   = isset($opts['qr_cid']) ? trim((string) $opts['qr_cid']) : '';

    $year = ajs_mail_e(date('Y'));

    $detailHtml = '';
    foreach ($rows as $row) {
        $lk = ajs_mail_e($row['label'] ?? '');
        $lv = ajs_mail_e($row['value'] ?? '');
        if ($lk === '' && $lv === '') {
            continue;
        }
        $detailHtml .= '<tr>'
            . '<td style="padding:8px 0 8px 0;font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid #e8edf5;width:40%;">' . $lk . '</td>'
            . '<td style="padding:8px 0 8px 12px;font-size:13px;font-weight:600;color:#0f172a;border-bottom:1px solid #e8edf5;">' . $lv . '</td>'
            . '</tr>';
    }

    $qrBlock = '';
    $qrSrc   = '';
    if ($qrCid !== '') {
        $qrSrc = 'cid:' . $qrCid;
    } elseif ($qrUrl) {
        $qrSrc = $qrUrl;
    }
    if ($qrSrc !== '') {
        $qu = ajs_mail_e($qrSrc);
        $qrBlock = '
          <tr>
            <td style="padding:0 22px 18px 22px;background:#ffffff;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px dashed #c7d4ef;border-radius:12px;background:#fafbff;">
                <tr>
                  <td style="padding:16px;text-align:center;">
                    <img src="' . $qu . '" alt="QR Code badge" width="160" height="160" style="display:inline-block;border-radius:8px;border:2px solid #e2e8f0;width:160px;height:160px;">
                    <div style="font-size:10px;color:#94a3b8;margin-top:8px;line-height:1.45;">Scannez à l’entrée · badge vérifié</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>';
    }

    $codeBlock = '';
    if ($codeLn !== '') {
        $codeBlock = '
          <tr>
            <td align="center" style="padding:0 22px 8px 22px;background:#ffffff;">
              <div style="font-size:11px;font-weight:700;color:#21409a;letter-spacing:.2em;text-transform:uppercase;">Code</div>
              <div style="font-family:Consolas,Monaco,monospace;font-size:17px;font-weight:800;color:#21409a;letter-spacing:.05em;">' . $codeLn . '</div>
            </td>
          </tr>';
    }

    $heroSubHtml = $sub !== '' ? '<div style="font-size:15px;font-weight:600;color:#475569;margin-top:6px;">' . $sub . '</div>' : '';

    return '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"></head><body style="margin:0;padding:0;background:#e2e8f0;">'
        . '<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#dbe4f0;padding:32px 12px;"><tr><td align="center">'

        /* Lanyard */
        . '<table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:2px;"><tr><td align="center">'
        . '<div style="width:22px;height:7px;border:2px solid #21409a;border-radius:6px 6px 0 0;border-bottom:none;background:#1e3a8a;"></div></td></tr>'
        . '<tr><td align="center"><div style="width:3px;height:36px;background:linear-gradient(180deg,#21409a,#ED952B);border-radius:2px;"></div></td></tr></table>'

        /* Card */
        . '<table width="340" cellpadding="0" cellspacing="0" border="0" style="max-width:340px;width:100%;border-radius:18px;overflow:hidden;'
        . 'box-shadow:0 24px 48px rgba(15,23,42,0.18),0 0 0 1px rgba(255,255,255,0.6);background:#ffffff;">'

        /* Hole */
        . '<tr><td align="center" style="background:#21409a;padding:10px 0 0 0;">'
        . '<div style="width:20px;height:20px;background:#e8edf5;border-radius:50%;border:2px solid rgba(255,255,255,0.35);margin:0 auto;"></div></td></tr>'

        /* Header band */
        . '<tr><td style="background:linear-gradient(135deg,#21409a 0%,#1a3578 50%,#163066 100%);padding:14px 20px 18px 20px;">'
        . '<table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
        . '<td style="vertical-align:middle;" width="52">'
        . '<img src="' . ajs_mail_e($logoUrl) . '" alt="AJS" width="48" height="48" style="display:block;border-radius:10px;background:#fff;padding:4px;">'
        . '</td>'
        . '<td style="vertical-align:middle;text-align:right;padding-left:8px;">'
        . '<div style="font-family:Segoe UI,Arial,sans-serif;font-weight:800;font-size:15px;color:#ffffff;letter-spacing:.04em;line-height:1.2;">ALGERIA JOB<br>SUMMIT</div>'
        . '<div style="font-size:11px;font-weight:600;color:rgba(255,255,255,0.75);margin-top:4px;letter-spacing:.25em;">' . $year . '</div>'
        . '</td></tr></table></td></tr>'

        /* Accent strip */
        . '<tr><td style="background:#ED952B;padding:6px 0;text-align:center;font-family:Arial,sans-serif;font-size:11px;font-weight:800;letter-spacing:.14em;color:#1a1006;text-transform:uppercase;">'
        . '◆ ' . $roleLbl . ' ◆</td></tr>'

        /* Hero (name / company) */
        . '<tr><td align="center" style="padding:26px 22px 14px 22px;background:#ffffff;">'
        . '<div style="font-family:Segoe UI,Arial,sans-serif;font-weight:900;font-size:34px;line-height:1.05;color:#0f172a;letter-spacing:-0.02em;">' . $hero . '</div>'
        . $heroSubHtml
        . '</td></tr>'

        . $codeBlock

        /* Details */
        . ($detailHtml !== '' ? '<tr><td style="padding:0 22px 8px 22px;background:#ffffff;"><table width="100%" cellpadding="0" cellspacing="0" border="0">' . $detailHtml . '</table></td></tr>' : '')

        . $qrBlock

        /* Footer row: circle + pill + bar */
        . '<tr><td style="padding:14px 20px 20px 20px;background:#ffffff;">'
        . '<table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
        . '<td style="vertical-align:middle;width:44px;">'
        . '<div style="width:40px;height:40px;background:#21409a;border-radius:50%;text-align:center;line-height:40px;font-family:Arial,sans-serif;font-weight:900;font-size:18px;color:#ffffff;">' . $letter . '</div>'
        . '</td>'
        . '<td style="vertical-align:middle;text-align:right;padding-left:12px;">'
        . '<span style="display:inline-block;background:rgba(33,64,154,0.10);border:1px solid rgba(33,64,154,0.2);color:#21409a;font-size:11px;font-weight:800;letter-spacing:.04em;padding:8px 14px;border-radius:999px;">Algeria Job Summit · 2026</span>'
        . '</td></tr></table>'
        . '<div style="height:3px;background:linear-gradient(90deg,#21409a,#ED952B);border-radius:2px;margin-top:14px;"></div>'
        . '</td></tr>'

        . '</table>'

        . '<p style="font-family:Arial,sans-serif;font-size:11px;color:#64748b;max-width:320px;margin:18px auto 0;text-align:center;line-height:1.5;">'
        . 'Message automatique · Algeria Job Summit<br>© ' . $year . '</p>'

        . '</td></tr></table></body></html>';
}

/**
 * Admin digest HTML for a new visitor.
 */
function ajs_mail_admin_visitor_summary_html(
    string $nom,
    string $prenom,
    string $email,
    string $fonction,
    string $wilaya,
    string $visitor_code
): string {
    $rows = [
        ['Nom', $nom . ' ' . $prenom],
        ['Email', $email],
        ['Fonction', $fonction],
        ['Wilaya', $wilaya],
        ['Code', $visitor_code],
    ];
    $body = '<table style="width:100%;border-collapse:collapse;font-size:14px;">';
    foreach ($rows as $r) {
        $body .= '<tr><td style="padding:8px;font-weight:bold;color:#334155;width:35%;">' . ajs_mail_e($r[0]) . '</td>'
            . '<td style="padding:8px;">' . ajs_mail_e($r[1]) . '</td></tr>';
    }
    $body .= '</table>';

    return '<div style="font-family:Arial,sans-serif;background:#f1f5f9;padding:24px;"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:24px;border:1px solid #e2e8f0;">'
        . '<h1 style="margin:0 0 16px;font-size:18px;color:#21409a;">Nouvelle inscription · Visiteur</h1>' . $body
        . '</div></div>';
}

/**
 * Admin digest for exposant / partenaire (same table style as legacy send_email).
 */
function ajs_mail_admin_exposant_summary_html(
    string $type_label,
    string $exposant_code,
    string $nom,
    string $prenom,
    string $email,
    string $telephone,
    string $denomination,
    string $fonction,
    string $wilaya,
    string $entreprise_nom,
    string $secteur_activite,
    string $pack,
    string $message
): string {
    $rows = [
        ['Type', $type_label],
        ['Code', $exposant_code],
        ['Nom complet', $nom . ' ' . $prenom],
        ['Email', $email],
        ['Téléphone', $telephone],
        ['Dénomination', $denomination],
        ['Entreprise', $entreprise_nom],
        ['Fonction', $fonction],
        ['Wilaya', $wilaya],
        ['Secteur', $secteur_activite],
        ['Pack', $pack],
        ['Message', $message !== '' ? $message : '—'],
    ];
    $body = '<table style="width:100%;border-collapse:collapse;font-size:14px;">';
    foreach ($rows as $r) {
        $body .= '<tr style="background:#fafafa;"><td style="padding:8px;font-weight:bold;color:#334155;width:32%;">' . ajs_mail_e($r[0]) . '</td>'
            . '<td style="padding:8px;">' . ajs_mail_e($r[1]) . '</td></tr>';
    }
    $body .= '</table>';

    return '<div style="font-family:Arial,sans-serif;background:#f1f5f9;padding:24px;"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;padding:24px;border:1px solid #e2e8f0;">'
        . '<h1 style="margin:0 0 16px;font-size:18px;color:#21409a;">Nouvelle inscription · ' . ajs_mail_e($type_label) . '</h1>' . $body
        . '</div></div>';
}

/** Remote QR image URL for any string (exposant code, etc.). */
function ajs_mail_remote_qr_image_url(string $payload): string
{
    return 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&ecc=M&color=21409a&data=' . rawurlencode($payload);
}
