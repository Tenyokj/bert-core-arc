# IProtocolRevenuePool

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IProtocolRevenuePool.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `32057c269344da2bd71bcd294cd56327715f023bd3097724aa1af6111288046f`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).

## IProtocolRevenuePool

Kind: **interface**.

@title IProtocolRevenuePool
 @notice Narrow FundingPool boundary used by an immutable revenue receiver.

### Function: `usdc`

```solidity
function usdc() external view returns (IERC20 token);
```

@notice Returns the token backing the pool's accounting.
 @return token Pool settlement token.

### Function: `pendingRevenueByTreasury`

```solidity
function pendingRevenueByTreasury(address treasury) external view returns (uint256 amount);
```

@notice Reports earned revenue payable only to the specified Treasury.
 @param treasury Immutable receiver whose entitlement is queried.
 @return amount Unclaimed earned revenue in token-native units.

### Function: `claimProtocolRevenue`

```solidity
function claimProtocolRevenue(uint256 amount) external;
```

@notice Transfers the caller's earned entitlement to the caller itself.
 @param amount Earned revenue to receive in token-native units.
