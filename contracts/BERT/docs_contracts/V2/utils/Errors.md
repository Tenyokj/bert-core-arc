# Errors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../utils/Errors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `84d1cc2e65300363a872b4940a2c641088d56dd59dac860dd854047d2a7dab5d`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [utils/IdeaStatus.sol](IdeaStatus.md)

## ZeroAddress

@notice Emitted when a zero address is provided where a valid address is required
 @param paramName Name of the parameter that was zero address
 @dev Used across all contracts for address validation

```solidity
error ZeroAddress(string paramName);
```

## ZeroAmount

@notice Emitted when a zero amount is provided where a positive amount is required
 @dev Typically used for token transfers, deposits, and votes

```solidity
error ZeroAmount();
```

## InvalidId

@notice Emitted when an invalid ID is provided
 @param idType Type of ID that was invalid (e.g., "ideaId", "roundId")
 @dev IDs must be positive integers and typically start from 1

```solidity
error InvalidId(string idType);
```

## IndexOutOfBounds

@notice Emitted when an array index is out of bounds
 @dev Used when accessing arrays with invalid indices

```solidity
error IndexOutOfBounds();
```

## InvalidParameter

@notice Emitted when a parameter has an invalid value
 @param paramName Name of the invalid parameter
 @param reason Explanation of why the parameter is invalid
 @dev Used for parameter validation across all contracts

```solidity
error InvalidParameter(string paramName, string reason);
```

## ZeroLength

@notice Emitted when a string field has zero length
 @param field Name of the field that is empty
 @dev Used for title, description, and other required text fields

```solidity
error ZeroLength(string field);
```

## CommunityFactoryNotConfigured

@notice Emitted when V3 reserve routing is attempted before a CommunityFactory is configured
 @dev FundingPoolUpgradeable needs the Factory registry to authenticate CommunityTreasury callers

```solidity
error CommunityFactoryNotConfigured();
```

## UnauthorizedCommunityTreasury

@notice Emitted when an unregistered or inactive V3 treasury routes funds to protocol reserve
 @param treasury Treasury caller that failed Factory validation

```solidity
error UnauthorizedCommunityTreasury(address treasury);
```

## InvalidMinimumFunding

@notice Emitted when a funding proposal omits its viable net funding threshold.

```solidity
error InvalidMinimumFunding(uint256 ideaId, uint256 minimumNetFunding);
```

## FundingRoundStateInvalid

@notice Emitted when a funding round is not in the expected lifecycle state.

```solidity
error FundingRoundStateInvalid(uint256 roundId);
```

## PledgeRefundUnavailable

@notice Emitted when a pledge cannot be refunded by the caller.

```solidity
error PledgeRefundUnavailable(uint256 roundId, address voter);
```

## PledgeRefundAlreadyClaimed

@notice Emitted when a pledge refund has already been claimed.

```solidity
error PledgeRefundAlreadyClaimed(uint256 roundId, address voter);
```

## LegacyQueueAlreadyProcessed

@notice Emitted when the one-time retirement of the pre-V2.3 proposal queue was already used.

```solidity
error LegacyQueueAlreadyProcessed();
```

## LegacyQueueNotRetired

@notice Emitted when the legacy queue has not been retired before the voting cursor is advanced.

```solidity
error LegacyQueueNotRetired();
```

## LegacyQueueMigrationUnavailable

@notice Emitted when a deployment has no pre-V2.3 proposal range to retire.

```solidity
error LegacyQueueMigrationUnavailable();
```

## WinningParticipationUnavailable

@notice Emitted when an address did not pledge to the winning idea in a completed round.

```solidity
error WinningParticipationUnavailable(uint256 roundId, address voter);
```

## WinningParticipationAlreadyClaimed

@notice Emitted when a winning pledger has already claimed their progression credit.

```solidity
error WinningParticipationAlreadyClaimed(uint256 roundId, address voter);
```

## BackerMilestoneVoteUnavailable

@notice Emitted when a V2.3 milestone action is attempted by a non-winning pledger.

```solidity
error BackerMilestoneVoteUnavailable(uint256 roundId, uint8 stage, address voter);
```

## BackerMilestoneVotingRequired

