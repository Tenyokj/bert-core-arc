# RequestEnums

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/utils/RequestEnums.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `0663be2b0aac0c7e50c92082e7c944c71faf356564111255d9f0441483b3c8f7`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## DecisionMode

@notice Selection/review lane; raw Community mode is implemented only through the separate Community policy composition.

```solidity
enum DecisionMode {
    // The fixed organizer authority selects the contractor and reviews proofs.
    Organizer,
    // One fixed full-roster Jury selects and reviews by strict-majority threshold.
    Jury,
    // A separate authenticated Member policy controls an Organizer-mode child.
    Community
}
```

## RequestStatus

@notice Request custody lifecycle; intake and selection within Open additionally depend on fixed wall-clock deadlines.

```solidity
enum RequestStatus {
    // Draft only: no intake until the full sponsor budget is deposited.
    AwaitingFunding,
    // Funded intake, then selection; fixed deadlines distinguish those phases.
    Open,
    // Winner price is held by the child escrow; price savings remain refundable.
    Awarded,
    // No contractor appointed; any funded reservation becomes organizer credit.
    Closed
}
```
