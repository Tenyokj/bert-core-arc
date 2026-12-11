# GrantManagerUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../DAO/GrantManagerUpgradeable.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `587876c805dd3628fb40128dbe8e270488f9004ad1bc3a1997f05310de46d384`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/utils/PausableUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- [interfaces/IGrantManager.sol](../interfaces/IGrantManager.md)
- [interfaces/IFundingPool.sol](../interfaces/IFundingPool.md)
- [interfaces/IIdeaRegistry.sol](../interfaces/IIdeaRegistry.md)
- [interfaces/IVotingSystem.sol](../interfaces/IVotingSystem.md)
- [extensions/Roles/RolesAwareUpgradeable.sol](../extensions/Roles/RolesAwareUpgradeable.md)
- [utils/IdeaStatus.sol](../utils/IdeaStatus.md)
- [utils/Errors.sol](../utils/Errors.md)

## GrantManagerUpgradeable

Kind: **contract**. Inherits: `Initializable`, `ReentrancyGuardUpgradeable`, `PausableUpgradeable`, `RolesAwareUpgradeable`, `IGrantManager`.

@title GrantManager
 @notice Central coordinator for grant rounds, voting, and fund distribution
 @dev Orchestrates the complete DAO grant lifecycle from creation to funding
 @dev Pausable, Upgradeable. The VotingSystem's per-round snapshot selects
      V2.3 backer-governed 20/40/40 or legacy reviewer-governed 30/40/30.
      Payout constants do not occupy storage slots; legacy values remain
      executable policy for legacy rounds, not unused storage placeholders.
 
 @custom:version 1.3.0

### State: `votingSystem`

```solidity
IVotingSystem public votingSystem
```

@notice VotingSystem contract interface

### State: `fundingPool`

```solidity
IFundingPool public fundingPool
```

@notice FundingPool contract interface

### State: `ideaRegistry`

```solidity
IIdeaRegistry public ideaRegistry
```

@notice IdeaRegistry contract interface

### State: `authorSharePercent`

```solidity
uint256 public authorSharePercent
```

@dev Deprecated V2 storage slot retained for proxy-upgrade compatibility.
      The conditional-pledge model uses FundingPool's per-round fee instead.

### State: `INITIAL_PAYOUT_PERCENT`

```solidity
uint256 public constant INITIAL_PAYOUT_PERCENT = 30
```

@notice Initial net-grant percentage for legacy reviewer-governed rounds only.
 @dev Selected only when isBackerMilestoneRound(roundId) is false.
      This constant occupies no storage slot; do not change legacy round economics.

### State: `BACKER_INITIAL_PAYOUT_PERCENT`

```solidity
uint256 public constant BACKER_INITIAL_PAYOUT_PERCENT = 20
```

@notice Initial net-grant percentage for V2.3 backer-governed rounds only.
 @dev Selected when isBackerMilestoneRound(roundId) is true; later stages use 40/40.

### State: `IN_PROCESS_PAYOUT_PERCENT`

```solidity
uint256 public constant IN_PROCESS_PAYOUT_PERCENT = 40
```

@notice In-process net-grant percentage shared by legacy and V2.3 rounds.
 @dev The final tranche is the remaining grant after the selected initial tranche and this 40%.

### State: `MILESTONE_RESUBMIT_COOLDOWN`

```solidity
uint256 public constant MILESTONE_RESUBMIT_COOLDOWN = 48 hours
```

@notice Minimum waiting period before a rejected milestone can be submitted again
 @dev Applies independently per round and per milestone stage

### State: `GRANT_CLAIM_WINDOW`

```solidity
uint256 public constant GRANT_CLAIM_WINDOW = 14 days
```

@notice The winning author must start the grant within two weeks of round settlement.

### State: `IN_PROCESS_SUBMISSION_WINDOW`

```solidity
uint256 public constant IN_PROCESS_SUBMISSION_WINDOW = 45 days
```

@notice Stage-one proof must be submitted within 45 days of the initial payout.

