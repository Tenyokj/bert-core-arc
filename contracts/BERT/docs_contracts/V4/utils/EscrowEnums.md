# EscrowEnums

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/utils/EscrowEnums.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `e0311a5e6ab4f2396e72d02e0d6931490668e9af447b99135f68d3f38e3c5265`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## EscrowStatus

@notice Delivery lifecycle; enum ordinal values are stable for clients and indexers.

```solidity
enum EscrowStatus {
    // Constructor-fixed order exists but has no funded gross obligation yet.
    AwaitingFunding,
    // Fully funded; executor must explicitly accept the exact configuration.
    AwaitingAcceptance,
    // Delivery or one correction clock is running for the active stage.
    AwaitingProof,
    // Live proof can be decided until its fixed review-plus-grace deadline.
    InReview,
    // Prior approval vested credits; executor must collect net pay and start next duty.
    AwaitingNextMilestone,
    // Every stage approved; unpaid executor/fee credits remain withdrawable.
    Completed,
    // Only unapproved gross is refundable; earlier vested credits survive.
    Terminated
}
```

## MilestoneDecision

@notice Final approve/reject decision on one proof attempt; no arbitration outcome is implied.

```solidity
enum MilestoneDecision {
    // Convert accepted gross into irreversible net executor and commission credits.
    Approve,
    // Open the sole correction, or terminate when that correction was already used.
    Reject
}
```

## TerminationReason

@notice Terminal reason for refunding unapproved gross while preserving earlier vested credits.

```solidity
enum TerminationReason {
    // Executor declined before accepting the funded order.
    Declined,
    // Full funding/explicit acceptance did not occur before acceptBy.
    AcceptanceExpired,
    // No proof arrived before the active delivery/correction deadline.
    DeliveryExpired,
    // No final authority decision was executed before reviewDeadline.
    ReviewExpired,
    // Executor did not start the next stage within its start window.
    StartExpired,
    // A corrected stage proof was rejected again.
    Rejected
}
```
