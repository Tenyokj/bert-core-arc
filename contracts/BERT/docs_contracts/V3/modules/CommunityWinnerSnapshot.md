# CommunityWinnerSnapshot

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/modules/CommunityWinnerSnapshot.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `b194921a1dc6ff78479bc1f1a7966f2407685152f8d48b66c0cbc95e284ddc77`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityMilestoneVoting.sol](../interfaces/ICommunityMilestoneVoting.md)

## CommunityWinnerSnapshot

Kind: **contract**. Inherits: `ICommunityMilestoneVoting`.

@title CommunityWinnerSnapshot
 @notice Immutable financial supporter snapshots used for V3.1 review and refunds.
 @dev The voting module records a stake when it is cast, then seals only the
      winning proposal's snapshot at settlement. A sealed snapshot never
      reads live membership or live vote state, so exits cannot alter quorum.
 @custom:version 1.0.0

### State: `votingModule`

```solidity
address public immutable votingModule
```

@notice Voting module permitted to write and seal supporter snapshots.
 @dev Restricting writes to this module prevents a Community member from
      manufacturing review weight outside the settled governance result.

### State: `supportWeight`

```solidity
mapping(uint256 planId => mapping(address supporter => uint256 weight)) private supportWeight
```

@notice Recorded winning-support weight for a supporter and execution plan.
 @dev A plan ID is the winning proposal ID. This value remains immutable
      after `sealWinnerSnapshot` completes for that plan.

### State: `recordedWeight`

```solidity
mapping(uint256 planId => uint256 weight) private recordedWeight
```

@notice Aggregate winning-support weight recorded before a plan is sealed.

### State: `supporterCount`

```solidity
mapping(uint256 planId => uint256 count) private supporterCount
```

@notice Number of distinct winning supporters recorded for a plan.

### State: `snapshotSealed`

```solidity
mapping(uint256 planId => bool isSealed) public snapshotSealed
```

@notice Whether the snapshot for a plan has been permanently sealed.

### Event: `WinnerSupportRecorded`

```solidity
event WinnerSupportRecorded(uint256 indexed planId, address indexed supporter, uint256 weight);
```

@notice Emitted after the voting module records one financial winning supporter.
 @param planId Winning proposal ID that will become the execution-plan ID.
 @param supporter Wallet whose winning vote grants financial support weight.
 @param weight Captured support weight, before Manager-level reviewer exclusions.

### Event: `WinnerSnapshotSealed`

```solidity
event WinnerSnapshotSealed(uint256 indexed planId, uint256 totalWeight, uint256 supporterCount);
```

@notice Emitted when a plan's financial supporter set and weight become immutable.
 @param planId Winning proposal ID whose snapshot was sealed.
 @param totalWeight Full financial weight, including any execution-recipient contribution.
 @param supporterCount Distinct financial supporters, before Manager-level review exclusions.

### Modifier: `onlyVotingModule`

```solidity
modifier onlyVotingModule();
```

@notice Restricts snapshot mutations to the Community voting module.

### Function: `constructor`

```solidity
constructor(address votingModule_);
```

@notice Creates the immutable snapshot ledger for one Community.
 @param votingModule_ Deployed CommunityVotingModule authorized to record support.

### Function: `recordWinnerSupport`

```solidity
function recordWinnerSupport(uint256 planId, address supporter, uint256 weight) external onlyVotingModule;
```

@notice Records one wallet's stake behind a proposal that may later win.
 @dev The voting module calls this only when a wallet supports that
      proposal. The voting layer rejects the proposal author's vote.
      This financial ledger includes an execution recipient's contribution
      for refund rights. CommunityMilestoneManager separately excludes that
      wallet's weight and address from milestone review.
      Duplicate entries
      and changes after sealing are rejected to preserve a single source
      of truth for milestone-review eligibility.
 @param planId Proposal ID that is a potential execution-plan ID.
 @param supporter Wallet that cast a supporting vote for the proposal.
 @param weight Stake weight captured when the winning-support vote was cast.

### Function: `sealWinnerSnapshot`

```solidity
function sealWinnerSnapshot(uint256 planId, uint256 expectedTotalWeight) external onlyVotingModule;
```

@notice Permanently freezes a winning proposal's financial supporter cohort.
 @dev `expectedTotalWeight` must match all weights accumulated through
      `recordWinnerSupport`; this cross-check detects an inconsistent
      settlement before any execution budget is created.
 @param planId Proposal ID selected as the settled winner.
 @param expectedTotalWeight Final total support weight reported by voting settlement.

### Function: `milestoneVoterWeight`

```solidity
function milestoneVoterWeight(uint256 planId, address member) external view returns (uint256);
```

@notice Returns a member's immutable financial support weight for a sealed plan.
 @dev The legacy getter name does not imply final review eligibility:
      patched Managers exclude the execution recipient separately.
 @param planId Execution-plan/proposal ID to inspect.
 @param member Community member whose original winning support is queried.
 @return weight Captured winning-support weight, or zero before sealing/ineligibility.

### Function: `milestoneVoterCount`

```solidity
function milestoneVoterCount(uint256 planId) external view returns (uint256);
```

@notice Returns the count of distinct financial winning supporters.
 @dev Includes a contributing execution recipient; use the patched Manager's
      eligibleReviewerCountByPlan for the review approver threshold.
 @param planId Execution-plan/proposal ID to inspect.
 @return count Number of recorded winning supporters after sealing, otherwise zero.

### Function: `milestoneTotalWeight`

```solidity
function milestoneTotalWeight(uint256 planId) external view returns (uint256);
```

@notice Returns the total immutable financial winning weight for a sealed plan.
 @param planId Execution-plan/proposal ID to inspect.
 @return weight Aggregate winning-support weight after sealing, otherwise zero.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event WinnerSnapshotSealed(uint256 indexed planId, uint256 totalWeight, uint256 supporterCount)`
- `event WinnerSupportRecorded(uint256 indexed planId, address indexed supporter, uint256 weight)`