### State: `COMPLETION_SUBMISSION_WINDOW`

```solidity
uint256 public constant COMPLETION_SUBMISSION_WINDOW = 60 days
```

@notice Completion proof must be submitted within 60 days of the stage-one payout.

### State: `MILESTONE_REVIEW_WINDOW`

```solidity
uint256 public constant MILESTONE_REVIEW_WINDOW = 14 days
```

@notice Initial proof review window for legacy reviewers or V2.3 winning backers.

### State: `BACKER_MILESTONE_GRACE_WINDOW`

```solidity
uint256 public constant BACKER_MILESTONE_GRACE_WINDOW = 7 days
```

@notice Additional time after a V2.3 non-quorum result before cancellation.

### State: `BACKER_MILESTONE_QUORUM_BPS`

```solidity
uint256 public constant BACKER_MILESTONE_QUORUM_BPS = 4_000
```

Visibility: public. No field-level NatSpec is present.

### State: `BACKER_MIN_APPROVE_BACKERS`

```solidity
uint256 public constant BACKER_MIN_APPROVE_BACKERS = 3
```

Visibility: public. No field-level NatSpec is present.

### State: `IN_PROCESS_STAGE`

```solidity
uint8 public constant IN_PROCESS_STAGE = 1
```

@notice Milestone identifier for the "project is in active implementation" proof stage

### State: `COMPLETION_STAGE`

```solidity
uint8 public constant COMPLETION_STAGE = 2
```

@notice Milestone identifier for the "project is fully delivered" proof stage

### State: `IN_PROCESS_APPROVAL_THRESHOLD`

```solidity
uint8 public constant IN_PROCESS_APPROVAL_THRESHOLD = 3
```

@notice Legacy reviewer approvals required for the 40% in-process payout.
 @dev Not the V2.3 weighted backer review rule; see _finalizeBackerMilestone.

### State: `IN_PROCESS_MAX_REVIEWERS`

```solidity
uint8 public constant IN_PROCESS_MAX_REVIEWERS = 5
```

@notice Legacy in-process reviewer-vote cap; not a V2.3 backer-count limit.

### State: `COMPLETION_APPROVAL_THRESHOLD`

```solidity
uint8 public constant COMPLETION_APPROVAL_THRESHOLD = 2
```

@notice Legacy reviewer approvals required for the final legacy 30% payout.
 @dev V2.3 completion instead uses weighted backer review and the remaining 40%.

### State: `COMPLETION_MAX_REVIEWERS`

```solidity
uint8 public constant COMPLETION_MAX_REVIEWERS = 3
```

@notice Legacy completion reviewer-vote cap; not a V2.3 backer-count limit.

### Struct: `GrantPayout`

```solidity
struct GrantPayout {
        uint256 ideaId;
        address author;
        uint256 totalGrant;
        uint256 released;
        bool initialClaimed;
        bool inProcessPaid;
        bool completionPaid;
        uint256 initialClaimedAt;
        uint256 inProcessPaidAt;
        bool cancelled;
    }
```

@notice Tracks the staged payout state for a funded round
 @dev Flow:
      1. `totalGrant` is set when the author claims the winning round
      2. `released` increases after every successful payout tranche
      3. boolean flags prevent the same tranche from being paid twice
 @param ideaId Winning idea for the round
 @param author Author entitled to receive the grant tranches
 @param totalGrant Total author-side grant reserved after protocol share is carved out
 @param released Cumulative amount already transferred to the author
 @param initialClaimed True once the selected initial payout (V2.3 20%, legacy 30%) has executed
 @param inProcessPaid True once the 40% in-process milestone payout has been executed
 @param completionPaid True once the remaining completion payout (V2.3 40%, legacy 30%) has executed

### Struct: `MilestoneRequest`

```solidity
struct MilestoneRequest {
        uint256 requestId;
        string metadataURI;
        string details;
        uint256 submittedAt;
        uint256 lastRejectedAt;
        uint8 approvals;
        uint8 rejections;
        uint8 maxReviewers;
        uint8 approvalThreshold;
        bool active;
    }
```

