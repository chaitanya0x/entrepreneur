import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');
const ADMIN_CREDENTIAL_FILE = path.join(DATA_DIR, 'admin-auth.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const ENTREPRENEUR_STATUSES = [
  'Aspiring Entrepreneur',
  'Startup Founder',
  'Business Owner',
  'Student Innovator',
  'Freelancer',
  'Other',
] as const;

const INDUSTRY_CATEGORIES = [
  'Technology',
  'Education',
  'Agriculture',
  'Food & Beverage',
  'Fashion',
  'Healthcare',
  'E-commerce',
  'Manufacturing',
  'Digital Services',
  'Retail',
  'Other',
] as const;

const IDEA_STAGES = [
  'Just an Idea',
  'Researching',
  'Planning',
  'Building a Prototype',
  'Already Launched',
  'Running Business',
] as const;

const LOOKING_FOR_OPTIONS = [
  'Networking',
  'Business Partners',
  'Co-founders',
  'Mentorship',
  'Investors',
  'Collaborations',
  'Community Support',
] as const;

const APPROVAL_STATUSES = ['pending', 'approved', 'rejected'] as const;

interface StoredSubmission {
  id: string;
  full_name: string;
  age: number | null;
  email: string;
  phone: string;
  location: string;
  instagram_username: string | null;
  entrepreneur_status: (typeof ENTREPRENEUR_STATUSES)[number];
  business_name: string | null;
  industry: (typeof INDUSTRY_CATEGORIES)[number];
  business_idea: string;
  problem_solved: string;
  idea_stage: (typeof IDEA_STAGES)[number];
  looking_for: string[];
  additional_information: string | null;
  approval_status: (typeof APPROVAL_STATUSES)[number];
  created_at: string;
}

interface StoredAdminCredential {
  email: string;
  salt: string;
  hash: string;
  createdAt: string;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readSubmissions(): StoredSubmission[] {
  ensureDataDir();
  if (!fs.existsSync(SUBMISSIONS_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSubmissions(submissions: StoredSubmission[]): void {
  ensureDataDir();
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2), 'utf8');
}

function readAdminCredential(): StoredAdminCredential | null {
  ensureDataDir();
  if (!fs.existsSync(ADMIN_CREDENTIAL_FILE)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(ADMIN_CREDENTIAL_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.hash === 'string' && typeof parsed.salt === 'string') {
      return parsed as StoredAdminCredential;
    }
    return null;
  } catch {
    return null;
  }
}

function writeAdminCredential(cred: StoredAdminCredential): void {
  ensureDataDir();
  fs.writeFileSync(ADMIN_CREDENTIAL_FILE, JSON.stringify(cred, null, 2), 'utf8');
}

function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { salt: actualSalt, hash: derived };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const { hash } = hashPassword(password, salt);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(expectedHash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function signSessionToken(email: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  const payload = Buffer.from(JSON.stringify({ email, exp, role: 'admin' })).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

function verifySessionToken(token: string): { email: string; role: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    if (decoded.role !== 'admin') return null;
    return { email: String(decoded.email || 'admin'), role: 'admin' };
  } catch {
    return null;
  }
}

const serverSubmissionSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  age: z.number().int().min(13).max(100).nullable().optional(),
  email: z.string().trim().email().max(160),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?91[\s-]?)?[6-9]\d{9}$|^\+?[1-9]\d{7,14}$/, 'Invalid phone number format'),
  location: z.string().trim().min(2).max(100),
  instagram_username: z.string().trim().max(60).nullable().optional(),
  entrepreneur_status: z.enum(ENTREPRENEUR_STATUSES),
  business_name: z.string().trim().max(120).nullable().optional(),
  industry: z.enum(INDUSTRY_CATEGORIES),
  business_idea: z.string().trim().min(20).max(2500),
  problem_solved: z.string().trim().min(12).max(1500),
  idea_stage: z.enum(IDEA_STAGES),
  looking_for: z.array(z.enum(LOOKING_FOR_OPTIONS)).min(1),
  additional_information: z.string().trim().max(1200).nullable().optional(),
  consent_confirmed: z.literal(true),
});

const statusPatchSchema = z.object({
  approval_status: z.enum(APPROVAL_STATUSES),
});

const adminAuthPayloadSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(128),
});

interface AuthenticatedRequest extends Request {
  adminUser?: { email: string; role: string };
}

function requireAdminAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const verified = verifySessionToken(token);
  if (!verified) {
    res.status(401).json({ error: 'Invalid or expired session. Please sign in again.' });
    return;
  }
  req.adminUser = verified;
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '256kb' }));

  // Public: Submit an entrepreneur idea
  app.post('/api/submissions', (req: Request, res: Response) => {
    const parsed = serverSubmissionSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      res.status(400).json({
        error: firstIssue?.message || 'Invalid submission fields.',
      });
      return;
    }

    const input = parsed.data;
    const normalizedEmail = input.email.toLowerCase();
    const normalizedIdea = input.business_idea.toLowerCase().replace(/\s+/g, ' ');

    const existing = readSubmissions();
    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const duplicate = existing.find((item) => {
      const createdMs = Date.parse(item.created_at);
      if (Number.isNaN(createdMs) || createdMs < oneDayAgo) return false;
      const itemIdea = item.business_idea.toLowerCase().replace(/\s+/g, ' ');
      return item.email.toLowerCase() === normalizedEmail && itemIdea === normalizedIdea;
    });

    if (duplicate) {
      res.status(409).json({
        error:
          'A submission with this email and business idea was already received recently. Thank you for your patience while our team reviews it.',
      });
      return;
    }

    const newSubmission: StoredSubmission = {
      id: crypto.randomUUID(),
      full_name: input.full_name,
      age: input.age ?? null,
      email: normalizedEmail,
      phone: input.phone,
      location: input.location,
      instagram_username: input.instagram_username || null,
      entrepreneur_status: input.entrepreneur_status,
      business_name: input.business_name || null,
      industry: input.industry,
      business_idea: input.business_idea,
      problem_solved: input.problem_solved,
      idea_stage: input.idea_stage,
      looking_for: input.looking_for,
      additional_information: input.additional_information || null,
      approval_status: 'pending',
      created_at: new Date().toISOString(),
    };

    writeSubmissions([newSubmission, ...existing]);
    res.status(201).json({ id: newSubmission.id, status: 'pending' });
  });

  // Public: Read ONLY approved ideas with ALL private PII stripped
  app.get('/api/ideas', (_req: Request, res: Response) => {
    const submissions = readSubmissions();
    const approvedPublicIdeas = submissions
      .filter((item) => item.approval_status === 'approved')
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
      .map((item) => ({
        id: item.id,
        full_name: item.full_name,
        business_name: item.business_name,
        industry: item.industry,
        business_idea: item.business_idea,
        problem_solved: item.problem_solved,
        idea_stage: item.idea_stage,
        looking_for: item.looking_for,
        location: item.location,
        created_at: item.created_at,
      }));

    res.json({ ideas: approvedPublicIdeas });
  });

  // Admin: Check whether ADMIN_PASSWORD is set or first-run setup is needed
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
    const savedCred = readAdminCredential();

    if (envPassword) {
      res.json({
        needsBootstrap: false,
        adminEmailHint: (process.env.ADMIN_EMAIL || '').trim() || undefined,
      });
      return;
    }

    if (savedCred) {
      res.json({
        needsBootstrap: false,
        adminEmailHint: savedCred.email,
      });
      return;
    }

    res.json({ needsBootstrap: true });
  });

  // Admin: One-time first-run credential setup (locks automatically once claimed)
  app.post('/api/admin/bootstrap', (req: Request, res: Response) => {
    const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
    if (envPassword) {
      res.status(403).json({
        error: 'Administrator passcode is already configured via environment secrets.',
      });
      return;
    }

    if (readAdminCredential()) {
      res.status(403).json({
        error: 'Administrator account has already been initialized.',
      });
      return;
    }

    const parsed = adminAuthPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please provide a valid email address and a password of at least 8 characters.',
      });
      return;
    }

    const { email, password } = parsed.data;
    const { salt, hash } = hashPassword(password);
    writeAdminCredential({
      email: email.toLowerCase(),
      salt,
      hash,
      createdAt: new Date().toISOString(),
    });

    const token = signSessionToken(email.toLowerCase());
    res.status(201).json({ token, email: email.toLowerCase() });
  });

  // Admin: Login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const parsed = adminAuthPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please enter a valid email and password (minimum 8 characters).',
      });
      return;
    }

    const { email, password } = parsed.data;
    const normalizedEmail = email.toLowerCase();
    const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
    const envEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();

    if (envPassword) {
      const passwordMatches =
        password.length === envPassword.length &&
        crypto.timingSafeEqual(Buffer.from(password), Buffer.from(envPassword));
      const emailMatches = !envEmail || envEmail === normalizedEmail;

      if (!passwordMatches || !emailMatches) {
        res.status(401).json({ error: 'Invalid administrator credentials.' });
        return;
      }

      const token = signSessionToken(normalizedEmail);
      res.json({ token, email: normalizedEmail });
      return;
    }

    const savedCred = readAdminCredential();
    if (!savedCred) {
      res.status(403).json({
        error: 'Administrator account has not been initialized yet.',
      });
      return;
    }

    const isEmailValid = savedCred.email === normalizedEmail;
    const isPasswordValid = verifyPassword(password, savedCred.salt, savedCred.hash);
    if (!isEmailValid || !isPasswordValid) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signSessionToken(savedCred.email);
    res.json({ token, email: savedCred.email });
  });

  // Admin: View all submissions
  app.get(
    '/api/admin/submissions',
    requireAdminAuth,
    (_req: AuthenticatedRequest, res: Response) => {
      const submissions = readSubmissions().sort(
        (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)
      );
      res.json({ submissions });
    }
  );

  // Admin: Update approval status
  app.patch(
    '/api/admin/submissions/:id',
    requireAdminAuth,
    (req: AuthenticatedRequest, res: Response) => {
      const parsed = statusPatchSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Invalid approval status.' });
        return;
      }

      const id = String(req.params.id || '');
      const submissions = readSubmissions();
      const idx = submissions.findIndex((item) => item.id === id);
      if (idx === -1) {
        res.status(404).json({ error: 'Submission not found.' });
        return;
      }

      submissions[idx] = {
        ...submissions[idx],
        approval_status: parsed.data.approval_status,
      };
      writeSubmissions(submissions);
      res.json({ submission: submissions[idx] });
    }
  );

  // Admin: Delete submission
  app.delete(
    '/api/admin/submissions/:id',
    requireAdminAuth,
    (req: AuthenticatedRequest, res: Response) => {
      const id = String(req.params.id || '');
      const submissions = readSubmissions();
      const filtered = submissions.filter((item) => item.id !== id);
      if (filtered.length === submissions.length) {
        res.status(404).json({ error: 'Submission not found.' });
        return;
      }
      writeSubmissions(filtered);
      res.json({ deleted: true });
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Eluru Entrepreneur Club server running on port ${PORT}`);
  });
}

startServer();