@notice Emitted when a caller uses the legacy reviewer flow for a V2.3 backer-governed round.

```solidity
error BackerMilestoneVotingRequired(uint256 roundId, uint8 stage);
```

## BackerMilestoneVoteUnchanged

@notice Emitted when a milestone vote repeats the caller's current position.

```solidity
error BackerMilestoneVoteUnchanged(uint256 roundId, uint8 stage, address voter);
```

## BackerMilestoneFinalizationTooEarly

@notice Emitted when a backer-governed milestone cannot yet be finalized.

```solidity
error BackerMilestoneFinalizationTooEarly(uint256 roundId, uint8 stage, uint256 deadline);
```

## MilestonePlanMissing

@notice Emitted when a V2.3 funding proposal has no immutable milestone plan commitment.

```solidity
error MilestonePlanMissing(uint256 ideaId);
```

## TransferFromFailed

@notice Emitted when an ERC20 transferFrom operation fails
 @dev Typically indicates insufficient allowance or balance

```solidity
error TransferFromFailed();
```

## TransferToAuthorFailed

@notice Emitted when transferring tokens to an author fails
 @dev Used during grant distribution when payment to author fails

```solidity
error TransferToAuthorFailed();
```

## AlreadyDistributed

@notice Emitted when funds have already been distributed for a round
 @param roundId ID of the round that already had distribution
 @dev Prevents double-spending of round funds

```solidity
error AlreadyDistributed(uint256 roundId);
```

## InsufficientIdeaBalance

@notice Emitted when there are insufficient funds allocated to an idea in a round
 @param roundId ID of the funding round
 @param ideaId ID of the idea with insufficient balance
 @param available Amount currently available for the idea
 @param requested Amount requested for distribution
 @dev Used during grant claiming to ensure sufficient funding

```solidity
error InsufficientIdeaBalance(uint256 roundId, uint256 ideaId, uint256 available, uint256 requested);
```

## InsufficientPoolBalance

@notice Emitted when the pool has insufficient total balance
 @param available Current pool balance
 @param requested Amount requested for withdrawal or distribution
 @dev Used for pool-wide balance checks

```solidity
error InsufficientPoolBalance(uint256 available, uint256 requested);
```

## InsufficientTokenBalance

@notice Emitted when an account's token balance is lower than the required amount
 @param available Current token balance
 @param required Required token amount
 @dev Used for pre-flight ERC20 funding checks before external transfers

```solidity
error InsufficientTokenBalance(uint256 available, uint256 required);
```

## InsufficientAllowance

@notice Emitted when ERC20 allowance is lower than the required amount
 @param available Current approved allowance
 @param required Required token amount
 @dev Used for pre-flight ERC20 funding checks before external transfers

```solidity
error InsufficientAllowance(uint256 available, uint256 required);
```

## AlreadyInitialized

@notice Emitted when a contract has already been initialized
 @dev Prevents re-initialization attacks

```solidity
error AlreadyInitialized();
```

## AlreadyGranted

@notice Emitted when something has already been granted/assigned
 @param paramName Name of what was already granted (e.g., "role", "permission")
 @dev Prevents duplicate grants

```solidity
error AlreadyGranted(string paramName);
```

## Unauthorized

@notice Emitted when caller lacks required authorization
 @param role Human-readable name of the required role
 @dev Generic authorization error with role name

```solidity
error Unauthorized(string role);
```

## InvalidRole

@notice Emitted when an invalid role bytes32 identifier is provided
 @param role The invalid role identifier
 @dev Used when role doesn't match any defined role constant

```solidity
error InvalidRole(bytes32 role);
```

## RoleNotFound

@notice Emitted when trying to operate on a role that account doesn't have
 @param role Role identifier being checked
 @param account Address being checked for the role
 @dev Used when revoking non-existent roles

```solidity
error RoleNotFound(bytes32 role, address account);
```

## NotVotingSystem

@notice Emitted when caller is not the voting system contract
 @dev Specific to functions requiring VOTING_ROLE

```solidity
error NotVotingSystem();
```

## NotGrantManager

@notice Emitted when caller is not the grant manager contract
 @dev Specific to functions requiring GRANT_ROLE

