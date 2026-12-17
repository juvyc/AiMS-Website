import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'hello@awonsa.com';

interface ContactPayload {
  fullName?: unknown;
  businessName?: unknown;
  email?: unknown;
  phone?: unknown;
  businessType?: unknown;
  selectedModules?: unknown;
  notes?: unknown;
  recaptchaToken?: unknown;
  recaptchaFallbackChecked?: unknown;
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 8) {
    return true;
  }
  entry.count += 1;
  return false;
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function getMailgunBaseUrl(): string {
  const region = (process.env.MAILGUN_REGION || 'us').trim().toLowerCase();
  return region === 'eu' ? 'https://api.eu.mailgun.net' : 'https://api.mailgun.net';
}

function isValidDomainHostname(domain: string): boolean {
  return /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain);
}

async function sendViaMailgunApi(params: {
  apiKey: string;
  domain: string;
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}): Promise<void> {
  if (!isValidDomainHostname(params.domain)) {
    throw new Error('Invalid MAILGUN_DOMAIN format.');
  }

  const baseUrl = getMailgunBaseUrl();
  const endpoint = `${baseUrl}/v3/${encodeURIComponent(params.domain)}/messages`;
  const authHeader = `Basic ${Buffer.from(`api:${params.apiKey}`).toString('base64')}`;

  const body = new URLSearchParams({
    from: params.from,
    to: params.to,
    'h:Reply-To': params.replyTo,
    subject: params.subject,
    text: params.text,
  });

  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Mailgun API error (${resp.status}): ${errText}`);
  }
}

async function verifyGoogleRecaptcha(token: string, remoteIp: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return false;

  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: remoteIp,
  });

  const resp = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  if (!resp.ok) {
    return false;
  }

  const data = (await resp.json()) as { success?: boolean };
  return Boolean(data.success);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/config', (_req, res) => {
    const recaptchaSiteKey = (process.env.RECAPTCHA_SITE_KEY || '').trim();
    const recaptchaSecretKey = (process.env.RECAPTCHA_SECRET_KEY || '').trim();
    const mailgunConfigured = Boolean(
      process.env.MAILGUN_API_KEY && process.env.MAILGUN_DOMAIN
    );
    const smtpConfigured = Boolean(
      process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
    );

    res.json({
      recaptchaSiteKey,
      recaptchaEnabled: Boolean(recaptchaSiteKey && recaptchaSecretKey),
      smtpConfigured: mailgunConfigured || smtpConfigured,
      recipientEmail: RECIPIENT_EMAIL,
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
      return;
    }

    const payload = (req.body || {}) as ContactPayload;
    const fullName = sanitizeSingleLine(payload.fullName, 120);
    const businessName = sanitizeSingleLine(payload.businessName, 160);
    const email = sanitizeSingleLine(payload.email, 160);
    const phone = sanitizeSingleLine(payload.phone, 40);
    const businessType = sanitizeSingleLine(payload.businessType, 80) || 'General Business';
    const notes = sanitizeMultiLine(payload.notes, 2000);
    const selectedModules = Array.isArray(payload.selectedModules)
      ? payload.selectedModules
          .filter((item): item is string => typeof item === 'string')
          .map((item) => sanitizeSingleLine(item, 80))
          .filter(Boolean)
          .slice(0, 10)
      : [];

    if (!fullName || !businessName) {
      res.status(400).json({ error: 'Full name and business name are required.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    const recaptchaSiteKey = (process.env.RECAPTCHA_SITE_KEY || '').trim();
    const recaptchaSecretKey = (process.env.RECAPTCHA_SECRET_KEY || '').trim();

    if (recaptchaSiteKey && recaptchaSecretKey) {
      const token = typeof payload.recaptchaToken === 'string' ? payload.recaptchaToken.trim() : '';
      if (!token) {
        res.status(400).json({ error: 'Please complete the Google reCAPTCHA verification.' });
        return;
      }
      const verified = await verifyGoogleRecaptcha(token, clientIp);
      if (!verified) {
        res.status(400).json({ error: 'reCAPTCHA verification failed. Please try again.' });
        return;
      }
    } else if (payload.recaptchaFallbackChecked !== true) {
      res.status(400).json({ error: 'Please complete the security verification checkbox.' });
      return;
    }

    const subjectLine = `AiMS Inquiry: ${businessName} (${businessType})`;
    const textBody = [
      'New AiMS Walkthrough Inquiry',
      '============================',
      `Full Name: ${fullName}`,
      `Business Name: ${businessName}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Business Type: ${businessType}`,
      `Modules of Interest: ${selectedModules.length > 0 ? selectedModules.join(', ') : 'None selected'}`,
      '',
      'Operational Notes:',
      notes || 'No additional notes provided.',
    ].join('\n');

    const mailgunApiKey = (process.env.MAILGUN_API_KEY || '').trim();
    const mailgunDomain = (process.env.MAILGUN_DOMAIN || '').trim();
    const mailgunFrom =
      sanitizeSingleLine(process.env.MAILGUN_FROM, 160) ||
      (mailgunDomain ? `AiMS by Awonsa <noreply@${mailgunDomain}>` : '');

    if (mailgunApiKey && mailgunDomain) {
      try {
        await sendViaMailgunApi({
          apiKey: mailgunApiKey,
          domain: mailgunDomain,
          from: mailgunFrom,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject: subjectLine,
          text: textBody,
        });

        res.json({
          ok: true,
          delivered: true,
          recipient: RECIPIENT_EMAIL,
          message: `Your inquiry has been sent to ${RECIPIENT_EMAIL}.`,
        });
        return;
      } catch (err) {
        console.error('Failed to send contact email via Mailgun:', err);
        res.status(502).json({
          error:
            'Unable to dispatch email through Mailgun right now. Please verify your Mailgun API key and domain, or email hello@awonsa.com directly.',
        });
        return;
      }
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpFrom = process.env.SMTP_FROM || smtpUser || 'no-reply@awonsa.com';

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: smtpFrom,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject: subjectLine,
          text: textBody,
        });

        res.json({
          ok: true,
          delivered: true,
          recipient: RECIPIENT_EMAIL,
          message: `Your inquiry has been sent to ${RECIPIENT_EMAIL}.`,
        });
        return;
      } catch (err) {
        console.error('Failed to send contact email via SMTP:', err);
        res.status(502).json({
          error:
            'Unable to dispatch email through SMTP right now. Please verify your Mailgun SMTP credentials or email hello@awonsa.com directly.',
        });
        return;
      }
    }

    res.json({
      ok: true,
      delivered: false,
      recipient: RECIPIENT_EMAIL,
      message:
        'Inquiry verified. Mailgun credentials are not configured yet, so direct server delivery is inactive.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AiMS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
