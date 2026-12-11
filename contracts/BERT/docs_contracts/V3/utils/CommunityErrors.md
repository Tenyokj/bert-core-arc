# CommunityErrors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/utils/CommunityErrors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `1bf09fe8bb1cf46675061fc01ed4b8d06f7e841e25250105f004840a5dfb3909`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## CommunityNotActive

@notice The requested action requires an active community.

```solidity
error CommunityNotActive();
```

## CommunityIsPaused

@notice The requested action is unavailable while the community is paused.

```solidity
error CommunityIsPaused();
```

## CommunityIsArchived

@notice The requested action is unavailable after a community is archived.

```solidity
error CommunityIsArchived();
```

## CommunityArchiveBlocked

@notice A community cannot archive while unresolved governance could lock user funds.
 @param pendingValidationProposals Member proposals still awaiting validator decisions.
 @param activeBinaryProposals Binary votes still open for settlement.
 @param activeSlateRounds Slate rounds still open for settlement.
 @param unresolvedMemberProposals Member proposals with bonds not yet returned or slashed.

```solidity
error CommunityArchiveBlocked(
    uint256 pendingValidationProposals,
    uint256 activeBinaryProposals,
    uint256 activeSlateRounds,
    uint256 unresolvedMemberProposals
);
```

## AdminActionRequestNotFound

@notice An Admin action request identifier does not exist. @param requestId Missing request identifier.

```solidity
error AdminActionRequestNotFound(uint256 requestId);
```

## AdminActionRequestClosed

@notice An Admin action request has already reached a terminal state. @param requestId Terminal request identifier.

```solidity
error AdminActionRequestClosed(uint256 requestId);
```

## AdminActionRequestExpired

@notice An Admin action request has exceeded its Community-clock approval lifetime. @param requestId Expired request identifier.

```solidity
error AdminActionRequestExpired(uint256 requestId);
```

## AdminActionAlreadyApproved

@notice An Admin already approved this action request. @param requestId Request identifier. @param admin Duplicate approver.

```solidity
error AdminActionAlreadyApproved(uint256 requestId, address admin);
```

## AdminActionApprovalThresholdNotMet

@notice A request lacks the configured Admin approval quorum. @param requestId Request identifier. @param approvals Recorded approvals. @param required Required approvals.

```solidity
error AdminActionApprovalThresholdNotMet(uint256 requestId, uint256 approvals, uint256 required);
```

## NotAdminActionProposer

@notice Only the request proposer may cancel a pending Admin action request. @param requestId Request identifier. @param caller Unauthorized caller.

```solidity
error NotAdminActionProposer(uint256 requestId, address caller);
```

## InvalidAdminActionParameters

@notice The selected Admin action parameters do not match its declared action type.

```solidity
error InvalidAdminActionParameters();
```

## WithdrawalCancellationAlreadyRequested

@notice A live quorum cancellation request already targets this withdrawal. @param withdrawalRequestId Treasury withdrawal identifier. @param actionRequestId Existing Admin action identifier.

```solidity
error WithdrawalCancellationAlreadyRequested(uint256 withdrawalRequestId, uint256 actionRequestId);
```

## NotCommunityAdmin

@notice The caller does not hold the community-local admin role.
 @param account Address that attempted the admin-only action.

```solidity
error NotCommunityAdmin(address account);
```

## NotCommunityValidator

@notice The caller does not hold the community-local validator role.
 @param account Address that attempted the validator-only action.

```solidity
error NotCommunityValidator(address account);
```

## NotCommunityMember

@notice The caller is not an active member of this community.
 @param account Address that attempted the member-only action.

```solidity
error NotCommunityMember(address account);
```

## AlreadyCommunityMember

@notice An address is already an active member.
 @param account Existing member address.

```solidity
error AlreadyCommunityMember(address account);
```

## AdminValidatorRoleConflict

@notice An address cannot hold more than one active Community state.
 @param account Address that would violate the local role-separation invariant.

```solidity
error AdminValidatorRoleConflict(address account);
```

## RoleAlreadyAssigned

@notice A role-management action attempted to add an address that already has that role.
 @param account Address that is already assigned.

```solidity
error RoleAlreadyAssigned(address account);
```

## RoleNotAssigned

@notice A role-management action referenced an address without that role.
 @param account Address that is not assigned to the required role.

```solidity
error RoleNotAssigned(address account);
```

## CannotRemoveLastAdmin

