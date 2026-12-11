# ICommunityMilestoneVoting

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityMilestoneVoting.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `d414c7cc35304c2721023dd891ac33e66ac4ae0c5fb6b01037423673d3ad0317`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityMilestoneVoting

Kind: **interface**.

@notice Full financial winner-supporter snapshot consumed by CommunityMilestoneManager.
 @dev CommunityVotingModule seals this at settlement. The Manager separately
      excludes the execution recipient from review, not from financial refunds.

### Function: `milestoneVoterWeight`

```solidity
function milestoneVoterWeight(uint256 planId, address member) external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `milestoneVoterCount`

```solidity
function milestoneVoterCount(uint256 planId) external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
