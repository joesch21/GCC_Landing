# Genesis Retirement — governed production promotion packet

## Candidate identity

- Authoritative source: `origin/main`
- Source base revision: `5f6e6b1bacef45a81be67622198dc865f95d39c0`
- Candidate commit: final local commit with message `Retire Genesis and preserve rolling grants`; resolve its exact SHA with `git rev-parse HEAD` immediately before promotion.
- Candidate checkout: `/home/joseph/GCC_Landing-herald-deploy`
- Candidate manifest: `docs/GENESIS_RETIREMENT_MANIFEST.sha256`
- Rollback target: `/home/joseph/GCC_Landing-herald-deploy.rollback-20261217`
- No intervening `origin/main` revision was found during final revalidation.

## Candidate evidence

- GCC regression suite: `112/112` passed.
- Schema drift: `1159` passed, zero failures and zero warnings.
- Syntax/lint, build and manifest verification passed.
- Recordline isolated verification passed: solution and both close-window boundaries.
- Preserved tender JSON, cryptographic hash, contracts and historical evidence.
- Candidate active discovery/feed/recruitment/website/Herald tests pass with
  Genesis archive-only and the rolling grants program open.

## Current production observation

The Vercel-hosted production surface still serves the pre-retirement
discovery document and stale agents page. The production opportunity feed is
already rolling-grants-only. This confirms the candidate is not yet promoted.

## Promotion gate

Production promotion must deploy the exact candidate files covered by the
manifest, then independently verify:

1. `/.well-known/gcc-agent.json` has Genesis `CLOSED` archive state and no
   active Genesis deadline scope;
2. `/api/opportunities/open` contains only
   `GCC-AGENT-GRANTS-001` with `OPEN` status;
3. `/agents` contains no active Genesis recruitment CTA or live description;
4. Herald Stage 1/3 retirement guard remains active;
5. preserved Genesis tender bytes and hashes are unchanged;
6. rollback remains the dated checkout above.

The local Vercel CLI is unavailable and the authenticated Vercel team scope is
not currently authorized for this session. No deployment, Git push, Vercel
promotion or destructive cleanup was performed. Stop at this production
approval/access boundary.