@notice Removing an admin would leave the community without an admin.

```solidity
error CannotRemoveLastAdmin();
```

## ValidatorSetLocked

@notice The validator set cannot change while member proposal validation is open.

```solidity
error ValidatorSetLocked();
```

## InvalidCommunityConfig

@notice A community configuration value is outside its permitted range.
 @param field Configuration field name.

```solidity
error InvalidCommunityConfig(string field);
```

## InvalidCommunityConfigCode

@notice Raised when a compact V3 Community configuration validation code fails.

```solidity
error InvalidCommunityConfigCode(uint8 code);
```

## CommunityZeroAddress

@notice Raised when a named V3 Community address field is zero, encoded as a compact code.

```solidity
error CommunityZeroAddress(uint8 field);
```

## RejectionFeeTooHigh

@notice The rejection fee exceeds the protocol's hard cap.
 @param feeBps Requested fee in basis points.
 @param maxFeeBps Maximum permitted fee in basis points.

```solidity
error RejectionFeeTooHigh(uint256 feeBps, uint256 maxFeeBps);
```

## MembershipStakeTooLow

@notice The supplied membership stake is below the community minimum.
 @param supplied Amount supplied by the member.
 @param required Minimum amount configured for the community.

```solidity
error MembershipStakeTooLow(uint256 supplied, uint256 required);
```

## ExitNotRequested

@notice A member has not started the exit process.
 @param account Member address.

```solidity
error ExitNotRequested(address account);
```

## ExitAlreadyRequested

@notice A member has already started the exit process.
 @param account Member address.

```solidity
error ExitAlreadyRequested(address account);
```

## ExitCooldownNotFinished

@notice A member attempted to finalize exit before the cooldown ended.
 @param availableAt Timestamp at which exit becomes available.

```solidity
error ExitCooldownNotFinished(uint256 availableAt);
```

## MembershipExitBlocked

@notice A member has an unresolved governance obligation and cannot exit yet.
 @param account Member address.

```solidity
error MembershipExitBlocked(address account);
```

## CommunityProposalNotFound

@notice A referenced proposal ID does not exist.
 @param proposalId Proposal identifier.

```solidity
error CommunityProposalNotFound(uint256 proposalId);
```

## InvalidProposalState

@notice A proposal is not in the required lifecycle state.
 @param proposalId Proposal identifier.

```solidity
error InvalidProposalState(uint256 proposalId);
```

## ValidatorDecisionAlreadyCast

@notice The caller already recorded a validator decision for this proposal.
 @param proposalId Proposal identifier.
 @param validator Validator address.

```solidity
error ValidatorDecisionAlreadyCast(uint256 proposalId, address validator);
```

## ValidationWindowClosed

@notice The validator decision window has closed.
 @param proposalId Proposal identifier.

```solidity
error ValidationWindowClosed(uint256 proposalId);
```

## ValidationStillOpen

@notice Validation cannot be finalized until its configured deadline.
 @param proposalId Proposal identifier.
 @param availableAt Timestamp at which finalization becomes available.

```solidity
error ValidationStillOpen(uint256 proposalId, uint256 availableAt);
```

## VotingNotOpen

@notice A proposal's binary voting window has not been opened.
 @param proposalId Proposal identifier.

```solidity
error VotingNotOpen(uint256 proposalId);
```

## VotingWindowClosed

@notice The binary voting deadline has passed.
 @param proposalId Proposal identifier.

```solidity
error VotingWindowClosed(uint256 proposalId);
```

## BinaryVoteAlreadyCast

@notice A member can cast only one binary vote for a proposal.
 @param proposalId Proposal identifier.
 @param voter Member address.

```solidity
error BinaryVoteAlreadyCast(uint256 proposalId, address voter);
```

## ProposalAuthorCannotVote

@notice A proposal author attempted to vote on their own binary proposal.
 @dev Authors must not influence the direct outcome of a proposal they submitted.
 @param proposalId Proposal identifier.
 @param author Proposal creator that attempted the vote.

```solidity
error ProposalAuthorCannotVote(uint256 proposalId, address author);
```

## VoteLockAlreadyCleared

@notice A voter has already released their exit lock for a settled proposal.
 @param proposalId Proposal identifier.
 @param voter Voter address.

```solidity
error VoteLockAlreadyCleared(uint256 proposalId, address voter);
```

## VoteStakeTooLow

@notice The supplied voting stake is below the community minimum.
 @param supplied Amount supplied by the voter.
 @param required Community minimum vote amount.

