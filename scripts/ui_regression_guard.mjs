import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const config = read('config.js');
const app = read('app.js');
const styles = read('styles.css');
// Hero Audit runtime is intentionally split between the lightweight loader and
// hero-audit-guard-core.js. Guard the effective source instead of only the loader,
// otherwise valid runtime fixes in the core are reported as regressions.
const heroGuard = `${read('hero-audit-guard.js')}\n${read('hero-audit-guard-core.js')}`;
const plans = read('plans/index.html');
const plansCss = read('plans/plans.css');
const magazineCss = read('magazine/magazine.css');

const home = read('index.html');
const homeMagazine = home.slice(home.indexOf('<section class="magazine-preview'),home.indexOf('<section class="experience-features'));
const articleImages = [...homeMagazine.matchAll(/<img src="([^"]+)"/g)].map(m=>m[1]);
const checks = [
  ['Home spot and experience card images stay flush at the top with uneven text', /\.trending-card,\.experience-feature-card\s*\{\s*display:flex;\s*flex-direction:column;\s*align-items:stretch;\s*justify-content:flex-start;/.test(styles) && /\.trending-card>\.trending-media,\.experience-feature-card>\.experience-feature-media\s*\{\s*flex:0 0 auto;\s*width:100%;/.test(styles)],

  ['Home article covers are visible without JavaScript or Places', articleImages.length === 11 && !/data-hero-clean|data-media-spot/.test(homeMagazine) && !home.includes('id="magazine-preview-hero-clean"')],
  ['All home article covers use distinct existing local assets', new Set(articleImages).size === articleImages.length && articleImages.every(src => src.startsWith('/assets/') || src.startsWith('/images/')) && articleImages.every(src => fs.existsSync(path.join(root,src.slice(1))))],

  ['STEP 1 full-bleed mood cards stay enabled', config.includes('kibun-ui-v201909') && config.includes('aspect-ratio:1.38/1!important')],
  ['STEP 1 supporting mood photo stays full-card', config.includes('.mood-card-secondary .mood-photo') && config.includes('inset:0!important')],
  ['Selected mood cards never restore the white text panel', config.includes('.mood-photo-card.selected .vibe-text') && config.includes('background:transparent!important') && config.includes('text-shadow:0 1px 10px rgba(0,0,0,.34)!important')],
  ['STEP 2 labels reserve the selection-control column', styles.includes('v20.19.5 — STEP 2 label/circle collision guard') && styles.includes('word-break:normal!important') && styles.includes('-webkit-line-clamp:2!important') && styles.includes('grid-column:3!important')],
  ['Family parent-day collection keeps dedicated class', config.includes('family-parent-day')],
  ['Family parent-day collection keeps approved hero path', config.includes("/assets/editorial/parents-eat-well.webp")],
  ['Family parent-day label still exists in collection data', app.includes('親も楽しい日に')],
  ['Approved parent-day hero asset exists', fs.existsSync(path.join(root, 'assets/editorial/parents-eat-well.webp'))],
  ['Plan hub links keep their navigation source', plans.includes('source=plan_library') && plans.includes('source=plan_mood_visual')],
  ['Plan and magazine trust footers stay readable on mobile', plansCss.includes('v20.19.7 — trust footer layout') && magazineCss.includes('v20.19.7 — trust footer layout') && plansCss.includes('grid-template-columns:1fr;') && magazineCss.includes('grid-template-columns:1fr;') && plansCss.includes('font-size:13px') && magazineCss.includes('font-size:13px')],
  ['Plans and Magazine use the canonical three-circle Kibun mark', plansCss.includes('v20.19.8 — canonical Kibun three-circle brand mark') && magazineCss.includes('v20.19.8 — canonical Kibun three-circle brand mark') && plansCss.includes('box-shadow:-12px 0 0 #7d9874,12px 0 0 #d7b24b') && magazineCss.includes('border-radius:50%')],
  ['Hero Audit spot detail uses the full mobile viewport and hides the dock while open', styles.includes('v20.19.13 — Hero Audit mobile detail uses the viewport') && styles.includes('max-height:calc(100dvh - 16px)') && styles.includes('.hero-audit-mode.hero-audit-spot-open .hero-audit-dock') && heroGuard.includes('installHeroAuditSpotOpenState') && heroGuard.includes("classList.toggle('hero-audit-spot-open'")],
  ['Plan close returns hub-origin deep links to /plans/', heroGuard.includes("PLAN_HUB_SOURCES=new Set(['plan_library','plan_mood_visual'])") && heroGuard.includes("location.assign('/plans/')")],
  ['Plan close preserves browser history when opened from plans hub', heroGuard.includes('cameFromPlansHub()&&history.length>1') && heroGuard.includes('history.back()')],
  ['Escape/cancel from hub-origin plan also returns to plans', heroGuard.includes("planDialog.addEventListener('cancel'") && heroGuard.includes('returnToPlans();')],
  ['Guide-origin spot close returns to the originating guide', app.includes('function guideReturnUrlForSpot()') && app.includes("location.pathname.startsWith('/spots/')") && app.includes("ref.pathname.startsWith('/guide/')") && app.includes("addEventListener('click',closeSpotDialog)") && app.includes("dialog.addEventListener('cancel'") && app.includes("history.back()")],
];

const failed = checks.filter(([, ok]) => !ok);
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
}

if (failed.length) {
  console.error(`\nUI regression guard failed: ${failed.length} check(s).`);
  process.exit(1);
}

console.log('\nKibun UI regression guard: PASS');