```solidity
error NotGrantManager();
```

## NotIdeaRegistry

@notice Emitted when caller is not the idea registry contract
 @dev Specific to functions requiring IREGISTRY_ROLE

```solidity
error NotIdeaRegistry();
```

## NotReputationManager

@notice Emitted when caller is not the reputation manager contract
 @dev Specific to functions requiring REPUTATION_MANAGER_ROLE

```solidity
error NotReputationManager();
```

## NotCurator

@notice Emitted when caller is not a curator
 @dev Specific to CURATOR_ROLE required functions

```solidity
error NotCurator();
```

## NotReviewer

@notice Emitted when caller is not a reviewer
 @dev Specific to REVIEWER_ROLE required functions

```solidity
error NotReviewer();
```

## NotVotingOrGrant

@notice Emitted when caller has neither VOTING_ROLE nor GRANT_ROLE
 @dev Used for functions that accept either voting system or grant manager

```solidity
error NotVotingOrGrant();
```

## NotDistributor

@notice Emitted when caller is not a distributor
 @dev Specific to functions requiring DEISTRIBUTOR_ROLE

```solidity
error NotDistributor();
```

## NotAdmin

@notice Emitted when caller is not a admin
 @dev Specific to functions requiring DEFAULT_ADMIN

```solidity
error NotAdmin();
```

## InvalidAuthor

@notice Emitted when an author address is invalid (zero or not found)
 @dev Used when author lookup fails or returns address(0)

```solidity
error InvalidAuthor();
```

## InvalidAddress

@notice Emitted when an invalid address is provided
 @param param Name of the parameter containing invalid address
 @dev More specific than ZeroAddress for other invalid address conditions

```solidity
error InvalidAddress(string param);
```

## RoundNotEnded

@notice Emitted when trying to claim grant for a round that hasn't ended
 @param roundId ID of the round that is still active
 @dev Round must have endTime < block.timestamp

```solidity
error RoundNotEnded(uint256 roundId);
```

## NoWinner

@notice Emitted when a round has no winner
 @param roundId ID of the round without winner
 @dev Round must have a winning idea with votes > 0

```solidity
error NoWinner(uint256 roundId);
```

## IdeaNotEligible

@notice Emitted when an idea is not in the correct status for grant claiming
 @param ideaId ID of the idea with wrong status
 @param expectedStatus Expected status (typically WonVoting)
 @param currentStatus Current actual status of the idea
 @dev Idea must be in WonVoting status to claim grant

```solidity
error IdeaNotEligible(uint256 ideaId, uint8 expectedStatus, uint8 currentStatus);
```

## NotAuthor

@notice Emitted when caller is not the author of an idea
 @param caller Address attempting the operation
 @param expectedAuthor Actual author address of the idea
 @dev Used to enforce author-only operations

```solidity
error NotAuthor(address caller, address expectedAuthor);
```

## NoFundsAllocated

@notice Emitted when no funds are allocated to an idea in a round
 @param roundId ID of the funding round
 @param ideaId ID of the idea without allocated funds
 @dev Idea must have positive pool balance to claim grant

```solidity
error NoFundsAllocated(uint256 roundId, uint256 ideaId);
```

## FundingPoolNotConfigured

@notice Emitted when IdeaRegistry attempts to use FundingPool before it is configured
 @dev Author stake flow requires FundingPool address to be set

```solidity
error FundingPoolNotConfigured();
```

## MilestoneRequestActive

@notice Emitted when a milestone payout request is already active
 @param roundId ID of the round tied to the winning idea
 @param stage Milestone stage identifier

```solidity
error MilestoneRequestActive(uint256 roundId, uint8 stage);
```

## NoActiveMilestoneRequest

@notice Emitted when no active milestone request exists for review
 @param roundId ID of the round tied to the winning idea
 @param stage Milestone stage identifier

```solidity
error NoActiveMilestoneRequest(uint256 roundId, uint8 stage);
```

## MilestoneCooldownActive

@notice Emitted when a rejected milestone request is resubmitted too early
 @param roundId ID of the round tied to the winning idea
 @param stage Milestone stage identifier
 @param retryAt Timestamp when resubmission becomes available

