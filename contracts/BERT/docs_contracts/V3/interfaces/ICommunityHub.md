# ICommunityHub

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityHub.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `ebad7273e3a8e812139b0647523791ebc507b856f53e787eb854a30f82a1c448`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## ICommunityHub

Kind: **interface**.

@title ICommunityHub
 @notice Read-only CommunityHub surface required by CommunityTreasury.
 @dev Keeps Treasury and its unit-test double independent from the full CommunityHub implementation.

### Function: `creator`

```solidity
function creator() external view returns (address);
```

@notice Returns the account that created this community Hub.

### Function: `communityTreasury`

```solidity
function communityTreasury() external view returns (address);
```

@notice Returns the Treasury that this Hub was constructed to govern.

### Function: `configHash`

```solidity
function configHash() external view returns (bytes32);
```

@notice Returns the hash of the immutable CommunityConfig used at construction.

### Function: `validatorProposalPointsThreshold`

```solidity
function validatorProposalPointsThreshold() external view returns (uint256);
```

@notice Returns the immutable winning-proposal threshold for local validator nomination.

### Event: `CommunityStatusChanged`

```solidity
event CommunityStatusChanged(CommunityTypes.CommunityStatus newStatus);
```

@notice Emitted whenever the lifecycle status changes.
 @param newStatus New Active, Paused, or Archived status.

### Event: `CommunityArchived`

```solidity
event CommunityArchived(uint256 archivedAt);
```

@notice Emitted when a community permanently closes governance after all fund-bearing flows settle.

### Event: `AdminAdded`

```solidity
event AdminAdded(address indexed admin);
```

@notice Emitted when an account receives the local admin role. @param admin New admin address.

### Event: `AdminRemoved`

```solidity
event AdminRemoved(address indexed admin);
```

@notice Emitted when an account loses the local admin role. @param admin Removed admin address.

### Event: `ValidatorAdded`

```solidity
event ValidatorAdded(address indexed validator);
```

@notice Emitted when an account receives the local validator role. @param validator New validator address.

### Event: `ValidatorRemoved`

```solidity
event ValidatorRemoved(address indexed validator);
```

@notice Emitted when an account loses the local validator role. @param validator Removed validator address.

### Event: `AdminActionRequested`

```solidity
event AdminActionRequested(
        uint256 indexed requestId,
        CommunityTypes.AdminActionType action,
        address indexed proposer,
        address indexed target,
        uint256 value,
        uint256 expiresAt
    );
```

@notice Emitted when an Admin opens a quorum-protected Community control-plane request.
 @param requestId New request identifier.
 @param action Requested protected action.
 @param proposer Admin that created and first-approved the request.
 @param target Role-action account, or zero for non-role actions.
 @param value Treasury withdrawal request ID for cancellation, or zero otherwise.
 @param expiresAt Community-clock approval deadline.

### Event: `AdminActionApproved`

```solidity
event AdminActionApproved(uint256 indexed requestId, address indexed admin);
```

@notice Emitted when one current Admin approves a pending control-plane request.

### Event: `AdminActionCancelled`

```solidity
event AdminActionCancelled(uint256 indexed requestId, address indexed proposer);
```

@notice Emitted when the original proposer cancels a pending control-plane request.

### Event: `AdminActionExecuted`

```solidity
event AdminActionExecuted(
        uint256 indexed requestId,
        CommunityTypes.AdminActionType action,
        address indexed executor
    );
```

@notice Emitted after a quorum-approved control-plane request executes.

### Event: `MemberJoined`

```solidity
event MemberJoined(address indexed member, uint256 stake);
```

@notice Emitted after membership stake is locked. @param member Joining address. @param stake Locked USDC amount.

### Event: `MembershipExitRequested`

```solidity
event MembershipExitRequested(address indexed member, uint256 availableAt);
```

@notice Emitted when a member starts exit cooldown. @param member Exiting address. @param availableAt Community time at which exit may finalize.

### Event: `MembershipExited`

```solidity
event MembershipExited(address indexed member, uint256 returnedStake);
```

@notice Emitted after a member exits and receives stake. @param member Exited address. @param returnedStake Returned USDC amount.

### Event: `ProposalCreated`

```solidity
event ProposalCreated(
        uint256 indexed proposalId,
        address indexed creator,
        CommunityTypes.ProposalOrigin origin
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ValidatorDecisionCast`

```solidity
event ValidatorDecisionCast(uint256 indexed proposalId, address indexed validator, bool approved);
```

@notice Emitted for one validator review. @param proposalId Reviewed proposal. @param validator Reviewer. @param approved Review direction.

### Event: `ProposalValidationFinalized`

```solidity
event ProposalValidationFinalized(uint256 indexed proposalId, bool approved);
```

@notice Emitted when member proposal review reaches terminal outcome. @param proposalId Reviewed proposal. @param approved Final outcome.

### Event: `BinaryVotingOpened`

```solidity
event BinaryVotingOpened(uint256 indexed proposalId, uint256 votingDeadline);
```

@notice Emitted when binary voting begins. @param proposalId Open proposal. @param votingDeadline Community-clock close time.

### Event: `BinaryVoteCast`

```solidity
event BinaryVoteCast(
        uint256 indexed proposalId,
        address indexed voter,
        CommunityTypes.VoteChoice choice,
        uint256 amount
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `BinaryProposalSettled`

```solidity
event BinaryProposalSettled(uint256 indexed proposalId, bool accepted);
```

@notice Emitted when binary Treasury settlement completes. @param proposalId Settled proposal. @param accepted Whether YES won.

### Event: `SlateRoundCreated`

```solidity
event SlateRoundCreated(
        uint256 indexed roundId,
        CommunityTypes.ProposalOrigin origin,
        uint256 votingDeadline
    );
