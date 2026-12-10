# ICommunityMilestoneManager

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityMilestoneManager.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `413c905b21720368ddd5048ebb85302c7f3d5bf21d0959300b587208f6740d1c`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityMilestoneManager

Kind: **interface**.

@notice Narrow execution-plan surface used by CommunityVotingModule.

### Function: `unresolvedPlanCount`

```solidity
function unresolvedPlanCount() external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `startExecutionPlan`

```solidity
function startExecutionPlan(uint256 proposalId, uint256 budget, uint256 totalSupportWeight, uint64 communityTime) external;
```

@notice Starts a plan from full financial support; the Manager excludes executor weight only from review.

### Function: `canReleaseReviewerLock`

```solidity
function canReleaseReviewerLock(uint256 planId, address supporter) external view returns (bool);
```

@notice Whether a winning supporter's vote lock may be released.