```solidity
error MilestoneCooldownActive(uint256 roundId, uint8 stage, uint256 retryAt);
```

## MilestoneAlreadyReviewed

@notice Emitted when a reviewer tries to vote twice on the same milestone request
 @param roundId ID of the round tied to the winning idea
 @param stage Milestone stage identifier
 @param reviewer Reviewer address

```solidity
error MilestoneAlreadyReviewed(uint256 roundId, uint8 stage, address reviewer);
```

## ReviewerLimitReached

@notice Emitted when the maximum number of reviewers has already participated
 @param roundId ID of the round tied to the winning idea
 @param stage Milestone stage identifier
 @param maxReviewers Maximum number of reviewer votes allowed

```solidity
error ReviewerLimitReached(uint256 roundId, uint8 stage, uint256 maxReviewers);
```

## MilestoneNotEligible

@notice Emitted when an operation is not valid for the current milestone stage
 @param roundId ID of the round tied to the winning idea
 @param stage Milestone stage identifier

```solidity
error MilestoneNotEligible(uint256 roundId, uint8 stage);
```

## RoundDoesNotExist

@notice Emitted when referencing a non-existent voting round
 @param roundId ID of the round that doesn't exist
 @dev Round ID must be between 1 and currentRoundId-1

```solidity
error RoundDoesNotExist(uint256 roundId);
```

## RoundNotActive

@notice Emitted when trying to interact with an inactive round
 @param roundId ID of the inactive round
 @dev Round must have active == true

```solidity
error RoundNotActive(uint256 roundId);
```

## ActiveFundingRound



```solidity
error ActiveFundingRound(uint256 roundId);
```

## RoundAlreadyEnded

@notice Emitted when trying to end a round that has already ended
 @param roundId ID of the already ended round
 @dev Round must have ended == false

```solidity
error RoundAlreadyEnded(uint256 roundId);
```

## NotInVotingWindow

@notice Emitted when voting outside the allowed time window
 @param startTime Round start timestamp
 @param endTime Round end timestamp
 @param currentTime Current block timestamp
 @dev Current time must be between startTime and endTime

```solidity
error NotInVotingWindow(uint256 startTime, uint256 endTime, uint256 currentTime);
```

## AlreadyVoted

@notice Emitted when a voter tries to vote twice in the same round
 @param voter Address that already voted
 @param roundId ID of the round where voting occurred
 @dev Each address can vote only once per round

```solidity
error AlreadyVoted(address voter, uint256 roundId);
```

## InsufficientStake

@notice Emitted when stake amount is below minimum requirement
 @param amount Amount attempted to stake
 @param minStake Minimum required stake amount
 @dev Used for token-staked voting validation

```solidity
error InsufficientStake(uint256 amount, uint256 minStake);
```

## IdeaNotInRound

@notice Emitted when an idea is not included in the specified round
 @param roundId ID of the voting round
 @param ideaId ID of the idea not in round
 @dev Idea must be in round.ideaIds array

```solidity
error IdeaNotInRound(uint256 roundId, uint256 ideaId);
```

## IdeaNotPending

@notice Emitted when an idea is not in Pending status for round inclusion
 @param ideaId ID of the idea with wrong status
 @param actualStatus Current status of the idea (should be Pending)
 @dev Ideas added to rounds must be in Pending status

```solidity
error IdeaNotPending(uint256 ideaId, uint8 actualStatus);
```

## DuplicateIdea

@notice Emitted when trying to add duplicate idea to a round
 @param roundId ID of the round
 @param ideaId ID of the duplicate idea
 @dev Each idea can appear only once per round

```solidity
error DuplicateIdea(uint256 roundId, uint256 ideaId);
```

## MaxVotersReached

@notice Emitted when the max voters limit for an idea in a round is reached
 @param roundId ID of the voting round
 @param ideaId ID of the idea
 @param maxVoters Maximum allowed voters for this idea in the round
 @dev Used to bound voter loops in endVotingRound

```solidity
error MaxVotersReached(uint256 roundId, uint256 ideaId, uint256 maxVoters);
```

## HumanVerifierNotConfigured

@notice Emitted when verified-human voting is enabled but the verifier is not configured
 @dev Governance should not enable human gating without wiring the verifier dependency

