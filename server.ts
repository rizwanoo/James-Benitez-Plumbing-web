import crypto from 'crypto';
import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Ephemeral fallback secret per process boot if CSRF_SECRET is not set
const CSRF_SECRET = process.env.CSRF_SECRET || crypto.randomBytes(32).toString('hex');

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateLimitMap = new Map<string, RateBucket>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 5;
  const existing = rateLimitMap.get(ip);

  if (!existing || now > existing.resetAt) {
    rateLimitMap.set(ip, {count: 1, resetAt: now + windowMs});
    return true;
  }
  if (existing.count >= maxRequests) {
    return false;
  }
  existing.count += 1;
  return true;
}

function createCsrfToken(): string {
  const issuedAt = Date.now().toString(36);
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = `${issuedAt}.${nonce}`;
  const sig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyCsrfToken(token: unknown): boolean {
  if (typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [issuedAtB36, nonce, providedSig] = parts;
  if (!issuedAtB36 || !nonce || !providedSig) return false;

  const issuedAt = parseInt(issuedAtB36, 36);
  if (!Number.isFinite(issuedAt)) return false;

  const ageMs = Date.now() - issuedAt;
  if (ageMs < 0 || ageMs > 2 * 60 * 60 * 1000) return false;

  const payload = `${issuedAtB36}.${nonce}`;
  const expectedSig = crypto.createHmac('sha256', CSRF_SECRET).update(payload).digest('hex');

  const bufA = Buffer.from(providedSig, 'hex');
  const bufB = Buffer.from(expectedSig, 'hex');
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() &&
      process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

interface PhotoAttachmentInput {
  name: string;
  mimeType: string;
  dataUrl: string;
}

const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const ALLOWED_SERVICES = new Set([
  'Commercial Plumbing',
  'Tankless Water Heater',
  'Slab Leak Detection & Repair',
  'General Plumbing Services',
]);

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({limit: '9mb'}));

  app.get('/api/csrf-token', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      csrfToken: createCsrfToken(),
      issuedAt: Date.now(),
      smtpConfigured: isSmtpConfigured(),
    });
  });

  app.post('/api/enquiry', async (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many submissions from your connection. Please wait a few minutes or message @jamesbplumbing directly on Instagram.',
      });
      return;
    }

    const headerToken = req.headers['x-csrf-token'];
    const bodyToken = req.body?.csrfToken;
    const tokenToVerify = typeof headerToken === 'string' ? headerToken : bodyToken;

    if (!verifyCsrfToken(tokenToVerify)) {
      res.status(403).json({
        error: 'Security verification expired. Please refresh the page and submit your project enquiry again.',
      });
      return;
    }

    // Spam protection: honeypot & minimum human fill duration
    const honeypot = typeof req.body?.companyWebsite === 'string' ? req.body.companyWebsite.trim() : '';
    if (honeypot.length > 0) {
      res.status(400).json({error: 'Submission rejected by spam filter.'});
      return;
    }

    const formLoadedAt = Number(req.body?.formLoadedAt);
    if (!Number.isFinite(formLoadedAt) || Date.now() - formLoadedAt < 2000) {
      res.status(400).json({error: 'Please take a moment to complete the project details before submitting.'});
      return;
    }

    // Field validation
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const location = typeof req.body?.location === 'string' ? req.body.location.trim() : '';
    const propertyType = typeof req.body?.propertyType === 'string' ? req.body.propertyType.trim() : '';
    const serviceRequired = typeof req.body?.serviceRequired === 'string' ? req.body.serviceRequired.trim() : '';
    const details = typeof req.body?.details === 'string' ? req.body.details.trim() : '';

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2 || name.length > 100) {
      fieldErrors.name = 'Please enter your full name (2–100 characters).';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      fieldErrors.phone = 'Please enter a valid 10-digit US phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email) || email.length > 150) {
      fieldErrors.email = 'Please enter a valid email address.';
    }

    if (location.length < 2 || location.length > 120) {
      fieldErrors.location = 'Please specify your Orange County city or project location.';
    }

    if (propertyType !== 'Commercial' && propertyType !== 'Residential') {
      fieldErrors.propertyType = 'Please choose Commercial or Residential.';
    }

    if (!ALLOWED_SERVICES.has(serviceRequired)) {
      fieldErrors.serviceRequired = 'Please select a valid plumbing service.';
    }

    if (details.length < 15 || details.length > 2500) {
      fieldErrors.details = 'Please describe your project scope (15–2500 characters).';
    }

    const rawPhotos = Array.isArray(req.body?.photos) ? req.body.photos : [];
    if (rawPhotos.length > 3) {
      fieldErrors.photos = 'You may attach up to 3 project photographs.';
    }

    const verifiedPhotos: Array<{filename: string; content: Buffer; contentType: string}> = [];
    for (let i = 0; i < Math.min(rawPhotos.length, 3); i++) {
      const item = rawPhotos[i] as Partial<PhotoAttachmentInput>;
      if (
        !item ||
        typeof item.name !== 'string' ||
        typeof item.mimeType !== 'string' ||
        typeof item.dataUrl !== 'string'
      ) {
        fieldErrors.photos = 'Invalid image attachment format.';
        break;
      }
      if (!ALLOWED_IMAGE_MIME.has(item.mimeType)) {
        fieldErrors.photos = 'Only JPG, PNG, and WebP photographs are supported.';
        break;
      }
      const prefix = `data:${item.mimeType};base64,`;
      if (!item.dataUrl.startsWith(prefix)) {
        fieldErrors.photos = 'Uploaded image data does not match its declared file type.';
        break;
      }
      const base64Body = item.dataUrl.slice(prefix.length);
      const buffer = Buffer.from(base64Body, 'base64');
      if (buffer.byteLength === 0 || buffer.byteLength > MAX_PHOTO_BYTES) {
        fieldErrors.photos = 'Each photograph must be 2 MB or smaller.';
        break;
      }
      const safeName = path.basename(item.name).replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60) || `photo-${i + 1}.jpg`;
      verifiedPhotos.push({
        filename: safeName,
        content: buffer,
        contentType: item.mimeType,
      });
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `JBP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    if (!isSmtpConfigured()) {
      // Honest response: validated cleanly on server, but official SMTP/recipient email is not yet configured.
      res.status(200).json({
        validated: true,
        configured: false,
        delivered: false,
        referenceId,
        message:
          'Your project details passed server validation, but direct email delivery is not yet configured with an official James Benitez Plumbing email address. Please send your project brief via Instagram DM to @jamesbplumbing.',
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const recipient = process.env.CONTACT_RECIPIENT_EMAIL as string;
      const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;

      const textBody = [
        `New Project Enquiry (${referenceId}) — James Benitez Plumbing`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Location: ${location}`,
        `Property Type: ${propertyType}`,
        `Service Required: ${serviceRequired}`,
        `Photos Attached: ${verifiedPhotos.length}`,
        '',
        'Project Details:',
        details,
      ].join('\n');

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #293746; max-width: 640px;">
          <h2 style="color: #173B5C; margin-bottom: 12px;">New Project Enquiry (${escapeHtml(referenceId)})</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Project Location:</strong> ${escapeHtml(location)}</p>
          <p><strong>Property Type:</strong> ${escapeHtml(propertyType)}</p>
          <p><strong>Service Required:</strong> ${escapeHtml(serviceRequired)}</p>
          <hr style="border: 0; border-top: 1px solid #B6C1CC; margin: 16px 0;" />
          <p><strong>Project Details:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(details)}</p>
        </div>
      `;

      await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: email,
        subject: `[${referenceId}] ${propertyType} ${serviceRequired} Enquiry — ${location}`,
        text: textBody,
        html: htmlBody,
        attachments: verifiedPhotos.map((p) => ({
          filename: p.filename,
          content: p.content,
          contentType: p.contentType,
        })),
      });

      res.status(200).json({
        validated: true,
        configured: true,
        delivered: true,
        referenceId,
        message: 'Your project enquiry has been sent to James Benitez Plumbing.',
      });
    } catch (err) {
      console.error('SMTP delivery error:', err);
      res.status(502).json({
        error:
          'Unable to send via the configured mail server right now. Please message @jamesbplumbing directly on Instagram.',
      });
    }
  });

  const ROUTE_SEO: Record<string, {title: string; description: string}> = {
    '/': {
      title: 'James Benitez Plumbing | Commercial, Tankless & Slab Leak Specialist — Orange County, CA',
      description:
        'Commercial plumbing, tankless water heater solutions, and specialised slab leak services serving Orange County, California.',
    },
    '/commercial-plumbing': {
      title: 'Commercial Plumbing Orange County | James Benitez Plumbing',
      description:
        'Commercial plumbing installations, copper supply headers, mechanical room manifolds, and rough-in piping across Orange County, CA.',
    },
    '/tankless-slab-leaks': {
      title: 'Tankless & Slab Leak Specialist Orange County | James Benitez Plumbing',
      description:
        'Tankless water heater installations and slab leak detection & above-slab reroute services in Orange County, California.',
    },
    '/our-work-contact': {
      title: 'Our Work, About & Contact | James Benitez Plumbing — Orange County',
      description:
        'Explore plumbing work, Orange County service areas, and request a commercial or residential plumbing quote from James Benitez Plumbing.',
    },
  };

  function resolveBaseUrl(req: Request): string {
    const forwardedHost = req.headers['x-forwarded-host'];
    const host =
      typeof forwardedHost === 'string' && forwardedHost.length > 0
        ? forwardedHost.split(',')[0].trim()
        : req.get('host') || '';
    const forwardedProto = req.headers['x-forwarded-proto'];
    const proto =
      typeof forwardedProto === 'string' && forwardedProto.length > 0
        ? forwardedProto.split(',')[0].trim()
        : req.protocol || 'https';

    if (host) {
      return `${proto}://${host}`;
    }
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl && envUrl.startsWith('http')) {
      return envUrl.replace(/\/+$/, '');
    }
    return `http://localhost:${PORT}`;
  }

  function injectSocialMeta(html: string, req: Request): string {
    const baseUrl = resolveBaseUrl(req);
    const cleanPath = req.path.replace(/\/+$/, '') || '/';
    const seo = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];
    const canonicalUrl = cleanPath === '/' ? `${baseUrl}/` : `${baseUrl}${cleanPath}`;
    const ogImageUrl = `${baseUrl}/assets/images/james-benitez-plumbing/og-share-card.jpg`;
    const logoUrl = `${baseUrl}/assets/images/james-benitez-plumbing/james-benitez-logo.png`;

    return html
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeHtml(seo.description)}" />`
      )
      .replaceAll('__CANONICAL_URL__', escapeHtml(canonicalUrl))
      .replaceAll('__OG_TITLE__', escapeHtml(seo.title))
      .replaceAll('__OG_DESCRIPTION__', escapeHtml(seo.description))
      .replaceAll('__OG_IMAGE__', escapeHtml(ogImageUrl))
      .replaceAll('__BASE_URL__', escapeHtml(baseUrl))
      .replaceAll('__LOGO_URL__', escapeHtml(logoUrl));
  }

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next) => {
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        const rawHtml = fs.readFileSync(templatePath, 'utf-8');
        const transformedHtml = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const finalHtml = injectSocialMeta(transformedHtml, req);
        res.status(200).set({'Content-Type': 'text/html'}).end(finalHtml);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const prodHtmlTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    app.use(express.static(distDir, {index: false}));
    app.get('*', (req: Request, res: Response) => {
      const finalHtml = injectSocialMeta(prodHtmlTemplate, req);
      res.status(200).set({'Content-Type': 'text/html'}).send(finalHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`James Benitez Plumbing server listening on http://localhost:${PORT}`);
  });
}

startServer();
