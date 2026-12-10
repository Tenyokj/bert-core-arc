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

## Complete BERT Ecosystem Architecture

**Source map, 5 December 2026, not a fresh live-health check.** V2.4 and V3.2.1
are the recorded public Arc Testnet releases. V4 contracts and the new historical
Membership/origin path, V4 UI and indexing are local candidates. Public rollout,
verified public provenance, client activation and native-USDC pilot remain open.
Older immutable Communities retain their original code, not the newest rules.

Solid arrows below are labelled calls, authority or asset paths, not all money
transfers. Dotted arrows denote reads, dependencies or future integration; the
edge labels distinguish them. Blue nodes are existing products/public contract
families, violet nodes are local V4 candidates, and dashed grey nodes are pending
public client/indexer activation (World ID remains planned). **A link does not
merge custody or grant permissions.**

For readable layer-by-layer diagrams, exact trust/custody boundaries and code/doc
links, open the [expanded architecture guide](docs/ARCHITECTURE.md).

```mermaid
flowchart TB
    people["Builders, voters, Members<br/>organizers, applicants and reviewers"]
    operators["Protocol operators<br/>and upgrade authorities"]

    subgraph products["PRODUCTS AND ACCESS - offchain, not custodians"]
        landing["Website and guides<br/>product entry and testnet disclosures"]
        docs["Documentation and whitepaper<br/>versioned specifications and limitations"]
        dapp["BERT dApp<br/>V2 / V3 actions and admin UI"]
        wallet["User wallet<br/>signs and submits transactions"]
        rpc["Arc RPC and explorer<br/>contract reads, receipts and source inspection"]
        console["BERT Console<br/>read-only data, deployments and queries"]
        v4ui["LOCAL: V4 dApp and Console views<br/>briefs, applications, votes, proof and claims<br/>public activation pending"]
        backend["Verification backend<br/>Demo credentials on Arc Testnet<br/>World ID production path is separate"]
        world["World ID proof verification<br/>and durable nullifier-to-wallet binding<br/>planned mainnet policy, not Demo"]
        metadata["Offchain metadata and evidence<br/>onchain URIs / hashes are references<br/>not a guarantee of content availability"]
    end

    subgraph arc["ONCHAIN - Arc Testnet for recorded public releases; V4 shown as LOCAL"]
        asset["USDC settlement asset<br/>ERC-20 custody accounting<br/>native gas balance is a distinct read"]

        subgraph foundation["SHARED FOUNDATIONS - different authority scopes"]
            pop["PoPVerifierUpgradeable<br/>trusted signer, wallet, nonce and expiry<br/>Demo is not proof of personhood"]
            roles["RolesRegistryUpgradeable<br/>global V2 system and user roles"]
            aware["RolesAwareUpgradeable<br/>V2 role-checking mixin"]
            upgrades["V2 proxy administration<br/>and separate Factory upgrade authority<br/>not ownership of every immutable order"]
        end

        subgraph v2["V2.4 GLOBAL FUNDING - public; V2.3 and legacy round policies retained"]
            idea["IdeaRegistryUpgradeable<br/>ideas, bonds, targets, reviews and lifecycle"]
            vote["VotingSystemUpgradeable<br/>one pledge per wallet per round<br/>highest-supported viable winner"]
            pool["FundingPoolUpgradeable 2.0.0<br/>USDC custody and separate liabilities<br/>bonds / pledges / grants / reserve / revenue"]
            grant["GrantManagerUpgradeable<br/>V2.3 net grant: 20 / 40 / 40<br/>legacy reviewer rounds: 30 / 40 / 30"]
            backers["Winning-backer proof review<br/>legacy rounds retain reviewer authority"]
            refunds["Original pledge owners<br/>losing / no-winner / defined terminal refunds"]
            reputation["ReputationSystemUpgradeable<br/>outcome-linked scores, not money"]
            progression["VoterProgressionUpgradeable<br/>claimed winning participation<br/>V2 curator / reviewer roles"]
            policy24["V2.4 revenue policy<br/>48-hour notice; snapshotted per new round<br/>20% of eligible earned fee to Treasury"]
        end

        subgraph v3["V3.2.1 COMMUNITY LAYER - public, isolated instances"]
            factory["CommunityFactory<br/>shared proxy; creates and registers Communities"]
            helpers3["Treasury / Membership / Proposal / Voting / Milestone deployers<br/>construction helpers, not shared user custody"]
            hub["CommunityHub<br/>immutable configuration and module wiring<br/>local Admin / Validator authority"]
            admin3["CommunityAdminActions library<br/>protected actions and Admin quorum"]
            membership["CommunityMembershipModule<br/>verification, entry stake, roles and exit"]
            proposals["CommunityProposalModule<br/>Admin / Member proposals and validation"]
            voting3["CommunityVotingModule<br/>binary / slate USDC-backed votes"]
            winner["CommunityWinnerSnapshot<br/>sealed winning-supporter review cohort"]
            milestones3["CommunityMilestoneManager 2.0.1<br/>20 / 40 / 40; proof review<br/>Admin quorum per transfer and bounded expiry"]
            treasury3["CommunityTreasury<br/>isolated stake, vote and execution custody<br/>withdrawals and supporter refunds"]
            recipient3["Fixed execution recipient<br/>cannot review its own execution"]
        end

        subgraph snapshot["LOCAL V3 EXTENSION FOR V4 - new Communities only"]
            snapshotFactory["New matching CommunityFactory<br/>snapshot-capable helper configuration<br/>not an upgrade of the public Factory"]
            snapshotHelper["CommunityMembershipSnapshotModuleDeployer<br/>exact helper identity"]
            origin["CommunitySnapshotHubDeployer<br/>pins a Factory and helpers<br/>constructs and records the actual Hub"]
            snapshotHub["New snapshot-capable CommunityHub<br/>actual Factory activation required"]
            history["CommunityMembershipSnapshotModule<br/>complete past eligible address/count checkpoints<br/>not the V3 winning-supporter snapshot"]
        end

        subgraph v4["LOCAL V4 SPONSORED REQUESTS - contract acceptance complete, NOT publicly deployed"]
            root4["SponsoredRevenueRequestRegistry<br/>canonical fixed token / fee / router root<br/>generic SponsoredRequestRegistry is lower-level"]
            request4["SponsoredRequest<br/>organizer prefunds brief<br/>applications, deadline and executor selection"]
            sponsor4["Organizer mode<br/>sponsor chooses and accepts work<br/>explicit sponsor trust"]
            jury4["SponsoredJuryPolicy<br/>fixed Jury selects and reviews<br/>strict roster majority"]
            communityRoot["SponsoredCommunityRequestRegistry<br/>pins origin and underlying request registry"]
            community4["SponsoredCommunityRequest<br/>frozen full Member electorate<br/>strict majority, minimum 3 approvals"]
            consent4["SponsoredCommunityConsent<br/>current Admin quorum on exact terms<br/>no Community Treasury spending permission"]
            constructors4["SponsoredEscrowDeployer / SponsoredJuryDeployer<br/>pinned stateless construction helpers"]
            escrow4["SponsoredMilestoneEscrow<br/>selected gross budget; executor accepts<br/>1-8 fixed milestones, proof, one correction, expiry"]
            executor4["Executor pull credits<br/>only accepted net amounts<br/>earlier earned credits are irrevocable"]
            refund4["Original organizer refund<br/>selection savings and unapproved remainder<br/>not donated surplus"]
            router4["SponsoredFeeRouter<br/>collect earned canonical fee once<br/>then separately forward to fixed Treasury"]
            conflicts4["Independent-review exclusions<br/>organizer, applicants / executor, fee receiver<br/>and all fixed ultimate Treasury payees"]
        end

        revenue["ProtocolRevenueTreasury 1.0.0 - public V2.4 contract<br/>immutable payees and shares<br/>V4 connection shown here is LOCAL"]
        payees["Fixed Treasury beneficiaries<br/>release only their recorded entitlement<br/>not a claim on all protocol custody"]
    end

    subgraph indexed["INDEXED READ MODELS - can lag; not settlement authorities"]
        graph2["V2 subgraph v0.4.0 release record<br/>ideas, rounds, pledges, grants and V2.4 revenue"]
        graph3["V3 subgraph v3.2.1 release record<br/>three modular Factory generations<br/>old immutable rules remain distinguishable"]
        graph4["LOCAL: V4 indexer integration<br/>root-qualified requests, ballots, delivery and fees<br/>public roots and Studio deployment pending"]
    end

    people --> landing
    landing --> dapp
    landing --> docs
    landing --> console
    dapp --> wallet
    wallet -->|signed transactions| rpc
    dapp -->|credential request| backend
    world -.->|proof validation and binding| backend
    backend -.->|signed payload returned to wallet| wallet
    wallet -->|submit signed credential| pop
    dapp -.-> metadata
    rpc -->|V2 calls| idea
    rpc -->|V2 calls| vote
    rpc -->|V2 calls| grant
    rpc -->|Community calls| hub
    rpc -->|Community creation| factory
    v4ui -.->|future wallet actions| wallet
    v4ui -.->|future order actions| root4
    operators --> roles
    operators --> upgrades
    roles -.-> aware
    aware -.->|global V2 checks| idea
    aware -.->|global V2 checks| pool
    upgrades -.->|V2 proxy implementations| pool
    upgrades -.->|Factory implementation| factory
    pop -.->|configured entry gates| idea
    pop -.->|configured voting gate| vote
    pop -.->|joining gate| membership
    asset -.->|settlement asset| pool
    asset -.->|settlement asset| treasury3
    asset -.->|same asset; separate custody| escrow4
    idea -->|lock author bond| pool
    vote -->|record and settle pledges| pool
    vote -->|update idea outcome| idea
    idea --> reputation
    vote --> reputation
    vote -->|individual winning claim| progression
    progression -->|authorized role grant| roles
    backers -->|proof decisions| grant
    grant -->|authorized staged payouts| pool
    pool -->|net grant| people
    pool -->|defined pull refunds| refunds
    policy24 -.->|future-round fee split| pool
    pool -->|earned V2 entitlement; Treasury collect| revenue
    factory --> helpers3
    factory --> hub
    helpers3 -->|construct per-instance modules| membership
    hub -.->|linked protected actions| admin3
    hub --> proposals
    hub --> voting3
    hub --> milestones3
    hub --> treasury3
    membership -.->|local permissions| proposals
    proposals -->|validated proposals| voting3
    voting3 -->|seal winning cohort| winner
    winner -.->|eligible proof reviewers| milestones3
    voting3 -->|settlement instructions| treasury3
    milestones3 -->|tranche / refund instructions| treasury3
    treasury3 -->|approved execution payments| recipient3
    treasury3 -->|defined reserve inflows only| pool
    origin -.->|pinned Factory configuration| snapshotFactory
    snapshotFactory -->|actual registration and activation| snapshotHub
    origin --> snapshotHub
    snapshotHelper --> history
    snapshotHub --> history
    communityRoot -.->|authenticated origin| origin
    communityRoot --> community4
    community4 --> consent4
    consent4 -.->|current Admin quorum and nonce| snapshotHub
    history -.->|past full cohort| community4
    community4 -->|policy owns selection / review authority| request4
    communityRoot -.->|fixed underlying root| root4
    root4 --> request4
    sponsor4 -->|Organizer decisions| request4
    sponsor4 -->|Organizer-mode proof acceptance| escrow4
    request4 -->|Jury mode| jury4
    request4 --> constructors4
    constructors4 --> escrow4
    jury4 -->|approved proof decision| escrow4
    community4 -->|Member-approved proof decision| escrow4
    request4 -->|selected gross funding| escrow4
    escrow4 -->|accepted net credit| executor4
    request4 -->|selection savings| refund4
    escrow4 -->|terminal unapproved budget via request| refund4
    root4 -.->|fixed commission / reciprocal binding| router4
    conflicts4 -.->|independent Jury / Member eligibility| community4
    conflicts4 -.-> jury4
    escrow4 -->|3% accepted gross fee credit; local path| router4
    router4 -->|separate local forwarding path| revenue
    revenue -->|fixed-payee release| payees
    vote -->|events| graph2
    pool -->|events| graph2
    grant -->|events| graph2
    hub -->|versioned module events| graph3
    treasury3 -->|events| graph3
    request4 -.->|future indexing| graph4
    escrow4 -.->|future indexing| graph4
    router4 -.->|future indexing| graph4
    graph2 -.->|GraphQL| dapp
    graph3 -.->|GraphQL| dapp
    graph2 -.->|GraphQL| console
    graph3 -.->|GraphQL| console
    rpc -.->|direct read-only checks| console
    graph4 -.->|future indexed views| v4ui

    classDef existing fill:#122944,stroke:#539bd8,color:#edf6ff
    classDef candidate fill:#292040,stroke:#ad8ae6,color:#f4eeff
    classDef pending fill:#242832,stroke:#8b96ab,color:#e7ebf3,stroke-dasharray:5 5
    class people,operators,landing,docs,dapp,wallet,rpc,console,backend,metadata,asset,pop,roles,aware,upgrades,idea,vote,pool,grant,backers,refunds,reputation,progression,policy24,factory,helpers3,hub,admin3,membership,proposals,voting3,winner,milestones3,treasury3,recipient3,revenue,payees,graph2,graph3 existing
    class snapshotFactory,snapshotHelper,origin,snapshotHub,history,root4,request4,sponsor4,jury4,communityRoot,community4,consent4,constructors4,escrow4,executor4,refund4,router4,conflicts4 candidate
    class v4ui,graph4 candidate
    class world pending
```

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