```solidity
error HumanVerifierNotConfigured();
```

## HumanVerificationRequired

@notice Emitted when a wallet tries to vote without satisfying the verified-human policy
 @param voter Address that failed the verification gate
 @dev Used when verified-human voting is enabled

```solidity
error HumanVerificationRequired(address voter);
```

## VoteAmountCapExceeded

@notice Emitted when a vote amount exceeds the configured per-voter cap
 @param amount Amount attempted in the vote
 @param maxAllowed Maximum amount allowed for a single vote
 @dev Since one address can vote only once per round, this bounds single-wallet influence

```solidity
error VoteAmountCapExceeded(uint256 amount, uint256 maxAllowed);
```

## CooldownNotPassed

@notice Emitted when trying to start a new round before cooldown period
 @param lastRoundEnd Timestamp when last round ended
 @param cooldownEnd Timestamp when cooldown period ends
 @dev Must wait ROUND_COOLDOWN seconds between rounds

```solidity
error CooldownNotPassed(uint256 lastRoundEnd, uint256 cooldownEnd);
```

## NotEnoughIdeas

@notice Emitted when not enough new ideas are available to start a round
 @param available Number of new ideas available
 @param required Minimum ideas required per round
 @dev Need IDEAS_PER_ROUND new ideas since lastUsedIdeaId

```solidity
error NotEnoughIdeas(uint256 available, uint256 required);
```

## InvalidIdeaStatus

@notice Emitted when an idea has incorrect status for an operation
 @param ideaId ID of the idea
 @param expectedStatus Expected status for the operation
 @param actualStatus Actual current status
 @dev Used for status validation in various operations

```solidity
error InvalidIdeaStatus(uint256 ideaId, uint8 expectedStatus, uint8 actualStatus);
```

## IdeaDoesNotExist

@notice Emitted when referencing a non-existent idea
 @param ideaId ID of the idea that doesn't exist
 @dev Idea ID must be between 1 and _ideaIdCounter-1

```solidity
error IdeaDoesNotExist(uint256 ideaId);
```

## IdeaAlreadyExists

@notice Emitted when trying to create an idea that already exists
 @param ideaId ID of the existing idea
 @dev Idea IDs are auto-incremented, so this indicates a logic error

```solidity
error IdeaAlreadyExists(uint256 ideaId);
```

## CannotReviewOwnIdea

@notice Emitted when an author tries to review their own idea
 @param author Address of the author attempting self-review
 @dev Prevents conflict of interest in reviews

```solidity
error CannotReviewOwnIdea(address author);
```

## StatusUnchanged

@notice Emitted when trying to update to the same status
 @param currentStatus Current status (same as new status)
 @dev Status must change for update to be meaningful

```solidity
error StatusUnchanged(IdeaStatus currentStatus);
```

## InvalidTransition

@notice Emitted when attempting an invalid status transition
 @param fromStatus Current status of the idea
 @param toStatus Attempted new status
 @dev Must follow valid state machine transitions

```solidity
error InvalidTransition(IdeaStatus fromStatus, IdeaStatus toStatus);
```

## TerminalStatus

@notice Emitted when trying to update a terminal status
 @param currentStatus Current terminal status (Completed or Rejected)
 @dev Terminal statuses cannot be changed

```solidity
error TerminalStatus(IdeaStatus currentStatus);
```

## NotInVotingStatus

@notice Emitted when operation requires idea to be in Voting status
 @param ideaId ID of the idea
 @param currentStatus Current status (not Voting)
 @dev Used for voting-related operations

```solidity
error NotInVotingStatus(uint256 ideaId, IdeaStatus currentStatus);
```

## NotInCorrectStatus

@notice Emitted when idea is not in the required status for an operation
 @param requiredStatus Status required for the operation
 @param currentStatus Current actual status
 @dev Generic status requirement error

```solidity
error NotInCorrectStatus(IdeaStatus requiredStatus, IdeaStatus currentStatus);
```

## IdeaAlreadyLowQuality

@notice Emitted when trying to mark an already low-quality idea
 @param ideaId ID of the idea already marked low quality
 @dev isLowQuality flag can only be set once

