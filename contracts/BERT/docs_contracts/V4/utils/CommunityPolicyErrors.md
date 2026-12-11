# CommunityPolicyErrors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/utils/CommunityPolicyErrors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `3a7ba1d41397a6ae0e048303b80f0b358d649fe2b2d54df8222fde61ded91f4f`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## InvalidCommunityPolicy

@notice Community policy context, active status, snapshot population or trusted dependency is invalid.

```solidity
error InvalidCommunityPolicy();
```

## CommunityElectorateNotSealed

@notice All applications must be processed before any Community selection ballot.

```solidity
error CommunityElectorateNotSealed();
```

## CommunityElectorateAlreadySealed

@notice The complete conflict denominator was already finalized.

```solidity
error CommunityElectorateAlreadySealed();
```

## CommunityVoterRequired

@notice Address is not a historically eligible, non-conflicted voter for this order.
 @param account Address whose membership/role/roster status is queried.

```solidity
error CommunityVoterRequired(address account);
```

## InvalidCommunityBatch

@notice Exclusion batch must contain between one and MAX_BATCH application slots.

```solidity
error InvalidCommunityBatch();
```
