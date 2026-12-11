# ICommunityProposalModule

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityProposalModule.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `416a98848d66a4c74071736a93f58a9b3402926f65da92e9e9d5543c9c83eba5`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## ICommunityProposalModule

Kind: **interface**.

No declaration-level NatSpec is present; inspect the linked implementation and integration documentation.

### Function: `proposalCount`

```solidity
function proposalCount() external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `pendingValidationProposalCount`

```solidity
function pendingValidationProposalCount() external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `getProposal`

```solidity
function getProposal(uint256 proposalId) external view returns (CommunityTypes.Proposal memory);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `getValidationEpoch`

```solidity
function getValidationEpoch(uint256 proposalId) external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `getValidatorRewardEpoch`

```solidity
function getValidatorRewardEpoch(uint256 epochId) external view returns (CommunityTypes.ValidatorRewardEpoch memory);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `isValidatorActiveForEpoch`

```solidity
function isValidatorActiveForEpoch(uint256 epochId, address validator) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `markBinaryVotingOpened`

```solidity
function markBinaryVotingOpened(uint256 proposalId, uint64 communityTime, uint256 duration) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `markRoundAssigned`

```solidity
function markRoundAssigned(uint256 proposalId, uint256 roundId) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `recordBinaryVote`

```solidity
function recordBinaryVote(uint256 proposalId, CommunityTypes.VoteChoice choice, uint256 amount) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `recordSlateVote`

```solidity
function recordSlateVote(uint256 proposalId, uint256 amount) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `settleBinaryProposal`

```solidity
function settleBinaryProposal(uint256 proposalId, bool accepted) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `settleSlateProposal`

```solidity
function settleSlateProposal(uint256 proposalId, bool won) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `finalizeValidatorRewardEpoch`

```solidity
function finalizeValidatorRewardEpoch(uint256 epochId, uint64 communityTime) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
