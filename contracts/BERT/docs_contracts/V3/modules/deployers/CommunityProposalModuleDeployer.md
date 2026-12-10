# CommunityProposalModuleDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../V3/modules/deployers/CommunityProposalModuleDeployer.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `c6c75ab8b0d868a7262685fb6df102a03d06c05dab6c4e731aaa05e8e7d51bf8`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityTreasury.sol](../../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityMembershipModule.sol](../../interfaces/ICommunityMembershipModule.md)
- [V3/modules/CommunityProposalModule.sol](../CommunityProposalModule.md)

## CommunityProposalModuleDeployer

Kind: **contract**.

@title CommunityProposalModuleDeployer
 @notice Stateless deployment helper for the V3.1 proposal module.
 @custom:version 1.0.0

### Function: `deploy`

```solidity
function deploy(
        address hub,
        ICommunityTreasury treasury,
        ICommunityMembershipModule membership,
        uint256 proposalBond,
        uint256 approvalThreshold,
        uint256 validationWindow,
        uint256 rewardEpoch,
        uint256 activeThresholdBps,
        uint64 initialCommunityTime
    ) external returns (CommunityProposalModule);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