```solidity
error VoteStakeTooLow(uint256 supplied, uint256 required);
```

## InvalidVoteChoice

@notice A binary vote choice must be Yes or No, never None.

```solidity
error InvalidVoteChoice();
```

## VotingStillOpen

@notice A proposal cannot be settled before its voting deadline.
 @param proposalId Proposal identifier.
 @param availableAt Timestamp at which settlement becomes available.

```solidity
error VotingStillOpen(uint256 proposalId, uint256 availableAt);
```

## ProposalAlreadySettled

@notice A proposal's funds and lifecycle have already been settled.
 @param proposalId Proposal identifier.

```solidity
error ProposalAlreadySettled(uint256 proposalId);
```

## ProposalNotSettled

@notice A requested action requires a binary proposal that Treasury has already settled.
 @param proposalId Proposal identifier.

```solidity
error ProposalNotSettled(uint256 proposalId);
```

## CommunityRoundNotFound

@notice A referenced slate round does not exist.
 @param roundId Round identifier.

```solidity
error CommunityRoundNotFound(uint256 roundId);
```

## InvalidRoundProposal

@notice A proposal does not satisfy the required slate-round constraints.
 @param proposalId Proposal identifier.

```solidity
error InvalidRoundProposal(uint256 proposalId);
```

## ValidatorNotEligible

@notice A member has not earned enough local proposal points for validator nomination.
 @param account Member considered for appointment.
 @param points Current local proposal points.
 @param required Minimum points required for eligibility.

```solidity
error ValidatorNotEligible(address account, uint256 points, uint256 required);
```

## RoundVoteAlreadyCast

@notice A member already selected an option in this slate round.
 @param roundId Round identifier.
 @param voter Member address.

```solidity
error RoundVoteAlreadyCast(uint256 roundId, address voter);
```

## VoteLockNotFound

@notice A voter has no unresolved vote lock for this proposal.
 @param proposalId Proposal identifier.
 @param voter Voter address.

```solidity
error VoteLockNotFound(uint256 proposalId, address voter);
```

## NotCommunityHub

@notice The caller is not the Hub paired with this treasury.
 @param caller Address that attempted the Hub-only action.

```solidity
error NotCommunityHub(address caller);
```

## InsufficientExecutionBalance

@notice A requested execution withdrawal exceeds available execution funds.
 @param requested Amount requested for transfer.
 @param available Current execution balance.

```solidity
error InsufficientExecutionBalance(uint256 requested, uint256 available);
```

## RefundNotAvailable

@notice No refund is available for this voter and proposal.
 @param proposalId Proposal identifier.
 @param voter Voter address.

```solidity
error RefundNotAvailable(uint256 proposalId, address voter);
```

## RefundAlreadyClaimed

@notice The voter has already claimed this proposal refund.
 @param proposalId Proposal identifier.
 @param voter Voter address.

```solidity
error RefundAlreadyClaimed(uint256 proposalId, address voter);
```

## ValidatorRewardEpochNotFound

@notice A referenced validator reward epoch does not exist.
 @param epochId Epoch identifier.

```solidity
error ValidatorRewardEpochNotFound(uint256 epochId);
```

## ValidatorRewardEpochNotFinalized

@notice Validator rewards cannot be claimed until the epoch is finalized.
 @param epochId Epoch identifier.

```solidity
error ValidatorRewardEpochNotFinalized(uint256 epochId);
```

## ValidatorRewardEpochAlreadyFinalized

@notice A validator reward epoch has already been finalized.
 @param epochId Epoch identifier.

```solidity
error ValidatorRewardEpochAlreadyFinalized(uint256 epochId);
```

## ValidatorRewardUnavailable

@notice The epoch has no claimable reward for validators.
 @param epochId Epoch identifier.

```solidity
error ValidatorRewardUnavailable(uint256 epochId);
```

## ValidatorNotActiveForEpoch

@notice The validator did not meet the epoch participation threshold.
 @param epochId Epoch identifier.
 @param validator Validator address.

```solidity
error ValidatorNotActiveForEpoch(uint256 epochId, address validator);
```

## ValidatorRewardAlreadyClaimed

@notice The validator has already claimed the reward for this epoch.
 @param epochId Epoch identifier.
 @param validator Validator address.

```solidity
error ValidatorRewardAlreadyClaimed(uint256 epochId, address validator);
```

## WithdrawalRequestNotFound

