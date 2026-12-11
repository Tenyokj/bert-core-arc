![Bert V2.4 rollout and V3.2.1](https://img.shields.io/badge/Bert-V2.4_rollout%20%2B%20V3.2.1-0F766E)
![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-green)
![Hardhat](https://img.shields.io/badge/Hardhat-3.x-yellow)
![Solidity](https://img.shields.io/badge/Solidity-^0.8.20-orange)
![Arc](https://img.shields.io/badge/Arc-Testnet-1D4ED8)

![LOGO](/docs/assets/banner.png)

# BERT

Current Solidity reference: [all contracts, interfaces, libraries and utilities](contracts/BERT/docs_contracts/README.md), organized into V2/shared, V3 and V4. The catalogue is generated from exact current compiler input and checked with `npm run docs:contracts:check`; it is source documentation, not evidence that local V4 is publicly deployed.

BERT is programmable stablecoin-native funding infrastructure for transparent grant allocation, treasury coordination, and milestone-based capital release.

Explore indexed testnet activity in [BERT Console V0.1.0 Beta](https://bertdao-console.vercel.app) ([source](https://github.com/Tenyokj/bert-console-arc)). The console is read-only; contract state and transaction receipts remain authoritative.

Arc Testnet rollout: [V2.4 transparent treasury and protocol revenue](docs/V2.4-ARC-TESTNET-RELEASE.md).
FundingPool 2.0.0 and immutable ProtocolRevenueTreasury 1.0.0 are deployed;
V2 is active, Graph v0.4.0 and both clients are verified. The 20% eligible-fee
policy is **active since November 27, 2026, 10:03:38 UTC (block 74359134)**. Receipt, RPC state and
Graph/client proxies confirm activation. V2.4 is delivered and activated for
testnet; a public revenue pilot remains recommended follow-up,
not claimed acceptance. V3.2.1 contracts are unchanged. Current addresses are in
the deployment manifest; the pre-V2.4 snapshot is retained separately for history.
The [release configuration/runbook](docs/V2.4-RELEASE-CONFIGURATION.md) records
owner-selected testnet terms and offline validation; it is not public-write approval.

Local development, **not deployed**: [V4 Sponsored Requests](docs/V4-SPONSORED-REQUESTS-SPEC.md)
targets organizer/jury/community-selected work with milestone payments. An isolated
delivery kernel, immutable Jury policy and prefunded Organizer/Jury request selection
exist locally. A separate [historical Membership extension](docs/V4-COMMUNITY-SNAPSHOT.md)
now records the complete eligible electorate for new Communities; Community
ballots/quorum are implemented locally through the separate
[Community-sponsored policy and fixed-origin path](docs/V4-COMMUNITY-POLICY.md).
The client, separate Graph indexer and read-only Console are implemented and
tested locally; public infrastructure/client activation are not deployed.
Existing public Communities are unchanged.
The [V4 fee policy/router](docs/V4-PROTOCOL-REVENUE.md) is implemented locally:
owner-approved testnet commission is 3% of accepted gross, all V4 fee to the existing
Treasury. No public V4 deployment or change to V2.4 economics is implied.
The [NatSpec pass](docs/V4-NATSPEC-REVIEW.md) covers V4 and its new snapshot/origin
dependencies, with unchanged-token/ABI checks. The final
[local contract acceptance](docs/V4-CONTRACT-ACCEPTANCE.md) is complete: 456 ordinary
and 456 coverage tests passed in that dated contract acceptance. Subsequent client/
indexer checks are local, not a public rollout. The new
[controlled rollout tooling](docs/V4-CONTROLLED-ROLLOUT.md) creates isolated
infrastructure without upgrading old Factories or changing the Pool allowlist.
The [5 December bounded client QA](docs/V4-CLIENT-QA.md) passes 459 ordinary and
459 coverage tests, production-browser Organizer/Jury/Community scenarios and
actual Graph/reorg/replay/Console integration. It is local, not a public release.
The subsequent [release-guard regression](docs/security-reports/v4-release-guard-2026-12-05.json)
adds chain-bound Arc intents and a verified manifest exporter, with 309 frontend
tests and repeated local production-browser flows. Its shipped public manifest
remains null. The [snapshot Community creation client](docs/V4-SNAPSHOT-CREATION-CLIENT.md)
now implements three separate setup transactions and exact-hash recovery locally.
The subsequent Member UI entry/exit rehearsal on 10 December passed with 321
frontend tests and 3 setup +21 membership receipts; public rollout remains pending.
Old V3 Factory routes/defaults are unchanged. The separate complete
order rehearsal retains its 6 December evidence date, not a fresh 10 December run.
The subsequent owner-approved beneficiary-conflict fix intentionally changes local
V4 logic/API: fixed Treasury payees cannot review through Jury/Community voting.
Historical documentation-only evidence is preserved separately from this change.
Coverage and deployment-size checks are [separate mandatory checks](docs/TESTING.md#v4-coverage-and-deployment-size-checks):
all scenarios run under instrumentation, while actual EVM sizes use uninstrumented
artifacts. Hub-origin code storage remains bounded and exact-byte verified.
See the [kernel review](docs/V4-KERNEL-SECURITY-REVIEW.md) and
[Jury review](docs/V4-JURY-SECURITY-REVIEW.md). The current layout/selection review is
[here](docs/V4-REQUESTS-SECURITY-REVIEW.md); earlier reports preserve pre-refactor evidence.
Public V2/V3 deployments and settings are unchanged; no arbitration or mainnet release is promised.
The [cross-layer High review](docs/SLITHER-HIGH-REVIEW-2026-12-02.md) explains all
reviewed raw High results, explicit authority assumptions and the reproducible
`npm run security:slither` local gate. Passing it is not an independent audit.

The protocol keeps proposal intake, voting rounds, treasury accounting, and staged grant distribution onchain. Economic flows are USDC-native: proposal deposits, vote commitments, treasury balances, reserve accounting, and grant payouts all settle in USDC-compatible units.

The V2/V3 voting model can enforce a configured verification-attestation gate through a dedicated verifier contract. V2/V3 funding votes are capital-weighted in USDC, and the configured V2 per-pledge cap applies when enabled. V4 Community decisions instead use one eligible historical Member address per vote, not USDC weight. Current testnet Demo attestations are not proof of personhood; the planned production policy is described below.

## Verification By Network

### Current Arc Testnet

The public dApp is in active development on Arc Testnet. It uses an explicitly labelled **Demo verification** path so every testnet wallet can exercise the real on-chain `PoPVerifierUpgradeable` gate, protected actions, and voting flows. Demo verification is not proof of personhood and must never be treated as Sybil resistance or an identity check. Its signed provider ID is `BERT_TESTNET_DEMO`.

### Planned Mainnet

Demo verification is disabled for mainnet deployments. The production policy is World ID proof-of-personhood: the backend verifies a World proof, binds one World nullifier to one BERT wallet, and only then signs the on-chain payload. The Solidity contract intentionally stays provider-agnostic; it verifies the trusted backend signature, expiry, nonce, and wallet binding rather than embedding a vendor SDK.

See the public [Testnet Guide](https://bertdao.vercel.app/testnet-information) before using the Arc deployment.

## Problem

Traditional grant programs are often opaque, manual, slow to execute, and difficult to audit. Treasury coordination is fragmented across forms, spreadsheets, chat approvals, and offchain payout operations.

## Solution

BERT turns grant allocation into programmable treasury flow:

1. Builders create proposals with a stake-backed submission flow.
2. Participants commit USDC voting weight during funding rounds.
3. A pledge is bound to one selected idea for that round, not donated to a general winner pool.
4. The highest-supported idea that meets its disclosed post-fee minimum funding target is selected.
5. Losing pledges are refundable by their original voters. If no idea is viable, every pledge is refundable.
6. The fee rate is fixed when a round opens. In V2.3, the fee moves to reserve proportionally with each released author tranche, not all upfront.
7. In V2.3 backer-governed rounds, the viable winner receives 20% / 40% / 40% net-grant releases; eligible winning backers review proof before later tranches unlock, and the corresponding fee vests progressively.

Each V2 round snapshots its milestone mode when it starts. Legacy reviewer-governed rounds retain 30% / 40% / 30%; upgrading the implementation does not rewrite an existing round. See [current release and payout modes](docs/CURRENT-RELEASE.md).

Historical V3.1 gap: a distinct Member execution recipient can review if it supported the winner. The fix is deployed in V3.2 and retained in V3.2.1 (Manager 2.0.1), preserving financial refund rights. Existing immutable V3.1 Communities retain the old behavior. See the [security review follow-up](docs/SECURITY-REVIEW-V3.1.md).

The **Community Layer V3.2.1, deployed on Arc Testnet on 25 October 2026,** ([release scope](docs/V3.2-RELEASE.md)) uses Manager 2.0.1 and requires [Admin quorum for every execution tranche](docs/V3.2-TRANCHE-QUORUM.md), with seven-active-day payment expiry and unpaid-budget refunds. These rules apply to new V3.2 Communities, not existing immutable V3.0/V3.1 instances. See the [deployment record](docs/V3.2.1-ARC-TESTNET-RELEASE.md).

## Why Arc

BERT is designed for Arc’s stablecoin settlement infrastructure.

Arc is not presented here as “just another EVM” or a “cheap chain”. The fit is that Arc is a stablecoin-native execution environment where USDC is central to settlement and fees. That makes it a strong home for treasury coordination, grant disbursement, and programmable capital allocation workflows.

For the current Arc testnet references used in this repo:

1. Arc Testnet chain ID is `5042002`.
2. Public RPC is `https://arc-testnet.drpc.org`.
3. Testnet USDC ERC-20 interface address is `0x3600000000000000000000000000000000000000`.

Sources:
1. Arc docs: `Connect to Arc`
2. Arc docs: `Contract addresses`
3. Circle docs: `USDC Contract Addresses`

## V2 Stake-Backed Funding Flow

```text
Builder creates a proposal with an author bond and minimum net funding target
        |
        v
Author bond is locked in USDC
        |
        v
Participants make one USDC pledge to one idea in the round
        |
        v
VotingSystem selects the highest-supported viable idea after the locked fee
        |
        v
Losers claim their own pledges back
        |
        v
V2.3 winner claims a net grant in 20% / 40% / 40% milestones
        |
        v
If the grant is never claimed or expires, defined refunds reopen for winning pledgers
```

The V2 model is not a pooled tournament where a voter who backed a losing idea silently funds a different winner. A pledge remains attributable to its voter and selected idea. The disclosed successful-round fee is snapshotted at round opening. V2.3 vests it alongside each author tranche; cancellation restores the unvested fee together with the unreleased net grant for winning-backers' refunds. Legacy rounds finalize their whole fee at the initial claim.

## Core Modules

1. `IdeaRegistryUpgradeable` stores proposals, metadata, author stake requirements, and lifecycle state.
2. `VotingSystemUpgradeable` manages voting rounds and USDC-denominated vote commitments.
3. `FundingPoolUpgradeable` is the USDC treasury and accounting layer.
4. `GrantManagerUpgradeable` coordinates claim flow and milestone-based releases.
5. `RolesRegistryUpgradeable` and `RolesAwareUpgradeable` enforce protocol permissions.
6. `PoPVerifierUpgradeable` stores trusted backend-signed verification attestations used by configured access gates.
7. `ReputationSystemUpgradeable` tracks outcome-linked reputation; `VoterProgressionUpgradeable` records individually claimed winning participation and can grant V2 curator/reviewer roles. Neither is a Treasury balance or a V3/V4 membership grant.
8. `ProtocolRevenueTreasury` is the separate immutable, fixed-payee revenue distributor, not an unrestricted withdrawal route from the FundingPool.
9. [BERT V3 Community Layer](contracts/BERT/V3/README.md) isolates each Community's Hub, membership, proposals, voting, winner snapshots, milestone execution and Treasury. The previous implementation is archived under `legacy/V3_0`.
10. [BERT V4 Sponsored Requests](contracts/BERT/V4/README.md) is a locally accepted, not publicly deployed layer for prefunded briefs, competing applications, three selection/review modes and isolated milestone delivery.

## BERT Ecosystem Overview

BERT has three connected layers, with separate balances and permissions.
**V2.4 and V3.2.1 are recorded public Arc Testnet releases; V4 is a source
candidate, not publicly deployed.** This is an introduction, not a live-health
check or a map of every contract call.

```mermaid
flowchart TB
    app["Website, docs and dApp<br/>Users sign through their wallets"]
    v2["V2 - Global funding<br/>Ideas, rounds and grant milestones"]
    v3["V3 - Communities<br/>Local membership, votes and Treasuries"]
    v4["V4 - Sponsored work<br/>Briefs, competing solutions and milestones<br/>Not publicly deployed"]
    reads["The Graph and Console<br/>Indexed views and direct onchain checks"]
    revenue["RevenueTreasury<br/>Earned fees only, fixed beneficiaries"]
    app --> v2
    app --> v3
    app -.->|candidate| v4
    v2 --> reads
    v3 --> reads
    v4 -.->|local integration| reads
    v2 -->|eligible earned fees| revenue
    v4 -.->|candidate earned-fee route| revenue
    classDef publicLayer fill:#122944,stroke:#539bd8,color:#edf6ff
    classDef candidate fill:#292040,stroke:#ad8ae6,color:#f4eeff,stroke-dasharray:5 5
    class v2,v3 publicLayer
    class v4 candidate
```

Arrows summarize access, read models and explicitly labelled fee routes; they do
not create shared custody or universal permissions. Verification and roles are
explained in the detailed views.

**Explore further:** [Full ecosystem map](docs/ECOSYSTEM-MAP.md) for all components
and connections, or [layer-by-layer architecture](docs/ARCHITECTURE.md) for
readable diagrams and trust boundaries.

### Read The Boundaries Before The Arrows

- **There is no single shared pot.** FundingPool, every Community Treasury, each
  V4 request/delivery escrow, the V4 router and RevenueTreasury have different
  liabilities. Linking products never authorizes one to spend another's balance.
- **V2.4 and V4 revenue are different policies.** V2.4 earmarks 20% of eligible
  earned round fees for Treasury; the approved V4 testnet candidate withholds 3%
  of accepted milestone gross and routes all of that fee to Treasury. Neither
  creates equity, APY or rights to bonds/refunds/direct surplus.
- **V3 and V4 snapshots answer different questions.** `CommunityWinnerSnapshot`
  freezes a winning supporter cohort for V3 execution. The new historical
  Membership extension reconstructs the full past eligible Member population
  for V4. It does not retrofit history into existing immutable Communities.
- **Authority is not global.** V2 registry roles, V3 Community Admin/Validator
  roles, V4 fixed sponsor/Jury/Member policies, and proxy upgrade powers are
  distinct. A V2 curator is not automatically a V3 Admin or a V4 reviewer.
- **Reads are not receipts.** Subgraphs/Console can lag or show bounded samples;
  balances, permissions and transaction outcomes are determined onchain. V4
  indexer/UI arrows describe local candidates, not an already available public service.

### V3 Execution Boundary

Each Community has its own immutable `CommunityHub`, modules, and `CommunityTreasury`; the Factory is the shared entry point. The Hub owns identity, immutable configuration, module addresses, and protected Admin actions. Membership, proposal, voting, and milestone logic have separate ownership boundaries. The Treasury is the sole USDC custodian and separates generic execution capital, vote escrow, milestone reserves, and supporter refund reserves.

V3 does not replace V2. Defined Community protocol inflows route into the existing V2 `FundingPoolUpgradeable` reserve, while each Community retains isolated membership, governance, and execution balances. V3.0 testnet contracts remain independently addressable under `legacy/V3_0`. V3.2 was deployed alongside the original V3.1 Factory on October 24, 2026. New Communities use the V3.2.1 hotfix Factory deployed on October 25; old Communities retain their contracts, including the correction-deadline defect in original Managers. The V3 subgraph v3.2.1 indexes all three modular Factories. See the [current release record](docs/V3.2.1-ARC-TESTNET-RELEASE.md) and [historical V3.1 record](docs/V3.1-ARC-TESTNET-RELEASE.md).

## Security

1. Upgradeable core modules are deployed behind proxies.
2. `FundingPoolUpgradeable`, `VotingSystemUpgradeable`, and `GrantManagerUpgradeable` are pausable.
3. Treasury transfers use `SafeERC20`.
4. Milestone payout state prevents duplicate release.
5. Role-gated cross-contract calls reduce unauthorized state changes.
6. Verified-human voting can be enabled without embedding any single identity provider directly into the voting contract.

The [local V4 acceptance](docs/V4-CONTRACT-ACCEPTANCE.md) records 456 ordinary and
456 coverage tests, 21 documentation/gate checks and scoped TypeScript results.
It is **not** exhaustive testing, independent audit or public V4 acceptance.
The [Slither review](docs/SLITHER-HIGH-REVIEW-2026-12-02.md) retains 33 High, 23 Medium,
100 Low and 113 Informational results across the scan. The High gate checks exact
reviewed findings and 145 source/test pins; passing does not mean zero warnings.
Guarded balance/reentry warnings and genuine privileged-role trust boundaries are
not interchangeable with unconditional false positives. Mainnet authority, trusted
token behavior, related-wallet collusion and V4's lack of arbitration remain risks.

## Development

Use Node.js 22.13.0 or newer. The dependency review, remaining toolchain
advisories and verification results are recorded in [Dependency Security](docs/DEPENDENCY-SECURITY.md).

```bash
npm ci
npx hardhat compile
npx hardhat test
```

Local deployment:

```bash
npx hardhat node
npx hardhat run scripts/deploy/deploy-proxies.ts --network localhost
```

Arc testnet deployment:

```bash
cp .env.example .env
npx hardhat run scripts/deploy/deploy-proxies.ts --network arcTestnet
```

If `USDC_ADDRESS` is not set, the deploy script falls back to `MockUSDC` for local/dev environments.

## Docs

New to BERT? Community organizers can start with the
[Arc Testnet pilot](docs/COMMUNITY-PILOT.md) without a wallet. Contributors can
pick a focused task from the [starter issue drafts](docs/STARTER-ISSUES.md).

1. [Architecture](docs/ARCHITECTURE.md)
2. [Security](docs/SECURITY.md)
3. [Contracts](docs/CONTRACTS.md)
4. [Current release and payout modes](docs/CURRENT-RELEASE.md)
5. [Arc deployment guide](scripts/deploy/docs_deploy/DEPLOY.md)
6. [Upgrades](docs/UPGRADES.md)
7. [BERT V3 Community Layer](contracts/BERT/V3/README.md)
8. [Archived V3.0 file index](legacy/V3_0/docs/V3-FILE-INDEX.md)
9. [Contributor testing guide](docs/TESTING.md)
10. [Local V3.2 E2E runbook](docs/LOCAL-V3.1-E2E.md)
11. [V3.1 security review notes](docs/SECURITY-REVIEW-V3.1.md)
12. [V3.1 Arc Testnet release runbook](docs/V3.1-ARC-TESTNET-RELEASE.md)
13. [Contributing guide](CONTRIBUTING.md)

### V4 Documentation Map - Local Candidate

Start with the [final candidate acceptance](docs/V4-FINAL-CANDIDATE.md) for the
current release gates and [dependency triage](docs/V4-DEPENDENCY-TRIAGE-2026-12-10.md)
for open npm advisories. Local functional acceptance is not a clean dependency
audit, public deployment or independent security audit.
The [same-day dependency patch](docs/V4-DEPENDENCY-PATCH-2026-12-10.md) removes
Critical findings in all four checked lockfiles; documented High chains remain.
The [later decision](docs/V4-DEPENDENCY-DECISIONS-2026-12-10.md) adds the official
Mocha migration and owner-approved restrictions for the exact Arc Testnet
candidate. This is not a clean audit or permission to send transactions.

| Question | Guide |
| --- | --- |
| What does V4 do, and what are the three decision modes? | [Sponsored Requests specification](docs/V4-SPONSORED-REQUESTS-SPEC.md) |
| Where are contracts, interfaces, errors and helpers? | [V4 source map](contracts/BERT/V4/README.md) |
| How are all products and layers connected? | [Complete architecture and detailed diagrams](docs/ARCHITECTURE.md) |
| How do historical Members differ from winning supporters? | [Full Membership snapshots](docs/V4-COMMUNITY-SNAPSHOT.md) |
| Who permits a Community-backed request? | [Current-Admin consent](docs/V4-COMMUNITY-CONSENT.md) |
| How do Members select and review with conflicts excluded? | [Community policy](docs/V4-COMMUNITY-POLICY.md) |
| What earns a fee and where can it go? | [Revenue routing and beneficiary conflicts](docs/V4-PROTOCOL-REVENUE.md) |
| What was tested, and what is not guaranteed? | [Final local acceptance matrix](docs/V4-CONTRACT-ACCEPTANCE.md) |
| What do Slither warnings and the passing gate mean? | [Cross-layer High review and authority assumptions](docs/SLITHER-HIGH-REVIEW-2026-12-02.md) |
| What is covered by comments and NatSpec? | [NatSpec review and program/ABI snapshots](docs/V4-NATSPEC-REVIEW.md) |
| How do I reproduce ordinary, coverage and size checks? | [Testing guide](docs/TESTING.md#v4-coverage-and-deployment-size-checks) |

Earlier [kernel](docs/V4-KERNEL-SECURITY-REVIEW.md),
[Jury](docs/V4-JURY-SECURITY-REVIEW.md),
[request](docs/V4-REQUESTS-SECURITY-REVIEW.md) and
[snapshot](docs/V4-SNAPSHOT-SECURITY-REVIEW.md) reviews preserve dated, narrower
evidence; use the final acceptance matrix for the latest integrated local scope.

**Disclaimer**
This repository contains the core smart contracts of the protocol. The codebase may evolve rapidly, so older guides may not match the current layout. Refer to the latest docs for accurate integration guidance.

**License**

2026 BERT [info@bertdao](mailto:bertdaoarc@gmail.com)

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, version 3 of the License, or any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the [GNU General Public License](LICENSE) for more details.

You should have received a copy of the GNU General Public License along with this program. If not, see https://www.gnu.org/licenses/.
