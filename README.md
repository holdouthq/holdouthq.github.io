# holdouthq.github.io

Website for **Holdout**: customer reactivation for HVAC and plumbing businesses, billed on measured lift.
Live at https://holdouthq.github.io (GitHub Pages from `main`, no build step).

Business plan, research, outreach drafts and the demo's source: [zwangab91/agency-reactivation](https://github.com/zwangab91/agency-reactivation) (private).

## What's here

| Path | What it is |
|---|---|
| `index.html` | Landing page. CTAs: try the demo, and "Send me my dormant revenue estimate". |
| `demo/index.html` | Dormant Revenue Finder, runs in the browser on synthetic data. **Generated**: do not edit here. Build it from agency-reactivation with `node build.mjs --site <path to this file>`. |
| `count.js` | Anonymous, cookieless demand counter (see below). |
| `scripts/counts.mjs` | Prints the current counts. `node scripts/counts.mjs` (Node 20+). |
| `.github/ISSUE_TEMPLATE/estimate-request.yml` | The inbound request form. Each request is an issue labeled `estimate-request`. |

## How demand is measured

1. **Estimate requests (the key metric):** issues opened with the form. List them at
   https://github.com/holdouthq/holdouthq.github.io/issues?q=label%3Aestimate-request
   The form is public and needs a GitHub account; it tells requesters to share business details only.
2. **Funnel counts:** `count.js` adds 1 to a public counter at [abacus.jasoncameron.dev](https://abacus.jasoncameron.dev)
   (free, no account) for each event: `landing-view`, `demo-view`, `cta-demo`, `cta-estimate`, `demo-cta-estimate`,
   `demo-own-csv`, `demo-export-plan`, `demo-new-synthetic`. Views count once per page load. No cookies, IDs or page
   content are sent. Counting is skipped off `holdouthq.github.io`, and for Do Not Track / Global Privacy Control.
   Set `COUNTER_NAMESPACE = ''` in `count.js` to turn it off.

Caveats: anyone can increment a public counter and bots are not filtered, so treat counts as a rough funnel, and
treat estimate requests and replies as the real signal. Counters expire after six months without a hit.

## Status and next steps

- 2026-12-15: landing page, demo, estimate form and counters live. No requests yet.
- Next: a Holdout business mailbox so contractors without GitHub can ask by email (needs the owner's OK to create an account).
