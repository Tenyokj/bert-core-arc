# IProtocolRevenueTreasury

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IProtocolRevenueTreasury.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `5ef0099c79e2bc0942ebff323014641571aba5e90d4519e99e2cbe72c8bf15a0`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).

## IProtocolRevenueTreasury

Kind: **interface**.

@title IProtocolRevenueTreasury
 @notice Receiver identity checked before scheduling a future-round revenue policy.
 @dev Identity checks do not prove implementation safety; policy administrators remain trusted.

### Function: `fundingPool`

```solidity
function fundingPool() external view returns (address pool);
```

@notice Returns the immutable source pool.
 @return pool FundingPool proxy address.

### Function: `usdc`

```solidity
function usdc() external view returns (IERC20 token);
```

@notice Returns the immutable settlement token.
 @return token Token distributed by this receiver.
