# V4Errors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/utils/V4Errors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `363da1c55823d21173470f9d60653ee4f355cac5f75e588d9928cabaf38eeda3`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## InvalidTerms

@notice Fixed order or request parameters are invalid.

```solidity
error InvalidTerms();
```

## InvalidState

@notice The action is unavailable in the current lifecycle state.

```solidity
error InvalidState();
```

## Unauthorized

@notice The caller does not have permission for this action.

```solidity
error Unauthorized();
```

## DeadlinePassed

@notice The action's exclusive deadline has been reached.

```solidity
error DeadlinePassed();
```

## DeadlineNotReached

@notice An expiry or selection action was attempted before its opening time.

```solidity
error DeadlineNotReached();
```

## StaleReview

@notice A decision targets a different stage or proof attempt.

```solidity
error StaleReview();
```

## InvalidEvidence

@notice A required evidence or agreement hash is empty.

```solidity
error InvalidEvidence();
```

## NothingToWithdraw

@notice The beneficiary has no outstanding pull-credit.

```solidity
error NothingToWithdraw();
```

## PreviousPaymentUnclaimed

@notice The executor must collect earned pay before starting the next duty.

```solidity
error PreviousPaymentUnclaimed();
```

## UnsupportedTransfer

@notice A transfer changed balances by something other than the exact amount.

```solidity
error UnsupportedTransfer();
```

## CustodyShortfall

@notice Actual token custody does not cover all recorded liabilities.

```solidity
error CustodyShortfall();
```

## InvalidPolicy

@notice The decision mode, roster, or threshold is invalid.

```solidity
error InvalidPolicy();
```

## InvalidReview

@notice The targeted proof is not the live, unexecuted review.

```solidity
error InvalidReview();
```

## AlreadyVoted

@notice A juror already cast an irrevocable ballot for this decision.

```solidity
error AlreadyVoted();
```

## InvalidReason

@notice A decision rationale hash is empty.

```solidity
error InvalidReason();
```

## QuorumNotReached

@notice Neither permitted result has reached the fixed threshold.

```solidity
error QuorumNotReached();
```

## InvalidApplication

@notice An application is absent, withdrawn or otherwise ineligible.

```solidity
error InvalidApplication();
```

## AlreadyApplied

@notice The wallet has already used its one application slot for this request.

```solidity
error AlreadyApplied();
```