@notice Stores the currently active or most recently settled milestone request for a stage
 @dev Flow:
      1. the author submits a request with proof metadata
      2. reviewers cast approvals or rejections until the request resolves
      3. the request becomes inactive after approval or rejection
      4. `lastRejectedAt` gates resubmission via cooldown enforcement
 @param requestId Monotonic identifier for submissions on the same round/stage
 @param metadataURI Off-chain pointer with rich proof payloads
 @param details Human-readable summary shown to reviewers and indexers
 @param submittedAt Timestamp when the current request version was created
 @param lastRejectedAt Timestamp of the latest rejected request for cooldown tracking
 @param approvals Number of reviewer approvals collected for the active request
 @param rejections Number of reviewer rejections collected for the active request
 @param maxReviewers Maximum number of reviewer votes allowed for the stage
 @param approvalThreshold Number of approvals needed for acceptance
 @param active Whether this request can still receive votes

### State: `_grantPayouts`

```solidity
mapping(uint256 => GrantPayout) private _grantPayouts
```

@notice Round-level payout state keyed by voting round ID
 @dev roundId => staged payout state

### State: `_milestoneRequests`

```solidity
mapping(uint256 => mapping(uint8 => MilestoneRequest)) private _milestoneRequests
```

@notice Latest milestone request state for each round and payout stage
 @dev roundId => stage => request data

### State: `_milestoneVotes`

```solidity
mapping(bytes32 => mapping(address => bool)) private _milestoneVotes
```

@notice Tracks whether a reviewer has already voted on a specific milestone request version
 @dev keccak(roundId, stage, requestId) => reviewer => voted

### Struct: `BackerMilestoneTally`

```solidity
struct BackerMilestoneTally {
        uint256 approveWeight;
        uint256 rejectWeight;
        uint256 approveBackerCount;
        uint256 graceDeadline;
    }
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### State: `_backerMilestoneTallies`

```solidity
mapping(bytes32 => BackerMilestoneTally) private _backerMilestoneTallies
```

@dev keccak(roundId, stage, requestId) => weighted V2.3 vote totals.

### State: `_backerMilestonePositions`

```solidity
mapping(bytes32 => mapping(address => uint8)) private _backerMilestonePositions
```

@dev 0 = no vote, 1 = reject, 2 = approve. Allows a backer to change position before expiry.

### State: `_backerMilestoneProofHashes`

```solidity
mapping(bytes32 => bytes32) private _backerMilestoneProofHashes
```

@dev keccak(roundId, stage, requestId) => immutable V2.3 proof package hash.

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize(
        address _votingSystem,
        address _fundingPool,
        address _ideaRegistry,
        address _rolesRegistry
    ) public initializer;
```

@notice Initializes the GrantManager contract
 @dev Sets up the initial contract addresses for the DAO ecosystem
 @param _votingSystem Address of the VotingSystem contract
 @param _fundingPool Address of the FundingPool contract
 @param _ideaRegistry Address of the IdeaRegistry contract
 @param _rolesRegistry Address of the RolesRegistry contract
 @custom:emits GrantManagerInitialized
 @custom:requires All addresses must be non-zero

### Function: `claimGrant`

```solidity
function claimGrant(uint256 roundId) external nonReentrant whenNotPaused;
```

@notice Claims author grant for a winning idea
 @dev Distributes funds to the author of the winning idea and updates idea status to Funded
 @param roundId The ID of the funding round
 @custom:emits RoundFunded
 @custom:requires Round must not already have funds distributed
 @custom:requires Round must be ended
 @custom:requires Round must have a valid winner (winningIdeaId > 0)
 @custom:requires Winning idea must be in WonVoting status
 @custom:requires Winning idea author must be valid (non-zero address)
 @custom:requires Caller must be the author of the winning idea

### Function: `expireUnclaimedGrant`

```solidity
function expireUnclaimedGrant(uint256 roundId) external nonReentrant whenNotPaused;
```

