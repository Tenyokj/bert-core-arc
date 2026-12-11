# ICommunityTreasuryDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityTreasuryDeployer.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `421f94e165883edf3575147d12fa8a6b5be6063fc8294540ba2a1970214054d5`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityTreasuryDeployer

Kind: **interface**.

@title ICommunityTreasuryDeployer
 @notice Isolates CommunityTreasury creation bytecode from CommunityFactory.
 @dev Keeping creation code here keeps CommunityFactory below the EVM contract size limit.

### Function: `deployCommunityTreasury`

```solidity
function deployCommunityTreasury(
        address usdc,
        address globalBertReserve,
        address factory
    ) external returns (address treasury);
```

@notice Deploys one CommunityTreasury.
 @param usdc USDC-compatible asset accepted by the community.
 @param globalBertReserve Existing BERT reserve receiver.
 @param factory CommunityFactory that will be allowed to link the Hub.
 @return treasury Deployed CommunityTreasury address.
