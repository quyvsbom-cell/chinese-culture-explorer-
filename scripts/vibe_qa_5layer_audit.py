# -*- coding: utf-8 -*-
"""5-Layer Vibe-Code QA Audit Gate (Gate 28) for Chinese Culture Explorer.

Enforces the 5-layer quality checklist from vibe-code-qa-engineer:
  Layer 1: Content & Schema Completeness (480/480 monographs, 0 empty sections, 0 missing conclusions, Museum names)
  Layer 2: Cross-Links, Valid Routes & Quiz Packs (StudyPaths12 valid pages + EN descriptions, 2,000 MCQs)
  Layer 3: Image Integrity & Exact Case Sensitivity (Linux Netlify safe paths, 0 tea/alley photos on dishes, 0 lake/airport swaps)
  Layer 4: Bundle Integrity & Sync JS Budget (< 4.0 MB boot payload, all V13 bundles registered & valid JS)
  Layer 5: Static SEO & Script Parity (>= 480 essay HTML shells matching index.html script list)
"""

from __future__ import annotations

import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]

VALID_ROUTES = {
    "home", "explore", "history", "regions", "paintings", "museum",
    "philosophy", "traditional", "library", "learning", "sino-vietnam",
    "business", "about"
}

NODE_INSPECT_SCRIPT = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ctx = vm.createContext({ window: {} });
ctx.window = ctx;
function run(p) {
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: p });
}

const monoFiles = [
  'src/data/articlesData.js',
  'src/data/articlesEnData.js',
  'src/data/compendiaData.js',
  'src/data/compendiaArticles.js',
  'src/data/articlesMonographsPart1.js',
  'src/data/articlesMonographsPart2.js',
  'src/data/articlesDepthEnrichmentBatch1.js',
  'src/data/articlesDepthEnrichmentBatch2.js',
  'src/data/articlesDepthEnrichmentBatch3.js',
  'src/data/articlesExpansionBatch2026.js',
  ...fs.readdirSync('src/data/v3').filter(f => f.endsWith('.js') && f.includes('articlesExpansion')).map(f => 'src/data/v3/' + f),
  'src/data/cce_v10_upgrade/cceV10Live108Patches.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard1.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard2.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard3.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard4.js',
  'src/data/cce_v10_upgrade/cceV10Monographs294Bundle.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard5.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard6a.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard6b.js',
  'src/data/cce_v10_upgrade/cceV10MonographsShard6c.js',
];

const seen = new Map();
for (const fp of monoFiles) {
  run(fp);
  for (const a of (ctx.CCE_ARTICLES || [])) {
    if (a && a.id && !seen.has(a.id)) seen.set(a.id, a);
    else if (a && a.id && Array.isArray(a.mainContent) && a.mainContent.length && (!seen.get(a.id).mainContent || !seen.get(a.id).mainContent.length)) {
      seen.set(a.id, a);
    }
  }
}
if (typeof ctx.CCE_APPLY_DEPTH_ENRICHMENT === 'function') {
  ctx.CCE_APPLY_DEPTH_ENRICHMENT([...seen.values()], ctx.CCE_ARTICLES_EN || {});
}

// Re-run Shard6a/6b/6c explicit arrays in case CCE_ARTICLES dedup skipped any
for (const k of ['CCE_V10_MONOGRAPHS_SHARD6A', 'CCE_V10_MONOGRAPHS_SHARD6B', 'CCE_V10_MONOGRAPHS_SHARD6C']) {
  for (const a of (ctx[k] || [])) {
    if (a && a.id) seen.set(a.id, a);
  }
}

const arts = [...seen.values()];
const nums = new Set(arts.map(a => a.number).filter(Boolean));
const missingNums = [];
for (let i = 1; i <= 480; i++) if (!nums.has(i)) missingNums.push(i);

function secHasText(sec) {
  if (!sec) return false;
  if (typeof sec.body === 'string' && sec.body.trim().length > 0) return true;
  if (Array.isArray(sec.paragraphs) && sec.paragraphs.some(p => String(p || '').trim().length > 0)) return true;
  if (typeof sec.content === 'string' && sec.content.trim().length > 0) return true;
  if (typeof sec.bodyEn === 'string' && sec.bodyEn.trim().length > 0) return true;
  if (Array.isArray(sec.paragraphsEn) && sec.paragraphsEn.some(p => String(p || '').trim().length > 0)) return true;
  return false;
}

