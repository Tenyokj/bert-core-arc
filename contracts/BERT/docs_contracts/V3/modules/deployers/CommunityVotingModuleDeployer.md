# CommunityVotingModuleDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../V3/modules/deployers/CommunityVotingModuleDeployer.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `d667222d99bff8faf541b60326b6c2ecead32f6f2e80513a641eb31d6152f578`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityTreasury.sol](../../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityMembershipModule.sol](../../interfaces/ICommunityMembershipModule.md)
- [V3/interfaces/ICommunityProposalModule.sol](../../interfaces/ICommunityProposalModule.md)
- [V3/modules/CommunityVotingModule.sol](../CommunityVotingModule.md)

## CommunityVotingModuleDeployer

Kind: **contract**.

@title CommunityVotingModuleDeployer
 @notice Stateless deployment helper for the V3.1 voting module and snapshot.
 @custom:version 1.0.0

### Function: `deploy`

```solidity
function deploy(
        address hub,
        ICommunityTreasury treasury,
        ICommunityMembershipModule membership,
        ICommunityProposalModule proposals,
        uint256 minimumStake,
        uint256 binaryDuration,
        uint256 roundDuration,
        uint256 rejectionFeeBps,
        uint256 validatorRewardShareBps
    ) external returns (CommunityVotingModule);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
