# IRevenueBeneficiarySource

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/IRevenueBeneficiarySource.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `62e27902df5ea1a03c101005a54498bbe9794bf90422ebcb8afedb62eabdd204`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## IRevenueBeneficiarySource

Kind: **interface**.

@title IRevenueBeneficiarySource
 @notice Narrow read surface of the existing immutable ProtocolRevenueTreasury.
 @dev Matching getters alone do not authenticate a Treasury. A canonical deployment
      must verify its actual code, token and fixed payee/share configuration.

### Function: `payeeCount`

```solidity
function payeeCount() external view returns (uint256 count);
```

@notice Returns the fixed number of Treasury beneficiaries.
 @return count Number of immutable payees, between one and sixteen.

### Function: `payeeAt`

```solidity
function payeeAt(uint256 index) external view returns (address payee);
```

@notice Returns a fixed beneficiary by zero-based index.
 @param index Index within the immutable payee array; out-of-range access reverts.
 @return payee Beneficiary address at this index.

### Function: `shares`

```solidity
function shares(address payee) external view returns (uint256 shareBps);
```

@notice Returns one beneficiary's fixed share of Treasury receipts.
 @param payee Address whose immutable share is queried.
 @return shareBps Positive basis-point share for an actual payee, otherwise zero.
