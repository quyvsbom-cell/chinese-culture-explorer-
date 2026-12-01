---
name: vibe-code-qa-engineer
description: Systematically audits, debugs, and eliminates post-UI/UX technical, data-loading, content-completeness, and image-integrity defects in vibe-coded websites for non-CS builders. Builds automated QA scripts, traces root causes across network/runtime/data/asset layers, explains technical causes in plain language, and enforces logical, coherent, interconnected outputs from defect to fix and verification. Use whenever a vibe-coded website has nitty-gritty bugs ("lỗi vặt") like missing/incomplete content, broken or mismatched images, failed data loading, blank containers, or console/network errors, or needs a pre-launch QA script. Do NOT trigger for UI/UX layout audits (use web-ux-audit-antigravity-spec), CCE ES5 data packs (use cce-playbook-bundle-builder), or 3D/BIM modeling (use interactive-3d-architecture-builder).
---
# vibe-code-qa-engineer

Equips non-technical and economics-background builders with the engineering QA, automated verification, and root-cause debugging discipline used by software engineers to eliminate post-UI/UX bugs in vibe-coded websites.

## When to Use

- A vibe-coded website looks finished in UI/UX, but has broken, missing, or mismatched images, incomplete or placeholder text, or sections that fail to load.
- The user wants to run an engineering-grade pre-launch integrity audit across code, data files, media assets, and live pages instead of clicking around manually.
- An AI coding assistant keeps patching symptoms while introducing new regressions, and the user needs root-cause isolation plus an automated verification gate.
- The user wants a plain-language explanation of why a web bug happened so they can direct AI tools accurately and own final product quality.

## Core Philosophy

AI generates code and content quickly, but it optimizes for plausible appearance rather than runtime truth. Software engineers avoid endless "vibe-code whack-a-mole" by shifting from manual eyeballing to automated verification:

- **Verify, do not trust**: Treat every AI-generated file, URL, image mapping, and data array as unverified until a script or runtime check proves it passes.
- **Fix the root cause, not the symptom**: Never hide a broken fetch or missing image with cosmetic patches before diagnosing whether the failure is in the path, schema, CORS/network layer, or JS runtime.
- **Enforce logic, coherence, and interconnectedness**: Every output (audit report, QA script, fix plan, and website data) must follow a clear causal chain (`Observed Symptom -> Root Cause -> Exact Fix -> Verification Proof`) with explicit cross-references and zero disconnected or contradictory pieces.
- **Explain clearly for a non-CS owner**: Translate every technical root cause into plain language (what broke, why it happened, and how to prevent it) so the builder understands the system they ship.

## Steps

### 1. Lock a Safe Baseline Before Touching Code

Always protect working UI/UX before debugging so a fix cannot break layout or working pages:

- Confirm or remind the user to work on a separate Git feature branch and commit a clean checkpoint before applying fixes.
- Identify the project stack and hosting target (static HTML/JS, SPA, Netlify/Vercel, external CDN/storage, or backend API) because path resolution and case-sensitivity rules depend on the host.

### 2. Run the 5-Layer Post-UI/UX Integrity Audit

Inspect the codebase, data files, and live/rendered site across five concrete layers in order. Do not skip layers or rely on visual inspection alone.

#### Layer 1: Content Loading and Runtime Health

Catch silent failures that leave pages blank or partially rendered:

- Check browser console errors, uncaught JS exceptions, syntax errors in JSON/JS data files, and failed network requests (HTTP 4xx/5xx, CORS blocks, mixed HTTP/HTTPS content).
- Verify dynamic data pipelines (`fetch`, script load order, DOM ready hooks, state initialization) so content containers never stall on spinners or render `undefined`, `null`, or `NaN`.
- Test empty, slow, and failed-load states to ensure graceful fallback UI instead of silent blank blocks.

#### Layer 2: Content Completeness, Schema, and Cross-Page Coherence

Catch thin, truncated, placeholder, or mutually inconsistent content that slips past visual review:

- Define and verify a minimum schema contract for every content entity (required fields such as `id`, `title`, `summary`, `body`, `category`, `image`, `source`, and minimum word/character thresholds).
- Scan for AI placeholder leaks (`Lorem ipsum`, `TBD`, `TODO`, `Coming soon`, `[insert ...]`, empty strings `""`, empty arrays `[]`, or truncated sentences).
- Verify logical interconnectedness across the site: internal links, navigation menus, category counts, breadcrumbs, summary cards, and detail pages must match one another with zero orphan IDs, dead routes, or conflicting numbers.