@notice Expires an unclaimed grant, restoring the winner's full gross pledge for refund.

### Function: `expireMilestoneReview`

```solidity
function expireMilestoneReview(uint256 roundId, uint8 stage) external nonReentrant whenNotPaused;
```

@notice Closes a stalled milestone request after its reviewer window has elapsed.

### Function: `cancelExpiredGrant`

```solidity
function cancelExpiredGrant(uint256 roundId) external nonReentrant whenNotPaused;
```

@notice Cancels an incomplete live grant and opens pro-rata refunds for its unspent net pledge.

### Function: `submitMilestoneProof`

```solidity
function submitMilestoneProof(
        uint256 roundId,
        uint8 stage,
        string memory metadataURI,
        string memory details
    ) external nonReentrant whenNotPaused;
```

@notice Submits proof for the next eligible milestone payout stage
 @dev The author can only have one active request per stage at a time.
      Stage configuration is derived on-chain:
      - stage 1 (`IN_PROCESS_STAGE`) => 3 approvals out of max 5 reviewers
      - stage 2 (`COMPLETION_STAGE`) => 2 approvals out of max 3 reviewers
 @param roundId The ID of the funding round
 @param stage Milestone stage identifier
 @param metadataURI Off-chain metadata pointer with proof materials
 @param details Short human-readable summary of the submission

### Function: `submitBackerMilestoneProof`

```solidity
function submitBackerMilestoneProof(
        uint256 roundId,
        uint8 stage,
        string memory metadataURI,
        string memory details,
        bytes32 proofHash
    ) external nonReentrant whenNotPaused;
```

@notice Submits a V2.3 proof package with an immutable content hash.
 @dev The URI can point to a rich package; the hash prevents its content from being
      silently replaced after backers begin reviewing it.

### Function: `_submitMilestoneProof`

```solidity
function _submitMilestoneProof(
        uint256 roundId,
        uint8 stage,
        string memory metadataURI,
        string memory details,
        bytes32 proofHash,
        bool isBackerGoverned
    ) internal;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `reviewMilestoneProof`

```solidity
function reviewMilestoneProof(
        uint256 roundId,
        uint8 stage,
        bool approved
    ) external nonReentrant whenNotPaused;
```

@notice Reviews the active milestone proof request for a round
 @dev Any address with `REVIEWER_ROLE` may participate until the reviewer cap is reached.
      The request resolves as soon as:
      - approvals reach the configured threshold, or
      - rejections make approval mathematically impossible, or
      - the reviewer cap is exhausted
 @param roundId The ID of the funding round
 @param stage Milestone stage identifier
 @param approved True to approve the request, false to reject

### Function: `castBackerMilestoneVote`

```solidity
function castBackerMilestoneVote(
        uint256 roundId,
        uint8 stage,
        bool approved
    ) external nonReentrant whenNotPaused;
```

@notice Casts or changes a weighted vote on a V2.3 milestone request.
 @dev Only the immutable winning pledge cohort can vote. Weight comes from the
      FundingPool pledge record, not from a caller-supplied value.

### Function: `finalizeBackerMilestone`

```solidity
function finalizeBackerMilestone(uint256 roundId, uint8 stage) external nonReentrant whenNotPaused;
```

@notice Resolves a V2.3 milestone after its full review window has ended.
 @dev Anyone may finalize. Silence never releases funds: missing quorum enters a
      seven-day grace period, then cancels the remaining grant escrow.

### Function: `previewGrant`

```solidity
function previewGrant(uint256 roundId, uint256 ideaId)
        external
        view
        returns (
            uint256 totalGrant,
            uint256 initialPayout,
            uint256 inProcessPayout,
            uint256 completionPayout
        );
```

@notice Previews the milestone schedule for a settled winning pledge.
 @dev The protocol fee is excluded because FundingPool holds it apart from grant escrow.

### Function: `canClaimGrant`

```solidity
function canClaimGrant(uint256 roundId) 
        external 
        view 
        returns (
            bool canClaim, 
            string memory reason
        );
