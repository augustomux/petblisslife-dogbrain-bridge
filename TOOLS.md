# TOOLS.md - Pet Bliss Life Content Automation Toolkit

> **Operational memory for content automation.** Read at start of each session. Update when integrating new tools.

---

## Current Capabilities (What Works Today)

| Capability | Status | Details |
|------------|--------|---------|
| Shell commands (bash) | ✅ Full | File ops, git, npm, curl, wget, process management |
| File read/write/edit | ✅ Full | read_file, write_file, patch, search_files |
| Git operations | ✅ Full | commit, push, branch, status, diff |
| HTTP requests | ✅ Full | curl, web_search, web_extract, browser automation |
| Cron jobs | ✅ Full | cronjob tool: create, list, update, pause, resume, remove |
| Image generation | ✅ Via Hermes | `image_generate` tool (FAL.ai FLUX 2 Klein 9B) |
| Vercel deploy | ✅ Full | `vercel` CLI, preview + production, env vars |
| Next.js build | ✅ Full | `npm run build` passes, TypeScript, static export |
| Markdown/frontmatter | ✅ Full | Articles in `content/articles/` with gray-matter compatible format |

---

## Missing / Not Yet Integrated

| Capability | Needed For | Blocker | Next Step |
|------------|------------|---------|-----------|
| **Automated article generation (LLM)** | Phase 1.1: 50 articles | No autonomous LLM loop - requires human prompt per article | Build cron job that calls Hermes with article generation prompt |
| **FAL API direct (CLI)** | Phase 1.2: Batch image gen | `image_generate` only works via Hermes tool, not CLI | Get FAL_API_KEY, add to env, write Node/Python wrapper |
| **Resend/Brevo API** | Phase 2: Email sequences | No API key configured | Create account, get API key, add RESEND_API_KEY env |
| **Pinterest API** | Phase 2: Auto-pin | No developer access yet | Apply for Pinterest Business API access |
| **Video generation (AI)** | Phase 3: Short videos | No video tool integrated | Evaluate: Runway, Pika, HeyGen, Synthesia - pick one |
| **Buffer/Publer/Postiz API** | Phase 3: Social scheduling | No account/API key | Create account on one, get API key |

---

## Integrated APIs & Tools

### 1. FAL.ai (Image Generation) — **ACTIVE via Hermes**
- **Purpose**: Generate article cover images + Pinterest verticals
- **Model**: FLUX 2 Klein 9B (text-to-image)
- **Access**: Via Hermes `image_generate` tool (built-in, no separate key needed)
- **Cost**: Included in Nous subscription
- **Limits**: ~30-60 generations/minute (rate limited by provider)
- **Script**: `scripts/generate-image.js` (wrapper/documentation)
- **Env var**: None needed (uses Hermes built-in)
- **Call pattern**:
  ```javascript
  // Via Hermes tool
  image_generate({
    prompt: "golden retriever puppy gentle treat taking...",
    aspect_ratio: "landscape" // or "portrait", "square"
  })
  ```

### 2. Vercel CLI — **ACTIVE**
- **Purpose**: Deploy previews + production
- **Project**: `amatec-versel/dogbrain-bridge` (aliased to `www.petblisslife.com`)
- **Env vars**: `AFFILIATE_URL` (Production only)
- **Commands**:
  - `npx vercel` → preview deployment
  - `npx vercel --prod` → production
  - `npx vercel env ls` → list env vars
  - `npx vercel curl <url>` → fetch deployed page (bypasses auth)

### 3. Git / GitHub — **ACTIVE**
- **Repo**: `augustomux/dogbrain-bridge` (private)
- **Deploy trigger**: Push to `main` → Vercel auto-deploy
- **Branch strategy**: `main` only for now

### 4. Next.js 16.5 + Tailwind 4 — **ACTIVE**
- **Build**: `npm run build` (Turbopack)
- **Content**: `content/articles/*.md` with frontmatter
- **Images**: `public/images/articles/<slug>/cover.jpg + pin*.jpg`
- **Static pages**: `/privacy`, `/terms` (noindex)

---

## Environment Variables Required

| Variable | Where | Purpose | Status |
|----------|-------|---------|--------|
| `AFFILIATE_URL` | Vercel Production | ClickBank hop link for CTA buttons | ✅ Set |
| `FAL_API_KEY` | Local / CI | Direct FAL API access for batch generation | ❌ Needed |
| `RESEND_API_KEY` | Vercel / CI | Transactional email (Resend) | ❌ Needed |
| `BREVO_API_KEY` | Vercel / CI | Alternative email (Brevo) | ❌ Needed |
| `PINTEREST_ACCESS_TOKEN` | Vercel / CI | Pinterest API for auto-pinning | ❌ Needed |
| `VIDEO_API_KEY` | Vercel / CI | Video generation (Runway/HeyGen/etc) | ❌ Needed |

---

## Content Pipeline Specs

