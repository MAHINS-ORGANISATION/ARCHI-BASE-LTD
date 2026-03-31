import type { UserProfile } from '../store/useStore';

export function escapeHtml(text: string): string {
  if (!text) return '';
  const map: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/** Unique, human-readable reference: date + time + 4-digit suffix (collision-resistant for normal use). */
export function generateOrderReference(): string {
  const d = new Date();
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const h = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  const s = String(d.getSeconds()).padStart(2, '0');
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `ORD-${y}${mo}${day}-${h}${mi}${s}-${suffix}`;
}

/** Same locale used across app + PDF for consistency. */
export function formatPdfLocaleDateTime(d = new Date()): string {
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatKindLabel(kind: 'product' | 'service'): string {
  return kind === 'product' ? 'Product' : 'Service';
}

export type PdfOrderLine = {
  kind: 'product' | 'service';
  title: string;
  desc: string;
};

const baseStyles = `<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}
  @page{margin:18mm;size:A4 portrait}
  body{color:#1b1b1f;background:#fff;line-height:1.55;font-size:12px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .doc-type{font-size:10px;color:#666;text-transform:uppercase;letter-spacing:2px;font-weight:700;margin-bottom:8px}
  .header{border-bottom:3px solid #0f5132;padding-bottom:20px;margin-bottom:28px;display:flex;justify-content:space-between;align-items:flex-start;page-break-after:avoid}
  .brand h1{color:#0f5132;font-size:26px;font-weight:800;letter-spacing:-0.5px}.brand p{color:#4d7a63;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-weight:600;margin-top:4px}
  .meta{text-align:right}.meta-row{margin-bottom:6px}.meta-label{font-weight:700;color:#666;font-size:10px;text-transform:uppercase;margin-right:10px}
  .meta-value{font-weight:600;color:#111;font-size:12px}
  .welcome{font-size:17px;font-weight:400;margin-bottom:26px;color:#333;max-width:100%}.welcome strong{font-weight:700;color:#0f5132}
  .card{border:1px solid #e5e5e5;border-radius:12px;padding:22px 24px;margin-bottom:22px;background:#fafafa;page-break-inside:avoid}
  .card h2{color:#0f5132;font-size:15px;font-weight:700;margin-bottom:14px;border-bottom:1px solid #eaeaea;padding-bottom:10px}
  table{width:100%;border-collapse:collapse}td{padding:10px 0;border-bottom:1px solid #f0f0f0;vertical-align:top}
  tr:last-child td{border-bottom:none}.label{width:35%;color:#666;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.5px}
  .value{color:#111;font-size:13px;font-weight:500;word-wrap:break-word}
  .thank-you{text-align:center;margin-top:36px;padding:26px 20px;background:#f1f6f3;border-radius:12px;page-break-inside:avoid}
  .thank-you h3{color:#0f5132;font-size:18px;margin-bottom:8px;font-weight:700}.thank-you p{color:#555;font-size:13px;line-height:1.5}
  .footer{margin-top:36px;text-align:center;color:#888;font-size:9px;border-top:1px solid #eaeaea;padding-top:18px;line-height:1.6}
  .line-row td{padding:14px 0;border-bottom:1px solid #e8e8e8}
  .line-row:last-child td{border-bottom:none}
  .line-title{font-weight:700;color:#111;font-size:13px}
  .line-kind{font-size:10px;color:#666;text-transform:uppercase;letter-spacing:.5px;margin-top:4px;font-weight:600}
  .line-desc{font-size:12px;color:#444;margin-top:6px;line-height:1.55}
  .empty-note{color:#888;font-size:12px;font-style:italic;padding:12px 0}
</style>`;

export function buildOrderConfirmationHtml(params: {
  reference: string;
  formattedDate: string;
  profile: UserProfile;
  lines: PdfOrderLine[];
}): string {
  const { reference, formattedDate, profile, lines } = params;
  const generatedIso = new Date().toISOString();

  const rowsHtml =
    lines.length === 0
      ? `<tr><td colspan="2"><p class="empty-note">No line items were included in this document.</p></td></tr>`
      : lines
          .map(
            (line) => `<tr class="line-row">
        <td colspan="2">
          <div class="line-title">${escapeHtml(line.title)}</div>
          <div class="line-kind">${escapeHtml(formatKindLabel(line.kind))}</div>
          <div class="line-desc">${escapeHtml(line.desc)}</div>
        </td>
      </tr>`
          )
          .join('');

  const titleSafe = escapeHtml(`Request ${reference} — ARCHI BASE LTD`);

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${titleSafe}</title>${baseStyles}</head><body>
    <p class="doc-type">Request summary</p>
    <div class="header"><div class="brand"><h1>ARCHI BASE LTD</h1><p>Data Processing &amp; Hosting</p></div>
    <div class="meta"><div class="meta-row"><span class="meta-label">Reference</span><span class="meta-value">${escapeHtml(reference)}</span></div>
    <div class="meta-row"><span class="meta-label">Prepared</span><span class="meta-value">${escapeHtml(formattedDate)}</span></div></div></div>
    <div class="welcome">Dear <strong>${escapeHtml(profile.name)}</strong>, thank you for your request. Below is a summary for your records.</div>
    <div class="card"><h2>Requested items</h2><table>
    ${rowsHtml}
    </table></div>
    <div class="card"><h2>Your details</h2><table>
    <tr><td class="label">Name</td><td class="value">${escapeHtml(profile.name)}</td></tr>
    <tr><td class="label">Email</td><td class="value">${escapeHtml(profile.email || '—')}</td></tr>
    <tr><td class="label">Phone</td><td class="value">${escapeHtml(profile.phone || '—')}</td></tr>
    <tr><td class="label">Company</td><td class="value">${escapeHtml(profile.company || '—')}</td></tr></table></div>
    <div class="thank-you"><h3>Next steps</h3><p>Our team will review this request and respond using the contact details above. If anything needs clarification, we will reach out directly.</p></div>
    <div class="footer"><p>ARCHI BASE LTD · 123 Tech Boulevard, Innovation City, TX 75001</p><p>This document was generated in Baseonix · ${escapeHtml(generatedIso)}</p></div>
  </body></html>`;
}