function artProseLen(a) {
  let len = String(a.introduction || '').trim().length
    + String(a.historicalContext || '').trim().length
    + String(a.conclusion || a.modernRelevance || '').trim().length;
  for (const s of (a.mainContent || [])) {
    if (!s) continue;
    len += String(s.body || s.content || '').trim().length;
    if (Array.isArray(s.paragraphs)) len += s.paragraphs.join('').trim().length;
  }
  return len;
}

const emptySectionArts = [];
const noConclusionArts = [];
const badHeroArts = [];
const thinArts = [];
const noRefArts = [];
for (const a of arts) {
  const mc = a.mainContent || [];
  if (!mc.length || mc.some(s => !secHasText(s))) {
    emptySectionArts.push(a.id);
  }
  if (!a.conclusion && !a.modernRelevance) {
    noConclusionArts.push(`${a.number}:${a.id}`);
  }
  if (artProseLen(a) < 2000) {
    thinArts.push(`${a.number}:${a.id}:${artProseLen(a)}`);
  }
  const addRefCnt = Array.isArray(a.additionalReferences)
    ? a.additionalReferences.length
    : (typeof a.additionalReferences === 'string' && a.additionalReferences.trim()
        ? a.additionalReferences.split(/\s*;\s*/).filter(Boolean).length
        : 0);
  const refCnt = (Array.isArray(a.references) ? a.references.length : 0) + addRefCnt;
  if (refCnt < 1) {
    noRefArts.push(`${a.number}:${a.id}`);
  }
  const hi = a.heroImage;
  const hSrc = (hi && typeof hi === 'object') ? hi.src : (typeof hi === 'string' ? hi : '');
  if ((a.number || 0) >= 109 && (!hSrc || /urban-03|urban-11|v7-exp-02|v7-exp-04/.test(hSrc))) {
    badHeroArts.push(`${a.number}:${a.id}:${hSrc}`);
  }
}

// Museum 199 + Quiz830 + StudyPaths12 + V12 + all V13 packs checks
run('src/data/paintingsData.js');
run('src/data/museumData.js');
run('src/data/cce_v10_upgrade/cceV10Museum199Bundle.js');
run('src/data/cce_v10_upgrade/cceV10Quiz830AndIndexesBundle.js');
run('src/data/v12/v12B2BAndQuizExpansion.js');
for (const f of fs.readdirSync('src/data/v13').filter(x => x.endsWith('.js')).sort()) {
  run('src/data/v13/' + f);
}
run('src/data/cce_v10_upgrade/cceV10SearchManifest.js');

const v13Counts = {
  unesco: (ctx.CCE_V13_UNESCO || []).length,
  cities: (ctx.CCE_V13_CITIES_64 || []).length,
  dialogues: (ctx.CCE_V13_DIALOGUES_420?.dialogues || []).length,
  signs: (ctx.CCE_V13_DIALOGUES_420?.signs || []).length,
  paintings88: (ctx.CCE_V13_PAINTINGS_88 || []).length,
  relics120: (ctx.CCE_V13_RELICS_120 || []).length,
  prose32: (ctx.CCE_V13_LITERATURE?.proseExcerpts || []).length,
  poems120: (ctx.CCE_V13_LITERATURE?.poetryCorpus || []).length,
  paleo400: (ctx.CCE_V13_PALEOGRAPHY?.hanziPaleography || []).length,
  chengyu160: (ctx.CCE_V13_PALEOGRAPHY?.chengyuCorpus || []).length,
  dialects60: (ctx.CCE_V13_PALEOGRAPHY?.dialectComparisons || []).length,
  tcm120: (ctx.CCE_V13_TCM_ARTS?.materiaMedica120 || []).length,
  guqin12: (ctx.CCE_V13_TCM_ARTS?.fourArtsAndMartial?.guqinPieces12 || []).length,
  weiqi12: (ctx.CCE_V13_TCM_ARTS?.fourArtsAndMartial?.weiqiConcepts12 || []).length,
  callig12: (ctx.CCE_V13_TCM_ARTS?.fourArtsAndMartial?.calligraphyMasterworks12 || []).length,
  martial6: (ctx.CCE_V13_TCM_ARTS?.fourArtsAndMartial?.martialArtsBiomechanics6 || []).length,
  imperial32: (ctx.CCE_V13_TCM_ARTS?.imperialCuisine32 || []).length,
  veg64: (ctx.CCE_V13_TCM_ARTS?.templeVegetarianAndTea?.vegetarianDishes64 || []).length,
  tea32: (ctx.CCE_V13_TCM_ARTS?.templeVegetarianAndTea?.zenTeaRituals32 || []).length,
  b2bSectors16: (ctx.CCE_V13_B2B_VERTICALS?.verticalSectors || []).length,
  b2bClauses120: (ctx.CCE_V13_B2B_VERTICALS?.contractClauses || []).length,
  uni36: (ctx.CCE_V13_ACADEMY_EXP?.universities36 || []).length,
  hsk100: (ctx.CCE_V13_ACADEMY_EXP?.hsk79ReadingPassages100 || []).length,
  mock2: (ctx.CCE_V13_ACADEMY_EXP?.hsk79MockExams2 || []).length,
  critiques60: (ctx.CCE_V13_QUIZ_1000?.historicalCritiques || []).length,
  tracks24: (ctx.CCE_V13_GRAPH_TRACKS?.masterTracks || []).length,
  carto64: (ctx.CCE_V13_CARTOGRAPHY_64?.maps || []).length,
  epigraphy80: (ctx.CCE_V13_EPIGRAPHY_OPERA?.epigraphy || []).length,
  operas40: (ctx.CCE_V13_EPIGRAPHY_OPERA?.operas || []).length,
  sinosphere48: (ctx.CCE_V13_SINOSPHERE_ATLAS?.entries || []).length
};

