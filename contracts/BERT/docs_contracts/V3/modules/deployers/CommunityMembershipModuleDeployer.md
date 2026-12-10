# CommunityMembershipModuleDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../V3/modules/deployers/CommunityMembershipModuleDeployer.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `7fd21fdebeea9c48bfbc25b77bef0485cbdb5f62140d7084ae74462fefe4089f`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [interfaces/IHumanVerifier.sol](../../../V2/interfaces/IHumanVerifier.md)
- [V3/interfaces/ICommunityTreasury.sol](../../interfaces/ICommunityTreasury.md)
- [V3/modules/CommunityMembershipModule.sol](../CommunityMembershipModule.md)

## CommunityMembershipModuleDeployer

Kind: **contract**.

@title CommunityMembershipModuleDeployer
 @notice Stateless deployment helper for the V3.1 membership module.
 @custom:version 1.1.0

### Function: `deploy`

```solidity
function deploy(
        address hub,
        ICommunityTreasury treasury,
        IHumanVerifier verifier,
        uint256 entryStake,
        uint256 exitCooldown,
        uint256 proposalPointsThreshold,
        address[] calldata initialAdmins,
        address[] calldata initialValidators
    ) external returns (CommunityMembershipModule);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
