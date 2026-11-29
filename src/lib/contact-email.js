// Escape every dynamic value before inserting it into email HTML.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function contactEmail({ brand, name, phone, service, comment, language, labels }) {
  const e = escapeHtml;
  const details = [[labels.name, name.trim()], [labels.phone, phone], [labels.service, service], [labels.language, language.toUpperCase()]];
  const phoneLink = phone.replace(/[^+\d]/g, '');
  const message = comment.trim() || labels.emptyComment;
  const rows = details.map(([label, value]) => `<tr><td style="padding:14px 0;border-bottom:1px solid #d9e2e7;font-size:13px;color:#52616b;width:34%;vertical-align:top">${e(label)}</td><td style="padding:14px 0 14px 16px;border-bottom:1px solid #d9e2e7;font-size:16px;color:#20282e;overflow-wrap:anywhere;word-break:break-word">${e(value)}</td></tr>`).join('');
  return {
    subject: `${brand}: ${labels.subject} / ${language.toUpperCase()}`,
    text: `${labels.title}\n\n${details.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\n${labels.comment}:\n${message}\n\n${labels.footer}`,
    html: `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(labels.title)}</title></head><body style="margin:0;padding:0;background:#f4f6f7;font-family:Arial,Helvetica,sans-serif;color:#20282e"><div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${e(service)} · ${e(name.trim())}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f7"><tr><td align="center" style="padding:30px 12px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #c8d0d5;border-radius:12px;overflow:hidden"><tr><td style="padding:30px 28px;background:#20282e;border-top:5px solid #8ab3c7"><div style="font-size:25px;font-weight:bold;letter-spacing:-1px;color:#f4f6f7">${e(brand)}</div><p style="margin:14px 0 0;color:#c8d0d5;font-size:13px;letter-spacing:1px">${e(labels.eyebrow)}</p><h1 style="margin:8px 0 0;color:#ffffff;font-size:29px;font-weight:normal">${e(labels.title)}</h1></td></tr><tr><td style="padding:28px"><p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#52616b">${e(labels.intro)}</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table><h2 style="font-size:15px;margin:26px 0 12px">${e(labels.comment)}</h2><div style="background:#edf5f9;border-left:3px solid #8ab3c7;padding:18px;font-size:15px;line-height:1.8;overflow-wrap:anywhere;word-break:break-word">${e(message).replace(/\r?\n/g, '<br>')}</div><table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:26px"><tr><td bgcolor="#8ab3c7" style="border-radius:6px"><a href="tel:${e(phoneLink)}" style="display:inline-block;padding:15px 24px;color:#20282e;text-decoration:none;font-size:15px;font-weight:bold">${e(labels.call)}</a></td></tr></table></td></tr><tr><td style="padding:20px 28px;border-top:1px solid #d9e2e7;background:#f4f6f7;color:#52616b;font-size:12px;line-height:1.7">${e(labels.footer)}</td></tr></table></td></tr></table></body></html>`,
  };
}
module.exports = { contactEmail };
