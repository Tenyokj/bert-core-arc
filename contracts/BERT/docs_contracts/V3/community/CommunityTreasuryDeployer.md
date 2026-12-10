# CommunityTreasuryDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/community/CommunityTreasuryDeployer.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `4752c4d699d1bad67f4455c12ed142c45e3eac90ece817a8f87ec4e85e301946`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V3/community/CommunityTreasury.sol](CommunityTreasury.md)
- [V3/interfaces/ICommunityTreasuryDeployer.sol](../interfaces/ICommunityTreasuryDeployer.md)

## CommunityTreasuryDeployer

Kind: **contract**. Inherits: `ICommunityTreasuryDeployer`.

@title CommunityTreasuryDeployer
 @notice Deploys CommunityTreasury instances without bloating CommunityFactory runtime code.
 @dev The supplied Factory remains the only account that can bind the new Treasury to a Hub.
 
 @custom:version 2.0.0

### Function: `deployCommunityTreasury`

```solidity
function deployCommunityTreasury(
        address usdc,
        address globalBertReserve,
        address factory
    ) external override returns (address treasury);
```

@notice Deploys an isolated immutable Treasury for one pending community.
 @dev Only the supplied Factory address receives the right to bind the deployed Treasury to a Hub.
 @param usdc USDC-compatible token accepted for every community flow.
 @param globalBertReserve Accounting-aware V2 FundingPool reserve receiver.
 @param factory CommunityFactory proxy authorized to call setCommunityHub on the new Treasury.
 @return treasury Newly deployed CommunityTreasury address.
