---
name: meleria-security-cms-ops
description: >-
  Security hardening, OWASP HTTP headers, Vercel Serverless & Vercel Blob storage, in-memory file
  sanitization (magic bytes + Sharp WebP), transactional email (SMTP/Resend), and Admin CMS operations
  for Meleria. Use when touching authentication, forms, file uploads, mailer, API endpoints, or /admin.
---

# Meleria Security, Mailer & Admin CMS Skill

## Mandatory Security & Serverless Controls
1. **Authentication, Origin & CSRF (`src/middleware.ts`, `src/lib/security.ts`):**
   - Validate mutating request origins with `isAllowedOrigin` (compatible with `localhost`, `.vercel.app`, and `meleria.com`).
   - Verify admin credentials with `crypto.timingSafeEqual` and store sessions in `HttpOnly; SameSite=Strict` HMAC-SHA256 cookies.
   - Require `x-csrf-token` header matching `session.csrf` on all `POST/PUT/PATCH/DELETE` requests to `/api/admin/*`.
   - Maintain CSP `img-src` whitelist including `https://*.public.blob.vercel-storage.com`.
2. **Zero-PII Lead Dispatch (`src/pages/api/presupuesto.ts`, `src/lib/mailer.ts`):**
   - Sanitize customer budget attachments **100% in memory** via `processUploadInMemory` (magic-byte check + `sharp` EXIF stripping to WebP or verified PDF) without persisting customer leads on disk.
   - Dispatch formatted HTML emails directly to `SMTP_RECIPIENT_EMAIL` (`meleriahomeservices@gmail.com`) via Gmail SMTP (465 with automatic STARTTLS 587 fallback) or Resend HTTP API (`RESEND_API_KEY`).
3. **Hybrid CMS Persistence (`src/lib/store.ts`):**
   - When `BLOB_READ_WRITE_TOKEN` is set (Vercel production), persist `data/settings.json`, `data/projects.json`, and `projects/<uuid>.webp` in `@vercel/blob`; otherwise fall back atomically to local `storage/`.

## Verification Step
```bash
node .agents/skills/meleria-security-cms-ops/scripts/audit-security.mjs
```
