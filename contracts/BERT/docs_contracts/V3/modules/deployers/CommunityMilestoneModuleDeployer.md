# CommunityMilestoneModuleDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../V3/modules/deployers/CommunityMilestoneModuleDeployer.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `94941de3509d4372f070adc1bf88fd46257d004b6eaa9db785a9685828f53f91`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityMilestoneTreasury.sol](../../interfaces/ICommunityMilestoneTreasury.md)
- [V3/modules/CommunityWinnerSnapshot.sol](../CommunityWinnerSnapshot.md)
- [V3/modules/CommunityMilestoneManager.sol](../CommunityMilestoneManager.md)

## CommunityMilestoneModuleDeployer

Kind: **contract**.

@title CommunityMilestoneModuleDeployer
 @notice Stateless deployment helper for the V3.1 milestone manager.
 @custom:version 1.1.0

### Function: `deploy`

```solidity
function deploy(
        address hub,
        address votingModule,
        address executionRecipient,
        ICommunityMilestoneTreasury treasury,
        uint64 reviewDuration,
        uint64 proofDuration
    ) external returns (CommunityWinnerSnapshot snapshot, CommunityMilestoneManager manager);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
