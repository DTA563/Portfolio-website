import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Escape HTML-special chars to prevent XSS in the email body.
 * User-supplied values must NEVER be interpolated raw into HTML.
 */
function esc(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message, company } = req.body;

  // Honeypot check: If the hidden company field is filled out, silently succeed
  if (company) {
    return res.status(200).json({ ok: true });
  }

  // Basic validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  // Sanitize all user inputs before interpolating into HTML
  const safeName    = esc(name.trim());
  const safeEmail   = esc(email.trim());
  const safeMessage = esc(message.trim()).replace(/\n/g, '<br>');

  try {
    await resend.emails.send({
      // Free-tier Resend: can send FROM onboarding@resend.dev without domain verification.
      // Once you have a custom domain, change this to: noreply@yourdomain.com
      from: 'David Abe <hello@davidabe.dev>',
      to:   'davidabe600@gmail.com',
      reply_to: email.trim(),
      subject: `Portfolio message from ${safeName}`,
      html: `
        <div style="font-family:monospace;background:#0d1117;color:#c9d1d9;padding:32px;border-radius:8px;max-width:600px">
          <p style="color:#6e7681;font-size:11px;margin:0 0 20px">david@portfolio:~$ cat new-message.json</p>
          <div style="background:#161b22;border:1px solid #30363d;border-radius:6px;padding:20px">
            <p style="margin:0 0 8px"><span style="color:#3fb950">name:</span>    <span style="color:#e6edf3">${safeName}</span></p>
            <p style="margin:0 0 8px"><span style="color:#3fb950">email:</span>   <span style="color:#58a6ff">${safeEmail}</span></p>
            <p style="margin:0 0 8px"><span style="color:#3fb950">message:</span></p>
            <p style="margin:8px 0 0;background:#010409;padding:12px;border-radius:4px;border-left:3px solid #3fb950;color:#c9d1d9">${safeMessage}</p>
          </div>
          <p style="color:#6e7681;font-size:10px;margin:16px 0 0">Sent from www.davidabe.dev</p>
        </div>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Resend error:', err?.message ?? err);
    return res.status(500).json({ error: 'Failed to send. Please email directly.' });
  }
}

