# RevenueErrors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/utils/RevenueErrors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `23036fb1e23e93e5f6f9ca82c8a684ef698a6232ac65c20e82a8f96374a072f3`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## InvalidSponsoredRevenueConfiguration

@notice Immutable token, Treasury, reciprocal registry/router binding or basis-point rate is invalid.

```solidity
error InvalidSponsoredRevenueConfiguration();
```

## SponsoredRevenueSourceUnavailable

@notice The pinned registry has no deployed code; future-address binding does not authorize collection.

```solidity
error SponsoredRevenueSourceUnavailable();
```

## InvalidSponsoredRevenueSource

@notice Directory entry, request/escrow provenance, fixed terms or cumulative earned-fee equation is invalid.

```solidity
error InvalidSponsoredRevenueSource();
```

## NothingToCollect

@notice This escrow has no new earned fee beyond the cumulative amount already recognized.

```solidity
error NothingToCollect();
```

## InvalidSponsoredRevenueAmount

@notice Forward amount is zero or exceeds accounted pending revenue.

```solidity
error InvalidSponsoredRevenueAmount();
```

## SponsoredRevenueCustodyShortfall

@notice Actual router token custody cannot cover all accounted pending revenue.

```solidity
error SponsoredRevenueCustodyShortfall();
```

## UnsupportedSponsoredRevenueTransfer

@notice Forwarding did not change sender and recipient balances by the exact amount.

```solidity
error UnsupportedSponsoredRevenueTransfer();
```

## SponsoredRevenueTermsMismatch

@notice Supplied request token, immediate fee receiver or rate differs from the immutable revenue policy.

```solidity
error SponsoredRevenueTermsMismatch();
```

## SponsoredRevenueReviewerConflict

@notice A proposed juror receives a share of the fixed route's Treasury commission.
 @param account Treasury beneficiary barred from selection and milestone Jury review.

```solidity
error SponsoredRevenueReviewerConflict(address account);
```