```solidity
error IdeaAlreadyLowQuality(uint256 ideaId);
```

## ZeroVoteAmount

@notice Emitted when trying to add zero votes to an idea
 @dev Vote amount must be > 0

```solidity
error ZeroVoteAmount();
```

## InvalidSystemRole

@notice Emitted when a role is invalid for system operations
 @param role Role identifier that is not a system role
 @dev System roles: VOTING_ROLE, GRANT_ROLE, DISTRIBUTOR_ROLE, etc.

```solidity
error InvalidSystemRole(bytes32 role);
```

## InvalidUserRole

@notice Emitted when a role is invalid for user operations
 @param role Role identifier that is not a user role
 @dev User roles: CURATOR_ROLE, REVIEWER_ROLE

```solidity
error InvalidUserRole(bytes32 role);
```

## SystemRoleExpected

@notice Emitted when expecting a system role but got something else
 @param role Provided role identifier
 @dev Used in role type validation

```solidity
error SystemRoleExpected(bytes32 role);
```

## UserRoleExpected

@notice Emitted when expecting a user role but got something else
 @param role Provided role identifier
 @dev Used in role type validation

```solidity
error UserRoleExpected(bytes32 role);
```

## AlreadyHasRole

@notice Emitted when trying to grant a role that account already has
 @param role Role identifier
 @param account Address that already has the role
 @dev Prevents duplicate role assignments

```solidity
error AlreadyHasRole(bytes32 role, address account);
```

## CannotRevokeDefaultAdmin

@notice Emitted when trying to revoke DEFAULT_ADMIN_ROLE
 @dev DEFAULT_ADMIN_ROLE cannot be revoked for security reasons

```solidity
error CannotRevokeDefaultAdmin();
```

## AlreadyCurator

@notice Emitted when trying to grant CURATOR_ROLE to already curator
 @param voter Address that is already a curator
 @dev Prevents duplicate curator role grants

```solidity
error AlreadyCurator(address voter);
```

## AlreadyReviewer

@notice Emitted when trying to grant REVIEWER_ROLE to already reviewer
 @param voter Address that is already a reviewer
 @dev Prevents duplicate reviewer role grants

```solidity
error AlreadyReviewer(address voter);
```

## ProgressionAlreadyReset

@notice Emitted when progression has already been reset
 @param voter Address whose progression was already reset
 @dev Prevents double reset operations

```solidity
error ProgressionAlreadyReset(address voter);
```

## NoProgressionToReset

@notice Emitted when trying to reset non-existent progression
 @param voter Address with no progression data to reset
 @dev Voter must have some progression data (votes or roles)

```solidity
error NoProgressionToReset(address voter);
```

## RoleAlreadyGranted

@notice Emitted when role has already been granted through progression
 @param voter Address that received the role
 @param role Role that was already granted
 @dev Tracks progression-based role grants separately from admin grants

```solidity
error RoleAlreadyGranted(address voter, bytes32 role);
```

## RoleNotGranted

@notice Emitted when trying to operate on non-granted role
 @param voter Address without the role
 @param role Role that hasn't been granted
 @dev Used for progression-specific role operations

```solidity
error RoleNotGranted(address voter, bytes32 role);
```

## BelowCuratorThreshold

@notice Emitted when votes are below CURATOR_THRESHOLD
 @param current Current number of winning votes
 @param required Required votes for curator role
 @dev Voter needs CURATOR_THRESHOLD winning votes

```solidity
error BelowCuratorThreshold(uint256 current, uint256 required);
```

## BelowReviewerThreshold

@notice Emitted when votes are below REVIEWER_THRESHOLD
 @param current Current number of winning votes
 @param required Required votes for reviewer role
 @dev Voter needs REVIEWER_THRESHOLD winning votes

```solidity
error BelowReviewerThreshold(uint256 current, uint256 required);
```

## AlreadyAtMaxProgression

@notice Emitted when voter has reached maximum progression
 @param voter Address that is already both curator and reviewer
 @dev Voter cannot receive more winning votes after max progression

```solidity
error AlreadyAtMaxProgression(address voter);
```

## NotInitialized

@notice Emitted when operation requires initialized reputation
 @param author Address whose reputation is not initialized
 @dev Reputation must be initialized before increases/decreases

