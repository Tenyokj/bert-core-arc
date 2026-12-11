# IGlobalBertReserve

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/IGlobalBertReserve.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `b85d19487fb75a72acb1fac7c060efe734e7a466d3b2ce71f2759860e5a16e6c`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## IGlobalBertReserve

Kind: **interface**.

@title IGlobalBertReserve
 @notice Accounting-aware receiver for BERT V3 capital routed into the V2 protocol reserve.
 @dev Production implementation is FundingPoolUpgradeable after its V3 reserve adapter upgrade.

### Function: `receiveCommunityReserve`

```solidity
function receiveCommunityReserve(uint256 amount) external;
```

@notice Pulls and records USDC that a validated V3 community routes into the protocol reserve.
 @param amount USDC amount in token-native units.
