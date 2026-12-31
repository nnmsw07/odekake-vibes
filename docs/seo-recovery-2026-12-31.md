# SEO recovery — 2026-12-31

## Observed in the Search Console screenshot
- About 90 days (late September–December 27): 60 Google web-search clicks; 3 on December 27. Clicks are not unique users.
- 201 indexed pages / 593 not indexed, versus about 500 indexed earlier in December. The reason breakdown and affected URLs were not available. No claim about causation or recovery in Google's index.
- Existing English fallback exclusion is deliberate (428 pages); retain it. The September baseline in the audit is historical, not the current screenshot.

## Shipped pilot
- 492 spot records and 492 canonical JA routes; 3 missing JA/EN spot pages and sitemap entries added, with new EN copy reviewed against official venue pages.
- 12 dedicated JP search landing pages including those 3, selected for likely useful search intent (not ranked by query impressions, which were unavailable). Above-the-fold unique copy, one H1, address, visit guidance, official website, related canonical links, and existing full app access. Existing GA4 ID retained. Approved AI illustration artwork remains clearly disclosed and is not venue structured data.
- Spot and event hub links use canonical routes; intentional app-detail CTA uses nofollow. Audit now checks normal-link reachability from home, route completeness, both languages, and detects mismatched legacy spot hreflang. Local crawl of 653 sitemap URLs all reachable in at most 3 clicks.
- Existing mood, search, image and seasonal availability tests must remain green; existing indexable English pages remain unchanged. Older app modal snapshots may still have stale opening notes; the new landing copy links to current official information.

## Next (in order)
1. Verify deployed canonical pages and sitemap, then re-submit sitemap and request indexing for a small set of changed high-value pages in Search Console. Do not bulk request indexing of all 593 excluded URLs.
2. Export indexing reasons and representative affected URLs: prioritize indexable pages marked crawled/discovered not indexed, wrong canonical, server error or unexpected noindex. Distinguish deliberate English fallback and duplicate aliases.
3. Fix remaining legacy spot hreflang and migrate further individual pages in small, measured batches; synchronize event venue snapshots when source dates change. Do not blindly run whole-site generators over the latest image/seasonal changes. Regenerate the reviewed pilot only with `node scripts/seo_spot_landing.mjs` from repository root.
4. Compare 7/28-day impressions, clicks, CTR, queries and indexed pilot URLs after crawl; expand content based on real queries.