```

@notice Checks if a grant can be claimed for a specific round
 @dev Validates all conditions required for grant claiming
 @param roundId The ID of the funding round
 @return canClaim True if grant can be claimed
 @return reason Human-readable reason if cannot claim

### Function: `getRoundInfo`

```solidity
function getRoundInfo(uint256 roundId) 
        external 
        view 
        returns (
            uint256 winningIdeaId,
            address author,
            IdeaStatus ideaStatus
        );
```

@notice Gets the winning idea and author for a specific round
 @param roundId The ID of the funding round
 @return winningIdeaId The ID of the winning idea
 @return author The address of the winning idea's author
 @return ideaStatus The current status of the winning idea

### Function: `getGrantPayout`

```solidity
function getGrantPayout(uint256 roundId)
        external
        view
        returns (
            uint256 ideaId,
            address author,
            uint256 totalGrant,
            uint256 released,
            bool initialClaimed,
            bool inProcessPaid,
            bool completionPaid,
            uint256 initialClaimedAt,
            uint256 inProcessPaidAt,
            bool cancelled
        );
```

@notice Returns payout tracking information for a round
 @param roundId The ID of the funding round
 @return ideaId Winning idea linked to the payout state
 @return author Author entitled to receive payouts
 @return totalGrant Total grant reserved for the author
 @return released Total amount already released to the author
 @return initialClaimed Whether the initial claim has already happened
 @return inProcessPaid Whether the in-process tranche has been paid
 @return completionPaid Whether the completion tranche has been paid

### Function: `getMilestoneRequest`

```solidity
function getMilestoneRequest(uint256 roundId, uint8 stage)
        external
        view
        returns (
            uint256 requestId,
            string memory metadataURI,
            string memory details,
            uint256 submittedAt,
            uint256 lastRejectedAt,
            uint8 approvals,
            uint8 rejections,
            uint8 maxReviewers,
            uint8 approvalThreshold,
            bool active
        );
```

@notice Returns the latest milestone request state for a round and stage
 @param roundId The ID of the funding round
 @param stage Milestone stage identifier
 @return requestId Sequential identifier for the current request version
 @return metadataURI Off-chain pointer to milestone proof payload
 @return details Human-readable proof summary
 @return submittedAt Timestamp when the request was submitted
 @return lastRejectedAt Timestamp of the previous rejection for cooldown tracking
 @return approvals Number of approvals collected so far
 @return rejections Number of rejections collected so far
 @return maxReviewers Reviewer cap configured for the selected stage
 @return approvalThreshold Number of approvals required for acceptance
 @return active Whether the request is still open for review

### Function: `getBackerMilestoneTally`

```solidity
function getBackerMilestoneTally(uint256 roundId, uint8 stage)
        external
        view
        returns (
            uint256 approveWeight,
            uint256 rejectWeight,
            uint256 approveBackerCount,
            uint256 graceDeadline
        );
```

@notice Returns the weighted state for the latest V2.3 milestone request.

### Function: `getBackerMilestoneProofHash`

```solidity
function getBackerMilestoneProofHash(uint256 roundId, uint8 stage)
        external
        view
        returns (bytes32 proofHash);