@notice A referenced withdrawal request does not exist.
 @param requestId Withdrawal request identifier.

```solidity
error WithdrawalRequestNotFound(uint256 requestId);
```

## WithdrawalAlreadyApproved

@notice An admin may approve a withdrawal request only once.
 @param requestId Withdrawal request identifier.
 @param admin Admin address.

```solidity
error WithdrawalAlreadyApproved(uint256 requestId, address admin);
```

## WithdrawalAlreadyExecuted

@notice A withdrawal request has already been executed.
 @param requestId Withdrawal request identifier.

```solidity
error WithdrawalAlreadyExecuted(uint256 requestId);
```

## WithdrawalAlreadyCancelled

@notice A withdrawal request has already been cancelled.
 @param requestId Withdrawal request identifier.

```solidity
error WithdrawalAlreadyCancelled(uint256 requestId);
```

## WithdrawalApprovalThresholdNotMet

@notice The admin approval quorum has not yet been reached.
 @param requestId Withdrawal request identifier.
 @param approvals Current approval count.
 @param required Required approval count.

```solidity
error WithdrawalApprovalThresholdNotMet(uint256 requestId, uint256 approvals, uint256 required);
```

## NotCommunityFactory

@notice The caller is not the factory that deployed the treasury.
 @param caller Unauthorized caller address.

```solidity
error NotCommunityFactory(address caller);
```

## NotCommunityMilestoneManager



```solidity
error NotCommunityMilestoneManager(address caller);
```

## CommunityMilestoneManagerAlreadyConfigured



```solidity
error CommunityMilestoneManagerAlreadyConfigured();
```

## CommunityV31ModulesAlreadyConfigured



```solidity
error CommunityV31ModulesAlreadyConfigured();
```

## InsufficientMilestoneReserve



```solidity
error InsufficientMilestoneReserve(uint256 requested, uint256 available);
```

## CommunityHubNotConfigured

@notice A treasury action requires a paired CommunityHub that has not been configured yet.

```solidity
error CommunityHubNotConfigured();
```

## CommunityHubAlreadyConfigured

@notice CommunityHub can be linked to a treasury only once.

```solidity
error CommunityHubAlreadyConfigured();
```

## InsufficientMembershipLocked

@notice The requested amount exceeds membership funds locked in the treasury.
 @param requested Amount requested for release.
 @param available Amount currently locked for all members.

```solidity
error InsufficientMembershipLocked(uint256 requested, uint256 available);
```

## ProposalBondAlreadyDeposited

@notice A proposal already has a bond recorded in this treasury.
 @param proposalId Proposal identifier.

```solidity
error ProposalBondAlreadyDeposited(uint256 proposalId);
```

## ProposalBondNotFound

@notice A proposal has no bond recorded in this treasury.
 @param proposalId Proposal identifier.

```solidity
error ProposalBondNotFound(uint256 proposalId);
```

## ProposalBondAlreadySettled

@notice A proposal bond has already been returned or slashed.
 @param proposalId Proposal identifier.

```solidity
error ProposalBondAlreadySettled(uint256 proposalId);
```

## VoteEscrowMismatch

@notice Settlement inputs do not match the vote escrow recorded for a proposal.
 @param proposalId Proposal identifier.
 @param expected Escrowed USDC amount.
 @param supplied Sum of YES and NO amounts supplied for settlement.

```solidity
error VoteEscrowMismatch(uint256 proposalId, uint256 expected, uint256 supplied);
```

## InvalidBinarySettlement

@notice The chosen settlement path does not match the binary vote totals.
 @param proposalId Proposal identifier.
 @param yesStake Total YES stake.
 @param noStake Total NO stake.

```solidity
error InvalidBinarySettlement(uint256 proposalId, uint256 yesStake, uint256 noStake);
```

## NotCommunityCreator

@notice Only the creator recorded for a pending community may activate it.
 @param communityId Factory-assigned community identifier.
 @param caller Unauthorized caller address.

```solidity
error NotCommunityCreator(uint256 communityId, address caller);
```

## CommunityAlreadyActivated

@notice A community already has a linked and registered Hub.
 @param communityId Factory-assigned community identifier.

```solidity
error CommunityAlreadyActivated(uint256 communityId);
```

## InvalidCommunityHub

@notice The supplied Hub does not match the pending community's creator, treasury, or configuration.
 @param hub Supplied Hub address.

```solidity
error InvalidCommunityHub(address hub);
```
