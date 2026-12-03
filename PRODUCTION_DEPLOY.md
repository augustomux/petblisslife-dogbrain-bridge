# PRODUCTION DEPLOYMENT PROCESS - Pet Bliss Life / dogbrain-bridge

> **Safe, repeatable process for production deployments.** Follow this every time to avoid breaking production.

---

## 🎯 Golden Rules

1. **Never push directly to `main` without verification**
2. **Always run full checks locally first** (`lint` + `build`)
3. **Always deploy to preview first** (`npx vercel`) and verify
4. **Only promote to production** (`npx vercel --prod`) after preview approval
5. **Keep `main` deployable at all times** — no broken commits

---

## 🔄 Standard Deployment Flow

### 1. Local Development & Verification
```bash
cd /c/Users/augusto/Projetos/My_projects/dogbrain-bridge

# Make changes...

# Run ALL checks (must pass)
npm run lint          # ESLint - zero errors
npm run build         # Next.js build - zero errors

# If any check fails → FIX BEFORE COMMITTING
```

### 2. Commit & Push (Triggers Preview Deploy)
```bash
git add -A
git commit -m "type: descriptive message"
git push origin main
```
→ Vercel auto-deploys a **preview** (not production)

### 3. Verify Preview
```bash
# Get preview URL from Vercel output or dashboard
npx vercel curl https://<preview-url>.vercel.app -I

# Check:
# - HTTP 200
# - Security headers present (CSP, X-Frame-Options, etc.)
# - Content renders correctly
# - Affiliate link works
# - /privacy and /terms accessible
```

### 4. Promote to Production (Only After Preview ✅)
```bash
npx vercel --prod
```
→ Deploys to `www.petblisslife.com` (aliased)

### 5. Verify Production
```bash
npx vercel curl https://www.petblisslife.com -I

# Confirm:
# - HTTP 200
# - All security headers active
# - X-Vercel-Cache: PRERENDER (static pages cached)
# - Aliased to www.petblisslife.com
```

---

## 🛡️ Pre-Deploy Checklist (Run Every Time)

| Check | Command | Must Pass |
|-------|---------|-----------|
| Lint | `npm run lint` | ✅ 0 errors |
| TypeScript | `npm run build` | ✅ compiles |
| Build | `npm run build` | ✅ 6 static pages |
| Security headers | `npx vercel curl <url> -I` | ✅ CSP, X-Frame-Options, etc. |
| Affiliate link | Check HTML for `rel="noopener noreferrer sponsored"` | ✅ |
| FTC disclosure | Present near CTAs | ✅ |
| No secrets in repo | `git status` → no `.env*` | ✅ |

---

## 🚨 Rollback Procedure (If Production Breaks)

### Option A: Vercel Dashboard (Fastest)
1. Go to Vercel Dashboard → Project → Deployments
2. Find last working production deployment
3. Click "..." → "Promote to Production"

### Option B: Git Revert + Push
```bash
git revert HEAD          # Creates revert commit
git push origin main     # Triggers new production deploy
```

### Option C: Force Push Previous Commit (Last Resort)
```bash
git push origin <last-good-sha>:main --force-with-lease
```

---

## 🔐 Environment Variables (Production)

| Variable | Location | Value Source |
|----------|----------|--------------|
| `AFFILIATE_URL` | Vercel Dashboard → Settings → Environment Variables | ClickBank hop link |

**Never commit `.env` files.** Add to `.gitignore` (already done).

---

## 📋 Content Pipeline Deployment (Articles)

When adding new articles:

1. **Create article** in `content/articles/<slug>.md` with full frontmatter
2. **Generate images** → save to `public/images/articles/<slug>/`
   - `cover.jpg` (1200×630)
   - `pin1.jpg`, `pin2.jpg`, `pin3.jpg` (1000×1500)
3. **Create Pinterest CSV** → `content/articles/<slug>/pinterest-pins.csv`
4. **Run full checks** (`lint` + `build`)
5. **Commit & push** → preview deploy
6. **Verify preview** → article accessible at `/articles/<slug>`
7. **Promote to production**

---

## 🔧 Vercel Project Settings (Locked In)

| Setting | Value |
|---------|-------|
| Framework | Next.js (auto-detected) |
| Build Command | `npm run build` |
| Output Directory | `.next` (auto) |
| Install Command | `npm install` |
| Node Version | 20.x (auto) |
| Alias | `www.petblisslife.com` |
| Environment Variables | `AFFILIATE_URL` (Production only) |

---

## 🚫 What NOT To Do

| ❌ Don't | ✅ Do Instead |
|----------|---------------|
| Push broken code to `main` | Fix locally, verify, then push |
| Skip `npm run lint` | Run it every time |
| Edit production env vars in code | Use Vercel Dashboard only |
| Commit API keys / `.env` | Use Vercel env vars |
| Force push without `--force-with-lease` | Use `--force-with-lease` only |
| Deploy to prod without preview check | Always verify preview first |
| Remove security headers | They're in `next.config.ts` |

---

## 📅 Automated Daily Pipeline (Future)

When cron jobs are active:

| Job | Schedule | Action |
|-----|----------|--------|
| `daily-article` | 0 9 * * * | Generate article → images → preview deploy |
| `weekly-pinterest` | 0 10 * * 1 | Create pins from CSV |
| `daily-email` | 0 11 * * * | Send next email in sequence |

Each job will:
1. Run in isolated environment
2. Create preview deployment
3. Report URL for manual approval
4. Only promote to prod on explicit approval

---

## 📞 Emergency Contacts

| Issue | Action |
|-------|--------|
| Production down | Check Vercel Dashboard → Functions → Logs |
| Build failing | Run `npm run build` locally, fix, push |
| Security header missing | Check `next.config.ts` headers() function |
| Affiliate link broken | Update `AFFILIATE_URL` in Vercel Dashboard |
| Image 404 | Verify `public/images/articles/<slug>/` exists |

---

## ✅ Current Status (2026-12-03)

- **Production:** https://www.petblisslife.com ✅ Live
- **GitHub:** `augustomux/petblisslife-dogbrain-bridge` ✅ Synced
- **Vercel Project:** `amatec-versel/dogbrain-bridge` ✅ Connected
- **Security Headers:** ✅ All active
- **Pages:** `/`, `/privacy`, `/terms` ✅ Static
- **First Article:** `how-to-stop-puppy-biting` ✅ With images + Pinterest CSV
- **Lint/Build:** ✅ Passing

---

*Last updated: 2026-12-03*
*Next review: After FAL_API_KEY integration for automated images*