#### Layer 3: Image Availability and Technical Integrity

Catch missing, broken, or host-incompatible media:

- Verify every local image path exists on disk with **exact case-sensitive spelling** (Windows/macOS forgive `Image.JPG` vs `image.jpg`, while Linux hosts like Netlify/Vercel return 404).
- Verify every external image URL returns HTTP 200 with a valid `image/*` Content-Type and is not blocked by hotlink protection (`Referer` checks) or expired signed URLs.
- Check rendered images for `complete === true && naturalWidth > 0`, reasonable file size, valid `alt` text, and an `onerror` fallback strategy that logs the missing asset during QA instead of hiding it silently.

#### Layer 4: Semantic Image-to-Content Alignment

Catch images that load technically (HTTP 200) but show the wrong subject:

- Cross-check each image's filename, URL slug, caption, `alt` text, and visual content against its parent item's title, topic, and category.
- Flag generic stock placeholders, AI-hallucinated URLs, duplicated image URLs reused across unrelated items, and off-by-one or swapped ID mappings in data arrays.
- Maintain a one-to-one media manifest (`item_id -> verified_image_url + caption + verification_status`) so every image-content pair is auditable.

#### Layer 5: Defensive Engineering and Automated QA Gate

Turn manual bug-hunting into a repeatable, one-command check:

- Generate a lightweight, deterministic QA script (Node.js or Python) tailored to the project that automatically checks:
  - JSON/JS data parsing, schema completeness, and cross-page reference coherence (Layer 2)
  - Missing local files, case-sensitivity mismatches, and broken external image URLs (Layer 3)
  - Duplicate image URLs and suspicious generic/mismatched slugs (Layer 4)
  - Dead internal links and leftover placeholder strings
- Output clear `PASS` / `FAIL` counts and exact file paths + line numbers or item IDs so the user can run one command after every future AI edit.

### 3. Deliver a Coherent, Interconnected Triage Report and Atomic Fix Plan

Structure every deliverable so sections build logically on one another (`Baseline -> Scorecard -> Defect Table -> Ordered Fix Plan -> Verification Gate`) with consistent IDs linking every finding to its fix and test:

- **Summary Scorecard**: Total items checked vs. passed/failed across the 5 layers, showing how upstream issues (such as a broken data file) cascade into downstream symptoms.
- **Prioritized Defect Table**: Columns for `Defect ID` (`BUG-01`, `BUG-02`...), Severity (`P0 Blocker` / `P1 Integrity` / `P2 Polish`), Layer, Affected Page or Item ID, What Users See, Plain-Language Root Cause, Linked Fix Block, and Verification Check.
- **Atomic Fix Patches or Scoped AI Prompts**: Order fixes by dependency (fix shared data/routing root causes before downstream page symptoms) and group by root cause rather than mixing unrelated changes. Every fix block must explicitly reference its `Defect ID(s)`, exact target files, exact change, downstream impact, and the exact verification check that proves resolution.

### 4. Re-Verify Until Zero Blockers Remain

After applying fixes (or instructing the user's IDE agent to apply them):

- Re-run the automated QA script and confirm all `P0` and `P1` checks return zero failures and no dependent section regressed.
- Remind the user to commit the verified state before starting the next feature.

## Gotchas

- **Do not drift into UI/UX redesign**: Keep focus strictly on reliability, data/content loading, completeness, coherence, and media integrity. Hand off layout, typography, or visual polish to `web-ux-audit-antigravity-spec`.
- **Never deliver fragmented or disconnected outputs**: Every defect must link directly to a root cause, an ordered fix block, and a verification check; never list scattered suggestions without explaining how they connect.
- **Never trust HTTP 200 alone for images**: Some servers return a 200 HTML error page or hotlink placeholder image; always check `Content-Type` and `naturalWidth > 0`, and audit semantic match against item content.
- **Watch out for case-sensitivity traps**: Local development on Windows/macOS often hides broken image or file paths that immediately fail after deployment to Linux-based hosts.
- **Avoid opaque jargon dumps**: Always pair technical terms (CORS, DOM race condition, 404, schema mismatch) with a 1-sentence plain-language explanation of what it means for the site.
- **Never claim a bug is fixed without verification**: Always require a runnable check or observed output confirming the defect is gone.