### Article Frontmatter (gray-matter compatible)
```yaml
---
title: "How to Stop a Puppy from Biting: A Complete Guide"
description: "Puppy biting is normal but painful. Learn why..."
date: "2026-12-03"
author: "Pet Bliss Life"
category: "Puppy Training"
tags: ["puppy biting", "bite inhibition", "puppy training"]
image: "/images/articles/how-to-stop-puppy-biting/cover.jpg"
imageAlt: "Golden retriever puppy gently taking a treat..."
affiliateUrl: "https://658e09-2yg-l1i29t2s8b7qa58.hop.clickbank.net"
---
```

### Image Requirements per Article
| Image | Dimensions | Use | Naming |
|-------|------------|-----|--------|
| Cover | 1200×630 (1.91:1) | Article hero, OG image, Twitter card | `cover.jpg` |
| Pinterest 1 | 1000×1500 (2:3) | Pin 1 - main concept | `pin1.jpg` |
| Pinterest 2 | 1000×1500 (2:3) | Pin 2 - technique demo | `pin2.jpg` |
| Pinterest 3 | 1000×1500 (2:3) | Pin 3 - lifestyle/result | `pin3.jpg` |

### Pinterest Pin Data (CSV)
```csv
title,description,link,image
"How to Stop Puppy Biting","Puppy biting hurts but it's normal! Learn the 4-step protocol...","https://petblisslife.com/articles/how-to-stop-puppy-biting","/images/articles/how-to-stop-puppy-biting/pin1.jpg"
```

---

## Scripts Inventory

| Script | Purpose | Status |
|--------|---------|--------|
| `scripts/generate-image.js` | Wrapper doc for image generation | ✅ Created |
| `scripts/generate-article.js` | **TODO** - Generate article from keyword | ❌ Missing |
| `scripts/validate-article.js` | **TODO** - Check frontmatter, links, word count | ❌ Missing |
| `scripts/deploy-preview.js` | **TODO** - Build + vercel preview + report URL | ❌ Missing |
| `scripts/send-email.js` | **TODO** - Resend/Brevo email send | ❌ Missing |
| `scripts/create-pin.js` | **TODO** - Pinterest API create pin | ❌ Missing |
| `scripts/video-script.js` | **TODO** - Convert article to video script | ❌ Missing |

---

## Cron Jobs (Planned)

| Job | Schedule | Purpose | Status |
|-----|----------|---------|--------|
| `daily-article` | `0 9 * * *` (daily 9am) | Generate 1 article + images + deploy preview | ❌ Not created |
| `weekly-pinterest` | `0 10 * * 1` (Mon 10am) | Batch create pins from CSV | ❌ Not created |
| `daily-email` | `0 11 * * *` | Send next email in sequence to subscribers | ❌ Not created |

---

## Cost Estimates (Monthly)

| Service | Tier | Est. Cost | Notes |
|---------|------|-----------|-------|
| FAL.ai (images) | Pay-per-gen | ~$0.003/gen | ~100 images/mo = $0.30 |
| Resend | Free tier | $0 | 3,000 emails/mo free |
| Brevo | Free tier | $0 | 300 emails/day free |
| Pinterest API | Free | $0 | Rate limited |
| Video (Runway) | Standard | ~$12/mo | 100 credits |
| Video (HeyGen) | Creator | ~$24/mo | 15 credits |
| Vercel | Pro | $20/mo | Already have |
| **Total (minimal)** | | **~$20-35/mo** | Mostly Vercel Pro |

---

## Immediate Next Steps (Priority Order)

1. **Get FAL_API_KEY** → Add to local env + Vercel → Enable batch image generation via CLI
2. **Create `generate-article.js`** → LLM prompt that takes keyword → outputs full markdown + frontmatter
3. **Create `validate-article.js`** → Pre-deploy checks (build, frontmatter, word count, links)
4. **Create cron job `daily-article`** → Automates: keyword → article → images → preview deploy
5. **Set up Resend account** → Get API key → Build email sequence
6. **Apply for Pinterest Business API** → Get access token → Build auto-pin script

---

## Quality Checklist (Per Article)

- [ ] 1,200–1,800 words
- [ ] Valid frontmatter (all required fields)
- [ ] Meta description ≤ 160 chars
- [ ] H1 + H2/H3 hierarchy
- [ ] Affiliate CTA in middle + end
- [ ] FTC disclosure near CTAs
- [ ] Cover image (1200×630) saved + referenced
- [ ] 3 Pinterest verticals (1000×1500) saved
- [ ] Pinterest CSV row created
- [ ] `npm run build` passes
- [ ] Preview deploy works
- [ ] No broken internal links

---

## Security Rules

- **Never** commit API keys, tokens, or `.env` files
- **Never** log secrets in terminal output
- **Always** use Vercel env vars for production secrets
- **Always** use `rel="noopener noreferrer sponsored"` on affiliate links
- **Always** run `npm audit` before deploys
- **Backup** before destructive ops (`git stash`, copy dirs)

---

*Last updated: 2026-12-03*
*Next review: After FAL_API_KEY integration*