```solidity
error NotInitialized(address author);
```

## MaxReputationReached

@notice Emitted when trying to increase reputation at maximum
 @param author Address at max reputation
 @param current Current reputation score
 @param max Maximum allowed reputation (MAX_REPUTATION)
 @dev Reputation cannot exceed MAX_REPUTATION

```solidity
error MaxReputationReached(address author, uint256 current, uint256 max);
```

## MinReputationReached

@notice Emitted when trying to decrease reputation at minimum
 @param author Address at minimum reputation
 @param current Current reputation score (0 or very low)
 @dev Reputation cannot go below 0

```solidity
error MinReputationReached(address author, uint256 current);
```

## ReputationUnderflow

@notice Emitted when decrease would cause reputation underflow
 @param author Address whose reputation would underflow
 @param current Current reputation score
 @param decrease Amount attempting to decrease
 @dev Safe arithmetic check for reputation decreases

```solidity
error ReputationUnderflow(address author, uint256 current, uint256 decrease);
```

## ReputationOverflow

@notice Emitted when increase would cause reputation overflow
 @param author Address whose reputation would overflow
 @param current Current reputation score
 @param increase Amount attempting to increase
 @param max Maximum allowed reputation
 @dev Safe arithmetic check for reputation increases

```solidity
error ReputationOverflow(address author, uint256 current, uint256 increase, uint256 max);
```

## BatchContainsZeroAddress

@notice Emitted when batch operation contains zero address
 @param index Index in the batch array where zero address was found
 @dev All addresses in batch operations must be non-zero

```solidity
error BatchContainsZeroAddress(uint256 index);
```

## BatchSizeExceeded

@notice Emitted when batch size exceeds maximum allowed
 @param size Actual batch size provided
 @param max Maximum allowed batch size
 @dev Prevents gas limit issues and potential DoS

```solidity
error BatchSizeExceeded(uint256 size, uint256 max);
```

## ExternalCallFailed

@notice Emitted when an external contract call fails
 @param contractName Name of the external contract
 @param functionName Name of the function that failed
 @dev Used for try/catch blocks with external calls

```solidity
error ExternalCallFailed(string contractName, string functionName);
```

## CannotVoteForOwnIdea

@notice Emitted when sender votes for own idea
 @param voter Address of sender
 @param ideaId Id of idea
 @dev Used for try/catch blocks with external calls

```solidity
error CannotVoteForOwnIdea(address voter, uint256 ideaId);
```

## VerifiedTimeExpired

@notice Emitted when a submitted verification is already expired
 @param msgSender Wallet that attempted to submit the verification
 @param current Current timestamp
 @param required Verification expiration timestamp that was required to be in the future

```solidity
error VerifiedTimeExpired(address msgSender, uint64 current, uint64 required);
```

## InvalidNonce

@notice Emitted when nonce is invalid
 @param current Current nonce
 @param required Required nonce

```solidity
error InvalidNonce(uint256 current, uint256 required);
```

## InvalidSignatureSigner

@notice Emitted when a recovered signer does not match the trusted backend signer
 @param recoveredSigner Signer recovered from the provided signature
 @param expectedSigner Trusted signer configured in the verifier contract

```solidity
error InvalidSignatureSigner(address recoveredSigner, address expectedSigner);
```

## GrantClaimExpired



```solidity
error GrantClaimExpired(uint256 roundId, uint256 deadline);
```

## GrantDeadlineNotReached



```solidity
error GrantDeadlineNotReached(uint256 roundId, uint256 deadline);
```

## MilestoneSubmissionExpired



```solidity
error MilestoneSubmissionExpired(uint256 roundId, uint8 stage, uint256 deadline);
```

## MilestoneReviewDeadlineNotReached



```solidity
error MilestoneReviewDeadlineNotReached(uint256 roundId, uint8 stage, uint256 deadline);
```

## MilestoneReviewWindowElapsed



```solidity
error MilestoneReviewWindowElapsed(uint256 roundId, uint8 stage, uint256 deadline);
```

## GrantCancellationUnavailable



```solidity
error GrantCancellationUnavailable(uint256 roundId);
```
