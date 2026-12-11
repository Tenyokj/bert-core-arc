# V4 Sponsored Requests: Read-Only Console Candidate

Repository: `Tenyokj/bert-console-arc`.
Base: `arc-console-migration`.
Head: `feat/v4-readonly-indexer`.
Create as **draft** pending public indexer/configuration review.

## Scope

- `/requests` and `/api/v4` read-only pages for explicitly configured V4 roots.
- Chain/Graph-block hash pinning and canonical RPC reconciliation of request
  fields; incomplete/unavailable reads are not converted into successful zeros.
- Distinct request-directory IDs, observed-only metrics and honest settlement
  counters; wallet writes and arbitrary caller-supplied upstream URLs are absent.
- Navigation/sitemap/env-example/documentation integration, retaining V2/V3 paths.

## Acceptance And Publication

The December 10 dependency follow-up retains 7 Moderate findings in Console and
no High/Critical findings in its audit snapshot. This is not a clean audit or a
guarantee of safety. Cross-repository findings have an owner-approved temporary,
exact-lockfile Arc Testnet exception; mainnet, real assets and public sends are
not authorized. See Core `docs/V4-DEPENDENCY-DECISIONS-2026-12-10.md`.

Use final candidate evidence for unit tests, build, lint, unavailable-state
mobile/desktop smoke and actual reader/Graph reconciliation. The local Graph test
is not a public synced endpoint. No local `.env`, `.DS_Store`, private key or
machine-local dependency link belongs in this PR.

Public endpoint/root/start-block configuration is taken from confirmed rollout
receipts, not example addresses. Known dependency advisories remain open. This PR
does not deploy contracts or certify an independently audited/mainnet-ready system.
