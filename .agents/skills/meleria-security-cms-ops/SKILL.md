---
name: meleria-security-cms-ops
description: >-
  Security hardening, OWASP HTTP headers, file upload verification (magic bytes + Sharp WebP),
  and Admin CMS operations for Meleria. Use when touching authentication, forms, file uploads,
  API endpoints, or /admin features.
---

# Meleria Security & Admin CMS Skill

## Mandatory Security Controls
1. **Authentication & CSRF (`src/middleware.ts`, `src/lib/security.ts`):**
   - Verify credentials with `crypto.timingSafeEqual`.
   - Store sessions in `HttpOnly; SameSite=Strict` HMAC-SHA256 cookies.
   - Require `x-csrf-token` header matching `session.csrf` on all `POST/PUT/PATCH/DELETE` requests to `/api/admin/*`.
2. **File Upload Pipeline:**
   - Inspect binary magic bytes (`detectSafeFileKind`) before processing.
   - Re-encode images via `sharp` to `.webp` (stripping EXIF/GPS metadata) with random UUID filenames.
   - Store customer budget attachments privately in `storage/uploads/leads/` (never inside `public/`), served solely via authenticated `/api/admin/lead-file/[filename]`.

## Verification Step
Run the automated security audit script:
```bash
node .agents/skills/meleria-security-cms-ops/scripts/audit-security.mjs
```
