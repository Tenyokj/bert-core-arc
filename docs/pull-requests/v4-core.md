# V4 Sponsored Requests: Contract And Rollout Candidate

Base: `arc-usdc-migration`.
Head: `feat/v4-sponsored-requests`.

## Scope

- Isolated immutable prefunded requests, competing applications, Organizer/Jury/
  historical-Community selection, ordered milestones and pull settlement.
- Separate snapshot Membership extension and genuine Hub origin for a NEW
  Factory. Existing Factories/Communities are not upgraded or migrated.
- Fixed 3% earned-only fee routing to the approved existing Treasury; free
  applications/refunds, no investor shares, deposit APY or built-in arbitration.
- Guarded 14-component deployment journal, unknown-result recovery, bytecode/
  authority/provenance checks and read-only client release export.
- Current contract reference catalogue, NatSpec/security reviews, full protocol
  architecture and owner-authored NOTICE headers. Those headers are preserved.
- Existing V2.4 journal helpers gain optional nonce/chain guards covered by
  regression tests; this PR does not execute an existing deployment operation.

## Acceptance And Limits

Latest follow-up: `docs/V4-DEPENDENCY-DECISIONS-2026-12-10.md`.
Ordinary and coverage suites each pass 459 tests (92.19% line coverage).
Official Mocha 12 and matching Hardhat plugins remove the serializer advisory.
Remaining dependency findings are not fixed or dismissed: the owner approved an
exact-lockfile, temporary Arc Testnet-only exception, without real assets,
mainnet approval or transaction authorization. See
`release-config/v4-testnet-dependency-exception-2026-12-10.json`.

Use the dated final candidate acceptance report, not this PR description, for
actual run results. Local mocks/injected TEST wallets are not native Arc/MetaMask.
Slither review gates do not mean zero findings. Dependency advisories remain open;
the candidate must not be described as a clean audit or mainnet-ready release.

No public deployment, old Factory upgrade, Pool allowlist change or revenue-policy
change is authorized by merging this source PR. Public addresses/configuration
come only from separately reviewed canonical deployment receipts.

## Review Order

Review contract trust/settlement boundaries, snapshot/electorate exclusions,
deployment plan and source evidence first. Keep generated references tied to the
exact compiler inputs. Do not copy machine-local artifacts, `.env`, keys or
`node_modules`. The worktree freeze manifest enumerates intended files; it is not
a signed deployment artifact or an authorization to publish.
