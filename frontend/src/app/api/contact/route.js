import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const OWNER_EMAIL = process.env.GMAIL_USER || 'enbwibo@gmail.com';
const GMAIL_APP_PASSWORD = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

// Gmail SMTP (free, ~500 emails/day) sends from Ethan's real address, so visitors can
// receive the confirmation. Resend's test sender can only email the account owner,
// so it is kept only as a fallback for the notification.
const gmail = GMAIL_APP_PASSWORD
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: { user: OWNER_EMAIL, pass: GMAIL_APP_PASSWORD },
    })
  : null;
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Best-effort rate limit (per serverless instance) so the form can't be used to spam.
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

const oneLine = (value) => value.replace(/[\r\n]+/g, ' ');

const styles = {
  container: 'font-family:Arial,sans-serif;background:#f5f5f5;padding:30px;',
  card: 'max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.12);',
  header: 'background:linear-gradient(135deg,#FFD700 0%,#FFA500 100%);color:#0a0a0a;padding:28px;text-align:center;',
  body: 'padding:28px;color:#333333;font-size:15px;line-height:1.6;',
  footer: 'background:#f9fafb;padding:16px;text-align:center;font-size:13px;color:#888;border-top:1px solid #eee;',
  quote: 'background:#fffbea;border-left:4px solid #FFD700;padding:16px;border-radius:0 8px 8px 0;margin:16px 0;',
};

// Escape user input before it goes into the email HTML.
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildHtml({ heading, body, subtext }) {
  return `
    <div style="${styles.container}">
      <div style="${styles.card}">
        <div style="${styles.header}">
          <h1 style="margin:0;font-size:22px;font-weight:800;letter-spacing:-0.5px;">Ethan Bwibo</h1>
          <p style="margin:4px 0 0;font-size:13px;opacity:0.75;">Software Engineer</p>
        </div>
        <div style="${styles.body}">
          <h2 style="color:#B8860B;margin-top:0;font-size:18px;">${heading}</h2>
          ${body}
          ${subtext ? `<p style="font-size:13px;color:#888;margin-top:20px;">${subtext}</p>` : ''}
        </div>
        <div style="${styles.footer}">
          <a href="https://www.linkedin.com/in/ethan-bwibo/" style="color:#B8860B;text-decoration:none;margin:0 8px;">LinkedIn</a> ·
          <a href="https://github.com/EthanBwibo" style="color:#B8860B;text-decoration:none;margin:0 8px;">GitHub</a>
        </div>
      </div>
    </div>
  `;
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot: real visitors never fill the hidden "website" field.
    if (body.website) {
      return NextResponse.json({ success: true, autoReply: false });
    }

    const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many messages. Please try again in a few minutes.' },
        { status: 429 }
      );
    }

    const name = oneLine(String(body.name || '').trim()).slice(0, 50);
    const email = String(body.email || '').trim().slice(0, 200);
    const subject = oneLine(String(body.subject || '').trim()).slice(0, 150);
    const message = String(body.message || '').trim().slice(0, 5000);

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    const safe = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      subject: escapeHtml(subject),
      message: escapeHtml(message).replace(/\n/g, '<br>'),
    };

    const notificationHtml = buildHtml({
      heading: 'New Portfolio Message',
      body: `
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Email:</strong> <a href="mailto:${safe.email}" style="color:#B8860B;">${safe.email}</a></p>
        <p><strong>Subject:</strong> ${safe.subject}</p>
        <div style="${styles.quote}">${safe.message}</div>
      `,
      subtext: 'This message was sent from your portfolio contact form.',
    });

    // The confirmation deliberately does not echo the visitor's message, so the form
    // can't be used to send arbitrary text from Ethan's address.
    const autoReplyHtml = buildHtml({
      heading: `Hi ${safe.name}, thanks for reaching out!`,
      body: `
        <p>I've received your message through my portfolio and will get back to you as soon as possible.</p>
        <p>Best regards,<br><strong>Ethan Bwibo</strong></p>
      `,
      subtext: 'You are receiving this because this address was entered in the contact form on ethan-bwibo.vercel.app.',
    });

    if (gmail) {
      await gmail.sendMail({
        from: `"Portfolio Contact" <${OWNER_EMAIL}>`,
        to: OWNER_EMAIL,
        replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
        subject: `[Portfolio] ${subject}`,
        html: notificationHtml,
      });

      // Best effort: the message already reached Ethan.
      let autoReply = true;
      try {
        await gmail.sendMail({
          from: `"Ethan Bwibo" <${OWNER_EMAIL}>`,
          to: email,
          subject: 'Thanks for reaching out!',
          html: autoReplyHtml,
        });
      } catch (err) {
        autoReply = false;
        console.error('Contact auto-reply failed:', err);
      }

      return NextResponse.json({ success: true, autoReply });
    }

    if (!resend) throw new Error('No email provider configured');

    // Resend returns { error } rather than throwing, so check it explicitly.
    const { error: notifyError } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: notificationHtml,
    });
    if (notifyError) throw new Error(notifyError.message || 'Resend notification failed');

    // Resend's test sender can't email visitors, so no confirmation on this path.
    return NextResponse.json({ success: true, autoReply: false });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
