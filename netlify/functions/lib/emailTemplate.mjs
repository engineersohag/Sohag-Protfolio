/**
 * Builds the enquiry notification email (HTML + plain text).
 * All visitor-supplied values are HTML-escaped before interpolation.
 */

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatDate = (date, timeZone) =>
  new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone,
  }).format(date);

export const buildEnquiryEmail = (data, submittedAt = new Date()) => {
  const utc = formatDate(submittedAt, 'UTC');
  const dhaka = formatDate(submittedAt, 'Asia/Dhaka');

  const rows = [
    ['Name', data.name],
    ['Email', data.email],
    ['Company / Business', data.company || '—'],
    ['Project type', data.projectType],
    ['Estimated budget', data.budget || 'Not specified'],
    ['Submitted', `${utc}<br><span style="color:#64748b">${escapeHtml(dhaka)}</span>`],
  ];

  const rowHtml = rows
    .map(([label, value], i) => {
      // The "Submitted" row is pre-built from trusted values; everything else is escaped.
      const safe = label === 'Submitted' ? value : escapeHtml(value);
      const border = i === rows.length - 1 ? '' : 'border-bottom:1px solid #e5e7eb;';
      return `<tr>
  <td style="padding:12px 0;${border}width:38%;vertical-align:top;font-size:13px;color:#64748b;font-weight:600;">${label}</td>
  <td style="padding:12px 0;${border}vertical-align:top;font-size:14px;color:#0b1220;">${safe}</td>
</tr>`;
    })
    .join('\n');

  const messageHtml = escapeHtml(data.message).replace(/\r?\n/g, '<br>');
  const subjectName = data.name.replace(/[\r\n]+/g, ' ').slice(0, 100);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>New Project Enquiry</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
  <tr>
    <td style="background:#0b1220;padding:24px 32px;">
      <div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#16db65;font-weight:700;">Portfolio enquiry</div>
      <div style="font-size:22px;color:#ffffff;font-weight:700;margin-top:6px;">New Project Enquiry</div>
      <div style="font-size:14px;color:#cbd5e1;margin-top:4px;">from ${escapeHtml(data.name)}</div>
    </td>
  </tr>
  <tr>
    <td style="padding:24px 32px 8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rowHtml}
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:8px 32px 8px;">
      <div style="font-size:13px;color:#64748b;font-weight:600;margin-bottom:8px;">Project details</div>
      <div style="background:#f8fafc;border:1px solid #e5e7eb;border-left:4px solid #0c8f46;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;color:#0b1220;">${messageHtml}</div>
    </td>
  </tr>
  <tr>
    <td style="padding:20px 32px 28px;">
      <a href="mailto:${escapeHtml(data.email)}" style="display:inline-block;background:#0c8f46;color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:12px 20px;border-radius:8px;">Reply to ${escapeHtml(data.name)}</a>
      <div style="font-size:12px;color:#94a3b8;margin-top:16px;line-height:1.5;">Replying to this email goes straight to the visitor (Reply-To is set to their address). The sender address is your authenticated mailbox. Treat links in visitor messages with normal caution.</div>
    </td>
  </tr>
</table>
<div style="font-size:12px;color:#94a3b8;margin-top:16px;">Sent from the contact form on your portfolio website.</div>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    'New Project Enquiry',
    '===================',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company / Business: ${data.company || '—'}`,
    `Project type: ${data.projectType}`,
    `Estimated budget: ${data.budget || 'Not specified'}`,
    `Submitted: ${utc} (${dhaka})`,
    '',
    'Project details:',
    data.message,
    '',
    '— Sent from the contact form on your portfolio website.',
  ].join('\n');

  return {
    subject: `New Project Enquiry — ${subjectName}`,
    html,
    text,
  };
};