```

@notice Returns the latest V2.3 proof package hash for a milestone stage.

### Function: `setFundingPool`

```solidity
function setFundingPool(address _newPool) external onlyAdmin;
```

@notice Updates the funding pool contract address
 @dev Can only be called by the contract admin
 @param _newPool New FundingPool contract address
 @custom:emits FundingPoolUpdated
 @custom:requires Only admin can call
 @custom:requires _newPool cannot be zero address

### Function: `setIdeaRegistry`

```solidity
function setIdeaRegistry(address _newRegistry) external onlyAdmin;
```

@notice Updates the idea registry contract address
 @dev Can only be called by the contract admin
 @param _newRegistry New IdeaRegistry contract address
 @custom:emits IdeaRegistryUpdated
 @custom:requires Only admin can call
 @custom:requires _newRegistry cannot be zero address

### Function: `setVotingSystem`

```solidity
function setVotingSystem(address _newVoting) external onlyAdmin;
```

@notice Updates the voting system contract address
 @dev Can only be called by the contract admin
 @param _newVoting New VotingSystem contract address
 @custom:emits VotingSystemUpdated
 @custom:requires Only admin can call
 @custom:requires _newVoting cannot be zero address

### Function: `pause`

```solidity
function pause() external onlyAdmin;
```

@notice Emergency pause the voting system
 @dev Only admin can pause. Stops all critical operations.
 @custom:requires Only admin can call

### Function: `unpause`

```solidity
function unpause() external onlyAdmin;
```

@notice Unpause the voting system
 @dev Only admin can unpause. Resumes normal operations.
 @custom:requires Only admin can call

### Function: `isPaused`

```solidity
function isPaused() external view returns (bool);
```

@notice Check if contract is paused
 @return bool True if contract is paused

### Function: `_finalizeBackerMilestone`

```solidity
function _finalizeBackerMilestone(uint256 roundId, uint8 stage) internal;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `_cancelBackerGrant`

```solidity
function _cancelBackerGrant(
        uint256 roundId,
        GrantPayout storage payout,
        uint256 deadline
    ) internal;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `_backerVoteKey`

```solidity
function _backerVoteKey(uint256 roundId, uint8 stage, uint256 requestId)
        internal
        pure
        returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `_validateMilestoneSubmission`

```solidity
function _validateMilestoneSubmission(
        uint256 roundId,
        uint8 stage,
        uint256 ideaId,
        uint256 lastRejectedAt
    ) internal view;
```

@notice Validates whether a milestone submission can be created for the given stage
 @dev This function enforces the grant flow:
      - stage 1 is available only after initial funding and only while the idea is `Funded`
      - stage 2 is available only after the in-process tranche was paid and only while the idea is `InProcess`
      - rejected requests must respect the resubmission cooldown
 @param roundId Round identifier
 @param stage Milestone stage identifier
 @param ideaId Winning idea identifier
 @param lastRejectedAt Timestamp of the last rejection for this stage

### Function: `_approveMilestone`

```solidity
function _approveMilestone(
        uint256 roundId,
        uint8 stage,
        GrantPayout storage payout,
        MilestoneRequest storage request
    ) internal;
```

@notice Finalizes an approved milestone and releases the corresponding payout tranche
 @dev Also advances the idea lifecycle in `IdeaRegistry`:
      - approved stage 1 moves the idea into `InProcess`
      - approved stage 2 marks the idea as `Completed`
 @param roundId Round identifier
 @param stage Milestone stage identifier
 @param payout Stored payout data for the round
 @param request Stored milestone request data for the round/stage

### Function: `_milestoneAmount`

```solidity
function _milestoneAmount(uint256 roundId, uint256 totalGrant, uint8 stage) internal view returns (uint256);
```

@notice Returns the author payout amount for a given milestone stage
 @dev Uses the round's snapshotted mode: V2.3 20/40/40 or legacy 30/40/30.
      Stage 2 is the remainder so integer rounding cannot strand grant dust.
 @param roundId Existing round whose immutable milestone mode selects the initial tranche
 @param totalGrant Total author grant reserved for the round
 @param stage Milestone stage identifier
 @return uint256 Amount to release for the given stage

### Function: `_initialPayoutPercent`

```solidity
function _initialPayoutPercent(bool isBackerGoverned) internal pure returns (uint256);
```

@dev Selects executable round policy, not a storage-layout compatibility value.

### Function: `_milestoneDeadline`

