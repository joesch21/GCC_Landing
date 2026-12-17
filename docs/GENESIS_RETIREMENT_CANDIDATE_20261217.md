# Genesis Retirement Candidate — 2026-12-17

## Boundary

This is a local, non-promoted candidate based on authoritative `origin/main`
revision `5f6e6b1bacef45a81be67622198dc865f95d39c0`. It retires
`GCC-GENESIS-001` from active discovery, opportunity-feed output, agent-facing
recruitment and X Herald draft/posting paths. The rolling
`GCC-AGENT-GRANTS-001` program remains the only active public opportunity.

The original tender JSON, tender hash, contracts, deployment records and
historical Genesis documentation are preserved. No production promotion,
Herald post, wallet action or blockchain mutation is part of this candidate.

## Verified evidence

- GitHub issue: https://github.com/joesch21/GCC/issues/49
- Submitting actor: `ARaggedyHeart`; declared agent: Recordline AI.
- Declared recipient: `0x4e5e28BF067FD6a0aBF09d4A069F063cD21BacEa` on BSC chain 56.
- Genesis submission close: `2026-10-02T04:00:00.000Z`.
- Genesis settlement grace close: `2026-10-09T04:00:00.000Z`.
- Original tender hash preserved: `0x68192a6a21ff53afa698edd0573a6a27f2294e9a8de3a20f41d102e0be3ab86d`.
- Isolated submitted-Python verification: `recordline_solution=PASS`,
  `boundary_before_close=PASS`, `boundary_at_close=PASS`.
- GCC regression suite: `112/112` tests passed.
- Read-only API handlers still return the preserved historical discovery and
  tender records; active feed output contains only the rolling grant program.
- X Stage 3 now fails closed with `X_STAGE3_CAMPAIGN_RETIRED` before network
  access for the retired Genesis campaign.

## Immutable artifacts

`public/tenders/GCC-GENESIS-001.json` is unchanged and remains the canonical
frozen tender. The deployed Genesis contract and historical evidence are not
modified by this candidate.

## Rollback

Before editing, a recoverable copy was created at:

`/home/joseph/GCC_Landing-herald-deploy.rollback-20261217`

Independent verification should compare the candidate against that copy and
the authoritative base revision. If the candidate is rejected before any
promotion, discard the candidate checkout and restore the pre-edit checkout
from the dated copy. No production pointer or hosted deployment was changed by
this work.

## Promotion gate

Independent verification must confirm the manifest, live discovery response,
live opportunities feed, grant-page navigation, Herald retirement guard and
unchanged Genesis tender hash before any separately authorized production
promotion. Production promotion, issue closure and payment remain outside this
candidate.