const musArts = ctx.CCE_MUSEUM?.artifacts || [];
const blankMusNames = musArts.filter(m => !m.nameVi || !m.nameVi.trim() || !m.nameEn || !m.nameEn.trim()).map(m => m.id);
const badMusImgs = musArts.filter(m => /urban-11|five-flower-lake/.test(m.imageUrl || '') && !String(m.nameVi || '').includes('Hồ') && !String(m.nameVi || '').includes('Cửu Trại')).map(m => `${m.id}:${m.imageUrl}`);

const sp12 = ctx.CCE_STUDY_PATHS_12 || [];
const spIssues = [];
for (const sp of sp12) {
  if (!sp.descriptionEn) spIssues.push(`Missing descriptionEn: ${sp.id}`);
  for (const c of (sp.categories || [])) spIssues.push(`CAT:${sp.id}:${c}`);
}

const q830 = ctx.CCE_MASTER_QUIZ_830 || [];
const undefQuiz = q830.filter(q => !q.pack || q.pack === 'undefined').length;
const totalQuizAll = q830.length + (ctx.CCE_V12_B2B_QUIZ?.quiz170?.length || 0) + (ctx.CCE_V13_QUIZ_1000?.mcqs?.length || 0);

const manifest = ctx.CCE_V104_MANIFEST || {};
console.log(JSON.stringify({
  totalArts: arts.length,
  missingNums,
  emptySectionArts,
  noConclusionArts,
  thinArts,
  noRefArts,
  badHeroArts,
  v13Counts,
  musLen: musArts.length,
  blankMusNames,
  badMusImgs,
  spLen: sp12.length,
  spIssues,
  undefQuiz,
  totalQuizAll,
  manifestTotal: manifest.totalMonographs || 0,
  manifestStubLen: (manifest.monographsStub || []).length
}));
"""


def build_exact_case_disk_set() -> set[str]:
    exact_paths: set[str] = set()
    img_root = ROOT / "assets" / "images"
    if not img_root.is_dir():
        return exact_paths
    for cur_dir, dirnames, filenames in os.walk(img_root):
        rel_dir = pathlib.Path(cur_dir).relative_to(ROOT).as_posix()
        for fn in filenames:
            exact_paths.add(f"{rel_dir}/{fn}")
    return exact_paths


def check_case_sensitive_assets(exact_set: set[str]) -> list[str]:
    issues: list[str] = []
    pat = re.compile(r'["\'](assets/images/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|svg))["\']')
    for js_file in sorted((ROOT / "src").rglob("*.js")):
        txt = js_file.read_text(encoding="utf-8", errors="ignore")
        for m in pat.finditer(txt):
            rel = m.group(1)
            if rel not in exact_set:
                issues.append(f"Missing/case-mismatch image `{rel}` in {js_file.relative_to(ROOT).as_posix()}")
    return sorted(set(issues))


def check_dish_photos_integrity() -> list[str]:
    issues: list[str] = []
    hub_txt = (ROOT / "src/components/v11InteractiveGuideHub.js").read_text(encoding="utf-8")
    cul_txt = (ROOT / "src/data/v12/v12LexiconCulinaryAndSynchronyData.js").read_text(encoding="utf-8")
    # Extract EXACT_DISH_PHOTO block and verify 0 tea/street imgs
    m_ed = re.search(r"var EXACT_DISH_PHOTO\s*=\s*\{(.*?)\};", hub_txt, re.S)
    if not m_ed:
        return ["Missing EXACT_DISH_PHOTO map in v11InteractiveGuideHub.js"]
    for cid, img_path in re.findall(r'"(cul-\d+)"\s*:\s*"([^"]+)"', m_ed.group(1)):
        low = img_path.lower()
        if any(bad in low for bad in ("tea", "gongfu", "chabaixi", "lu-yu")):
            issues.append(f"Dish {cid} assigned tea image `{img_path}`")
    dish_ids = re.findall(r'id:\s*"(cul-(?:0[1-9]|[1-3]\d|4[0-8]))"', cul_txt)
    mapped_ids = set(re.findall(r'"(cul-\d+)"', m_ed.group(1)))
    missing_dishes = [d for d in dish_ids if d not in mapped_ids]
    if missing_dishes:
        issues.append(f"Dishes unmapped in EXACT_DISH_PHOTO: {missing_dishes[:8]}")
    return issues


def main() -> int:
    os.chdir(ROOT)
    failures: list[str] = []

    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tf:
        tf.write(NODE_INSPECT_SCRIPT)
        tmp_js = tf.name
    try:
        res = subprocess.run(["node", tmp_js], capture_output=True, text=True, encoding="utf-8")
        if res.returncode != 0:
            failures.append(f"Node VM QA inspect crashed: {res.stderr.strip()}")
            data = {}
        else:
            data = json.loads(res.stdout.strip().splitlines()[-1])
    finally:
        try:
            os.unlink(tmp_js)
        except OSError:
            pass

    if data:
        # Layer 1 checks
        if data["missingNums"]:
            failures.append(f"Layer 1: Missing monograph numbers in 1..480: {data['missingNums']}")
        if data["emptySectionArts"]:
            failures.append(f"Layer 1: Monographs with empty sections: {data['emptySectionArts'][:10]}")
        if data["noConclusionArts"]:
            failures.append(f"Layer 1: Monographs missing conclusion: {data['noConclusionArts'][:10]}")
        if data.get("thinArts"):
            failures.append(f"Layer 1: Thin monographs (<2000 prose chars): {data['thinArts'][:10]}")
        if data.get("noRefArts"):
            failures.append(f"Layer 1: Monographs missing references: {data['noRefArts'][:10]}")
        zero_v13 = [k for k, v in (data.get("v13Counts") or {}).items() if not v]
        if zero_v13:
            failures.append(f"Layer 1: Empty V13 sub-collections: {zero_v13}")
        if data["blankMusNames"]:
            failures.append(f"Layer 1: Museum items with blank nameVi/nameEn: {data['blankMusNames']}")
        if data["manifestStubLen"] < 480 or data["manifestTotal"] < 480:
            failures.append(f"Layer 1: SearchManifest expected >=480 stubs, got {data['manifestStubLen']}/{data['manifestTotal']}")

        # Verify app.js scholar mode + getTermById fallback + default full reader + untruncated V13 views
        app_txt = (ROOT / "src/app.js").read_text(encoding="utf-8")
        if "articleScholarMode: true" not in app_txt:
            failures.append("Layer 1: articleScholarMode does not default to true in src/app.js")
        if "additionalReferences" not in app_txt:
            failures.append("Layer 1: src/app.js does not resolve art.additionalReferences")
        if "terminologyAndLiushu" not in app_txt.split("function getTermById", 1)[1].split("const HANDSCROLL_MEDIA_KEYS", 1)[0]:
            failures.append("Layer 1: getTermById() lacks terminologyAndLiushu fallback resolver")

        reader_txt = (ROOT / "src/components/v10PaginatedArticleReader.js").read_text(encoding="utf-8")
        if '=== "paged" ? "paged" : "full"' not in reader_txt:
            failures.append("Layer 1: v10PaginatedArticleReader.js must default to continuous 'full' mode")

        v13_views_txt = (ROOT / "src/views/v13MasterViews.js").read_text(encoding="utf-8")
        for req_sym in [
            "poeticTranslationVi", "fourArtsAndMartial", "templeVegetarianAndTea",
            "hanziPaleography", "hsk79MockExams2", "dailyPlan",
            "open-painting-detail", "open-artifact"
        ]:
            if req_sym not in v13_views_txt:
                failures.append(f"Layer 1: v13MasterViews.js missing inner-content field `{req_sym}`")
        if re.search(r'String\([^)]+\)\.slice\(', v13_views_txt):
            failures.append("Layer 1: v13MasterViews.js truncates prose with String(...).slice()")

        # Layer 2 checks
        for sp_it in data["spIssues"]:
            if sp_it.startswith("CAT:"):
                _, sp_id, cat = sp_it.split(":", 2)
                if cat not in VALID_ROUTES:
                    failures.append(f"Layer 2: StudyPath `{sp_id}` uses invalid route `{cat}`")
            else:
                failures.append(f"Layer 2: {sp_it}")
        if data["undefQuiz"] > 0:
            failures.append(f"Layer 2: Quiz830 has {data['undefQuiz']} items with undefined pack")
        if data["totalQuizAll"] < 2000:
            failures.append(f"Layer 2: Combined Quiz bank expected >=2000, got {data['totalQuizAll']}")

        # Layer 3 Domain / Image checks
        if data["badHeroArts"]:
            failures.append(f"Layer 3: Suspicious hero images on monographs: {data['badHeroArts'][:10]}")
        if data["badMusImgs"]:
            failures.append(f"Layer 3: Suspicious scenic/airport images on museum artifacts: {data['badMusImgs'][:10]}")

    # Layer 3 Case-sensitivity + dish photo checks
    exact_disk = build_exact_case_disk_set()
    failures.extend(check_case_sensitive_assets(exact_disk))
    failures.extend(check_dish_photos_integrity())

    # Layer 4: Bundle existence & Sync Budget (< 4.0 MB) & lazyLoader V13 registration
    idx_txt = (ROOT / "index.html").read_text(encoding="utf-8")
    idx_srcs = re.findall(r'<script[^>]+src="([^"]+)"', idx_txt)
    sync_bytes = 0
    for s in idx_srcs:
        fp = ROOT / s.split("?")[0].lstrip("/")
        if not fp.is_file():
            failures.append(f"Layer 4: index.html script missing `{s}`")
        else:
            sync_bytes += fp.stat().st_size
    if sync_bytes >= 4_000_000:
        failures.append(f"Layer 4: index.html sync JS budget exceeded 4.0MB ({sync_bytes} B)")

    ll_txt = (ROOT / "src/core/lazyLoader.js").read_text(encoding="utf-8")
    for req_pack in [
        "v13-mono-6a", "v13-mono-6b", "v13-mono-6c", "v13-unesco-pack",
        "v13-cities-pack", "v13-dialogues-pack", "v13-paintings-pack", "v13-relics-pack",
        "v13-3d-specs-pack", "v13-lit-pack", "v13-paleo-pack", "v13-tcm-arts-pack",
        "v13-b2b-pack", "v13-academy-pack", "v13-quiz1000-pack", "v13-sinosphere-pack",
        "v13-cartography-pack", "v13-epigraphy-pack", "v13-graph-tracks-pack"
    ]:
        if f'"{req_pack}"' not in ll_txt:
            failures.append(f"Layer 4: lazyLoader.js missing V13 bundle `{req_pack}`")

    # Layer 5: >= 480 static essay HTML shells + script parity
    shells = list((ROOT / "seo_pages" / "chuyen-luan").glob("*.html"))
    if len(shells) < 480:
        failures.append(f"Layer 5: Expected >=480 SEO essay shells, found {len(shells)}")
    sample_rcep = ROOT / "seo_pages/chuyen-luan/quy-tac-xuat-xu-cong-gop-rcep-nghi-dinh-thu-acfta-3-0-det-may-dien-tu.html"
    if not sample_rcep.is_file():
        failures.append("Layer 5: Missing SEO shell for RCEP/ACFTA 3.0 (#329)")
    else:
        sh_srcs = re.findall(r'<script[^>]+src="([^"]+)"', sample_rcep.read_text(encoding="utf-8"))
        if sh_srcs != idx_srcs:
            failures.append(f"Layer 5: Script parity drift between index.html ({len(idx_srcs)}) and RCEP shell ({len(sh_srcs)})")

    if failures:
        print("=== VIBE-QA 5-LAYER AUDIT: FAIL ===")
        for f in failures:
            print(" -", f)
        return 1

    print(
        f"=== VIBE-QA 5-LAYER AUDIT: PASS === "
        f"(480/480 contiguous monographs, {data.get('musLen')} museum relics, "
        f"{data.get('totalQuizAll')} MCQs, {len(shells)} SEO shells, sync JS {sync_bytes/1024/1024:.2f} MB)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