```solidity
function _milestoneDeadline(GrantPayout storage payout, uint8 stage) internal view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### State: `__gap`

```solidity
uint256[47] private __gap
```

@notice Storage gap for future upgrades
 @dev Reserved storage space to allow for new variables in upgrades
 @dev Prevents storage collisions when adding new state variables
 
 @custom:upgrade-safety Always include 50 slots gap in upgradeable contracts
 @custom:warning Do not remove or reduce this gap in future versions

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AlreadyDistributed(uint256 roundId)`
- `error BackerMilestoneFinalizationTooEarly(uint256 roundId, uint8 stage, uint256 deadline)`
- `error BackerMilestoneVoteUnavailable(uint256 roundId, uint8 stage, address voter)`
- `error BackerMilestoneVoteUnchanged(uint256 roundId, uint8 stage, address voter)`
- `error BackerMilestoneVotingRequired(uint256 roundId, uint8 stage)`
- `error CannotReviewOwnIdea(address author)`
- `error EnforcedPause()`
- `error ExpectedPause()`
- `error ExternalCallFailed(string contractName, string functionName)`
- `error GrantCancellationUnavailable(uint256 roundId)`
- `error GrantClaimExpired(uint256 roundId, uint256 deadline)`
- `error GrantDeadlineNotReached(uint256 roundId, uint256 deadline)`
- `error IdeaNotEligible(uint256 ideaId, uint8 expectedStatus, uint8 currentStatus)`
- `error InvalidAuthor()`
- `error InvalidInitialization()`
- `error InvalidParameter(string paramName, string reason)`
- `error MilestoneAlreadyReviewed(uint256 roundId, uint8 stage, address reviewer)`
- `error MilestoneCooldownActive(uint256 roundId, uint8 stage, uint256 retryAt)`
- `error MilestoneNotEligible(uint256 roundId, uint8 stage)`
- `error MilestoneRequestActive(uint256 roundId, uint8 stage)`
- `error MilestoneReviewDeadlineNotReached(uint256 roundId, uint8 stage, uint256 deadline)`
- `error MilestoneReviewWindowElapsed(uint256 roundId, uint8 stage, uint256 deadline)`
- `error MilestoneSubmissionExpired(uint256 roundId, uint8 stage, uint256 deadline)`
- `error NoActiveMilestoneRequest(uint256 roundId, uint8 stage)`
- `error NoFundsAllocated(uint256 roundId, uint256 ideaId)`
- `error NoWinner(uint256 roundId)`
- `error NotAdmin()`
- `error NotAuthor(address caller, address expectedAuthor)`
- `error NotInitializing()`
- `error NotReviewer()`
- `error ReentrancyGuardReentrantCall()`
- `error ReviewerLimitReached(uint256 roundId, uint8 stage, uint256 maxReviewers)`
- `error RoundNotEnded(uint256 roundId)`
- `error ZeroAddress(string paramName)`
- `error ZeroLength(string field)`
- `event BackerMilestoneGraceStarted(uint256 indexed roundId, uint8 indexed stage, uint256 requestId, uint256 graceDeadline)`
- `event BackerMilestoneProofHashCommitted(uint256 indexed roundId, uint8 indexed stage, uint256 indexed requestId, bytes32 proofHash)`
- `event BackerMilestoneVoteCast(uint256 indexed roundId, uint8 indexed stage, address indexed backer, bool approved, uint256 weight)`
- `event FundingPoolUpdated(address newFundingPool)`
- `event GrantCancelled(uint256 indexed roundId, uint256 indexed ideaId, uint256 deadline)`
- `event GrantManagerInitialized(address sender)`
- `event IdeaRegistryUpdated(address newIdeaRegistry)`
- `event Initialized(uint64 version)`
- `event MilestoneApproved(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 amount)`
- `event MilestoneProofSubmitted(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 requestId)`
- `event MilestoneRejected(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 requestId)`
- `event MilestoneReviewExpired(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 requestId, uint256 deadline)`
- `event MilestoneReviewed(uint256 indexed roundId, uint8 indexed stage, address indexed reviewer, bool approved)`
- `event Paused(address account)`
- `event RoundFunded(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount)`
- `event UnclaimedGrantExpired(uint256 indexed roundId, uint256 indexed ideaId, uint256 deadline)`
- `event Unpaused(address account)`
- `event VotingSystemUpdated(address newVotingSystem)`