```

@notice Emitted when an admin opens a single-choice slate round.

### Event: `SlateRoundVoteCast`

```solidity
event SlateRoundVoteCast(
        uint256 indexed roundId,
        uint256 indexed proposalId,
        address indexed voter,
        uint256 amount
    );
```

@notice Emitted when a member commits USDC to one proposal in a slate round.

### Event: `SlateRoundSettled`

```solidity
event SlateRoundSettled(
        uint256 indexed roundId,
        uint256 indexed winningProposalId,
        uint256 winningVotes,
        uint256 totalVotes
    );
```

@notice Emitted when a completed slate round has selected and settled its winner.

### Event: `ProposalPointAwarded`

```solidity
event ProposalPointAwarded(uint256 indexed proposalId, address indexed member, uint256 totalPoints);
```

@notice Emitted when a winning member proposal earns local progression. @param proposalId Winning proposal. @param member Winning author. @param totalPoints New point total.

### Event: `ValidatorEligibilityReached`

```solidity
event ValidatorEligibilityReached(address indexed member, uint256 totalPoints);
```

@notice Emitted when a member reaches the local threshold for validator nomination.

### Event: `ValidatorRewardEpochFinalized`

```solidity
event ValidatorRewardEpochFinalized(uint256 indexed epochId, uint256 activeValidatorCount);
```

@notice Emitted when validator activity is finalized. @param epochId Finalized epoch. @param activeValidatorCount Reward-eligible validator count.

### Event: `ValidatorRewardEpochRolled`

```solidity
event ValidatorRewardEpochRolled(uint256 indexed epochId, uint256 startTime, uint256 endTime);
```

@notice Emitted when a validator epoch opens. @param epochId New epoch. @param startTime Community-clock start. @param endTime Community-clock end.

### Function: `isAdminAccount`

```solidity
function isAdminAccount(address account) external view returns (bool);
```

@notice Reports whether an address currently holds the local admin role.
 @param account Address to inspect.

### Function: `communityStatus`

```solidity
function communityStatus()
        external
        view
        returns (CommunityTypes.CommunityStatus);
```

@notice Returns the community lifecycle status.

### Function: `validatorRewardShareBps`

```solidity
function validatorRewardShareBps() external view returns (uint256);
```

@notice Returns the percentage of every local successful settlement reserved for validators, in basis points.

### Function: `adminApprovalThreshold`

```solidity
function adminApprovalThreshold() external view returns (uint256);
```

@notice Returns the number of admin approvals required to execute a withdrawal.

### Function: `getBinaryVote`

```solidity
function getBinaryVote(uint256 proposalId, address voter)
        external
        view
        returns (CommunityTypes.VoteChoice choice, uint256 stake);
```

@notice Returns a member's recorded binary vote choice and stake.
 @param proposalId Existing binary proposal identifier.
 @param voter Member address whose vote is queried.
 @return choice Recorded vote direction.
 @return stake USDC stake committed to that direction.

### Function: `isValidatorActiveForEpoch`

```solidity
function isValidatorActiveForEpoch(uint256 epochId, address validator)
        external
        view
        returns (bool);
```

@notice Reports whether a validator reached the activity threshold in an epoch.
 @param epochId Validator reward epoch identifier.
 @param validator Validator address.
 @return True when the validator is eligible to claim that epoch's equal reward.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event AdminActionApproved(uint256 indexed requestId, address indexed admin)`
- `event AdminActionCancelled(uint256 indexed requestId, address indexed proposer)`
- `event AdminActionExecuted(uint256 indexed requestId, uint8 action, address indexed executor)`
- `event AdminActionRequested(uint256 indexed requestId, uint8 action, address indexed proposer, address indexed target, uint256 value, uint256 expiresAt)`
- `event AdminAdded(address indexed admin)`
- `event AdminRemoved(address indexed admin)`
- `event BinaryProposalSettled(uint256 indexed proposalId, bool accepted)`
- `event BinaryVoteCast(uint256 indexed proposalId, address indexed voter, uint8 choice, uint256 amount)`
- `event BinaryVotingOpened(uint256 indexed proposalId, uint256 votingDeadline)`
- `event CommunityArchived(uint256 archivedAt)`
- `event CommunityStatusChanged(uint8 newStatus)`
- `event MemberJoined(address indexed member, uint256 stake)`
- `event MembershipExitRequested(address indexed member, uint256 availableAt)`
- `event MembershipExited(address indexed member, uint256 returnedStake)`
- `event ProposalCreated(uint256 indexed proposalId, address indexed creator, uint8 origin)`
- `event ProposalPointAwarded(uint256 indexed proposalId, address indexed member, uint256 totalPoints)`
- `event ProposalValidationFinalized(uint256 indexed proposalId, bool approved)`
- `event SlateRoundCreated(uint256 indexed roundId, uint8 origin, uint256 votingDeadline)`
- `event SlateRoundSettled(uint256 indexed roundId, uint256 indexed winningProposalId, uint256 winningVotes, uint256 totalVotes)`
- `event SlateRoundVoteCast(uint256 indexed roundId, uint256 indexed proposalId, address indexed voter, uint256 amount)`
- `event ValidatorAdded(address indexed validator)`
- `event ValidatorDecisionCast(uint256 indexed proposalId, address indexed validator, bool approved)`
- `event ValidatorEligibilityReached(address indexed member, uint256 totalPoints)`
- `event ValidatorRemoved(address indexed validator)`
- `event ValidatorRewardEpochFinalized(uint256 indexed epochId, uint256 activeValidatorCount)`
- `event ValidatorRewardEpochRolled(uint256 indexed epochId, uint256 startTime, uint256 endTime)`
