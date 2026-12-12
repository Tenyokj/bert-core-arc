# BERT V4 Sponsored Requests

Published on Arc Testnet: [release, addresses and acceptance scope](../../../docs/V4-ARC-TESTNET-RELEASE.md).
Mainnet is unsupported; immutable orders have no built-in arbitration.

The owner approved a separate Sponsored Requests Layer with milestone delivery
and Organizer/Jury/Community decision modes. Built-in arbitration is excluded from
the initial scope; future arbitration is not promised for a specific release.

## Structure and responsibilities

```text
V4/
  requests/                 Prefunded briefs, applications, selection and directory
    SponsoredRequest.sol
    SponsoredRequestRegistry.sol
    SponsoredRevenueRequestRegistry.sol
    SponsoredCommunityRequest.sol
    SponsoredCommunityRequestRegistry.sol
  escrow/                   Delivery custody, credits and bounded expiry
    SponsoredMilestoneEscrow.sol
    deployers/              Stateless Organizer order constructor helper
  policies/                 Fixed Jury decisions and standalone Community consent
    SponsoredJuryPolicy.sol
    SponsoredCommunityConsent.sol
    deployers/              Stateless Jury order constructor helper
  revenue/                  Separate collection/forwarding of earned fee credits
    SponsoredFeeRouter.sol
  interfaces/               Public surfaces and all V4 events
  libraries/                Shared ABI records (V4Types)
  utils/                    Errors and delivery/request enums
```

No empty extensions directory: add one only when an actual extension exists.
Contracts separate constants, fixed configuration, state, business actions, views
and helpers. The [full NatSpec pass](../../../docs/V4-NATSPEC-REVIEW.md) now covers
all V4 files and the new V3 snapshot/provenance dependencies. Interfaces hold the
canonical parameter/event/return documentation; implementations inherit it.

Organizer and Jury request selection are implemented locally, including funded
handoff into the existing delivery kernel. Community governance now uses a separate
`SponsoredCommunityRequestRegistry` / `SponsoredCommunityRequest` composition with
fixed Hub-origin provenance, full historical cohort and majority/minimum-three ballots.
The generic registry still rejects raw Community mode; see the parent/child distinction
in the [Community policy](../../../docs/V4-COMMUNITY-POLICY.md). No public deployment.
The [snapshot foundation](../../../docs/V4-COMMUNITY-SNAPSHOT.md) is now implemented
locally as a separate V3 Membership extension. The base Membership source has an
internal observation hook; its external ABI is unchanged. The legacy deployer,
public deployments, settings and balances are unchanged. This is not a public upgrade.
The optional snapshot deployer alone records module construction, not Hub authenticity.
The new fixed `CommunitySnapshotHubDeployer` constructs/records the actual Hub for
the Community registry's chosen trust root. Consent is consumed before funding and
rechecks current Admin role incarnation; Members select/review after all conflicts
are processed. Underlying Organizer authority belongs to the ownerless policy, not an EOA.

- [Specification and current limits](../../../docs/V4-SPONSORED-REQUESTS-SPEC.md).
- [Current structure/selection review](../../../docs/V4-REQUESTS-SECURITY-REVIEW.md).
- [Later Membership snapshot review](../../../docs/V4-SNAPSHOT-SECURITY-REVIEW.md).
- [Community rules and standalone consent](../../../docs/V4-COMMUNITY-CONSENT.md).
- [Integrated Community policy and remaining gates](../../../docs/V4-COMMUNITY-POLICY.md).
- [Approved testnet economics and isolated revenue routing](../../../docs/V4-PROTOCOL-REVENUE.md).
- [NatSpec coverage and unchanged-code/ABI verification](../../../docs/V4-NATSPEC-REVIEW.md).
- [Historical kernel review](../../../docs/V4-KERNEL-SECURITY-REVIEW.md).
- [Historical Jury review](../../../docs/V4-JURY-SECURITY-REVIEW.md).

```sh
npx hardhat test mocha test/V4/*.fully.ts
```

Financial conservation, expiry and irrevocable credits come first. Testnet economics
are owner-approved (3% of accepted gross, all V4 fee to the existing Treasury) and
implemented locally through the immutable revenue registry/router. NatSpec is now
documented. The owner-approved ultimate-beneficiary conflict fix rejects payees in
the Jury and excludes them from Community ballots/denominator, with a fixed complete
roster committed in the policy. [Final local contract acceptance](../../../docs/V4-CONTRACT-ACCEPTANCE.md)
is complete: 456 tests pass both ordinarily and with coverage, plus 21 documentation/gate
checks. This is not an independent audit or public/native-token acceptance.
Public deployment tooling,
identity/configuration and clients follow. No public send, factory change or mainnet
release is authorized. Do not send funds to guessed addresses.
