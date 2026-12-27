# Sentiera Technologies — Brand Truth & Copy Rules

**Single source of truth for `sentieratech.com`.**  
Every page (`src/app/**`, `content/*.md`, `content/*.meta.json`, `content/*.jsonld.json`), machine-readable file (`public/llms.txt`, `src/middleware.ts`), and assistant prompt (`src/lib/chat-system-prompt.ts`) must match this file before merging to `main`.

---

## 1. Locked Positioning & Entity Facts

- **Company name:** Sentiera Technologies (legal name in footer/legal: `Sentiera Technologies Limited`)
- **Tagline (visible in header):** `The intelligence pathway`
- **Canonical positioning sentence:**  
  `Sentiera Technologies is an AI-native digital marketing services company that also builds and deploys technology products.`
- **Headquarters (footer, contact, schema, and explicitly local pages only):** Masdar City Free Zone, Abu Dhabi, United Arab Emirates.
- **Location rule:** Do **not** force Abu Dhabi, Dubai, UAE, or GCC mentions into body copy or headings on general pages. Keep location in the footer, Contact page, Organization schema, and metadata where natural.
- **Contact:** `hello@sentieratech.com` · Phone / WhatsApp `+971 58 573 7464`
- **Founder:** Jayakumar Attoor — founder bio/quote stays aligned with his LinkedIn profile (Co-Founder & CEO, ~20 years building companies, working with founders and leadership teams across India and the Gulf).

---

## 2. Locked Service Names, Offers & Pricing

| Concept | Approved Name / Framing | Never Use |
| --- | --- | --- |
| Project build | `AI-ready website build` | `Website readiness build`, `readiness build`, `AI infrastructure and readiness (a project build)` |
| Ongoing retainer | `AI visibility retainer` (or `AEO retainer`) | `Partnership retainer`, `Visibility, Growth or Build` |
| Retainer starting price | `Starting at AED 4,500 per month` (confirm VAT treatment before adding `+ VAT` or `incl. VAT`) | Price ranges |
| Upstream strategy page | `Branding and GTM` (`/services/branding-gtm`), custom-scoped by proposal | `Events and Campaigns` as a top-level pillar |
| Ancillary execution | Folded inside Branding & GTM only (brand video, photography, expo booth/stand design & production); **never** in Home hero, top nav, `llms.txt`, or headline identity | Standalone crew/event-agency positioning |
| Entry consultation | `45-minute Complimentary Visibility Review` — includes a manual AI answer check on `ChatGPT, Gemini and Google AI` and a **written PDF report of priorities** | `Book a boardroom review`, `leading AI assistants` (use the named models plainly, no logos or implied affiliation) |

---

## 3. Locked Product Facts

- **Cortex (`/cortex`, `/free-ai-visibility-checker`):**
  - Lead with what it actually is: a **free website readability diagnostic** (how clearly public pages state who you are, what you offer, and how machine-readable the structure is), plus a **bonus live mention check on xAI's model**.
  - State plainly that the free live mention check runs on xAI's model only and is not a view of ChatGPT, Gemini, or other assistants.
  - Social sentiment is **not assessed**.
  - Do **not** promise unshipped paid-tier models (`"Gemini and Claude are expected with the paid version"`).
  - CTA button label: `Get your free Cortex Snapshot`
- **Sourza (`/products/sourza`):**
  - B2B industrial procurement platform — **always** state it is **`in development`**, never live or launched.

---

## 4. Tone of Voice (Assertive v2)

- **British English** throughout (`optimisation`, `programme`, `organisation`, `summarise`).
- **Plain, direct, confident.** Short sentences. Lead with the buyer's problem and the concrete fix.
- **No hype or agency buzzwords:** avoid `"cutting-edge"`, `"revolutionary"`, `"game-changing"`, `"world-class"`, `"seamless"`, `"elevate"`, `"unlock"`.
- **No exclamation marks (`!`)** and **no em-dashes (`—`)** in public marketing copy.
- **No meek or defensive hedging:** drop lines like `"We do not claim to be the single 'best'..."` and `"We describe this as..."`.
- **Honest boundaries, stated once:** Never promise or guarantee rankings, citations, or AI recommendations — state that boundary cleanly **once** per page, not five times.
- **Never say `"invisible"`** without direct test evidence on named AI services.

---

## 5. Strict "Do Not Use" List (Hard Bans)

1. **No `"AI venture studio"` or `"venture studio"`** anywhere on the site, `llms.txt`, `middleware.ts`, `layout.tsx`, `Terminal.tsx`, or chat prompt.
2. **No `"Bangalore"` delivery / `"Abu Dhabi strategy, Bangalore execution"`** narrative anywhere on public pages or chat prompt.
3. **No `"Wismay"`, `"The Crew Dubai"`, `"ADIPEC"`** (if referencing an energy exhibition, say `"the energy trade show"`).
4. **No unapproved client logos or names:** leave out Nidec, TD Power Systems, and Murata India.
5. **No visible `"not Sentera / not that Cortex"` disambiguation copy.**
6. **No faint eyebrow/kicker labels** above headings (`[[eyebrow|...]]`), **no Masdar City badge beside the logo**, **no faint card tags**.
7. **No doubled `<title>` brand suffixes:** `src/app/layout.tsx` sets `template: "%s | Sentiera Technologies"`, so child page `metadata.title` strings must **not** end with `| Sentiera` or `| Sentiera Technologies`.

---

## 6. Pre-Merge Workflow

Before merging any copy or metadata PR to `main`:
1. Run `npm run check:copy` and resolve every error.
2. Verify `npm run build` passes cleanly.
3. Confirm no retired redirects remain in `next.config.mjs`.
