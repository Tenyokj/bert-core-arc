# ICommunityFactoryRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/ICommunityFactoryRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `fe613735546d94bded60dcde337db92ee007c37057a00218e788530ce1d509f0`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityFactoryRegistry

Kind: **interface**.

@title ICommunityFactoryRegistry
 @notice Minimal V3 Factory view used by the V2 FundingPool reserve adapter.

### Function: `isActiveCommunityTreasury`

```solidity
function isActiveCommunityTreasury(address treasury) external view returns (bool);
```

@notice Returns whether a Treasury belongs to a fully activated BERT V3 community.
 @param treasury Treasury address being checked.
 @return True when the Treasury has been linked to its validated CommunityHub.
