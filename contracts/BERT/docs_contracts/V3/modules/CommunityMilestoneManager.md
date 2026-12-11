# CommunityMilestoneManager

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/modules/CommunityMilestoneManager.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `7b7ac57aea99ec674b76af8a7a292c88060bd66ab535b82693601174ab4af3d2`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V3/interfaces/ICommunityMilestoneTreasury.sol](../interfaces/ICommunityMilestoneTreasury.md)
- [V3/interfaces/ICommunityMilestoneVoting.sol](../interfaces/ICommunityMilestoneVoting.md)
- [V3/interfaces/ICommunityTrancheGovernance.sol](../interfaces/ICommunityTrancheGovernance.md)
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## CommunityMilestoneManager

Kind: **contract**. Inherits: `ReentrancyGuard`.

@title CommunityMilestoneManager
 @notice V3.1 winner-supporter review flow for a Community execution budget.
 @dev `planId == proposalId`. The sealed winner snapshot preserves financial
      support for refunds. Review weight and count exclude the immutable
      execution recipient, without confiscating that wallet's contribution.
 @custom:version 2.0.1

### State: `CORRECTION_COOLDOWN`

```solidity
uint64 public constant CORRECTION_COOLDOWN = 48 hours
```

@notice Delay before an executor may resubmit one corrected proof.

### State: `NO_QUORUM_GRACE`

```solidity
uint64 public constant NO_QUORUM_GRACE = 2 days
```

@notice Additional review window granted after the first review misses quorum.

### State: `MILESTONE_COUNT`

```solidity
uint8 public constant MILESTONE_COUNT = 2
```

@notice Number of post-initial-tranche milestones in every execution plan.

### State: `TRANCHE_APPROVAL_WINDOW`

```solidity
uint64 public constant TRANCHE_APPROVAL_WINDOW = 7 days
```

@notice Active Community-clock window to approve and pay each fixed tranche.

### State: `votingModule`

```solidity
address public immutable votingModule
```

@notice Voting module authorized to begin a settled execution plan.

### State: `hub`

```solidity
address public immutable hub
```

@notice CommunityHub authorized to relay executor and reviewer actions.

### State: `executionRecipient`

```solidity
address public immutable executionRecipient
```

@notice Fixed Community treasury recipient that executes approved proposals.
 @dev The recipient is immutable so a proposal author cannot redirect plan funds.

### State: `treasury`

```solidity
ICommunityMilestoneTreasury public immutable treasury
```

@notice Treasury ledger that reserves tranches and pays reviewer refunds.

### State: `voting`

```solidity
ICommunityMilestoneVoting public immutable voting
```

@notice Full financial winner snapshots; this Manager applies reviewer exclusions.

### State: `reviewDuration`

```solidity
uint64 public immutable reviewDuration
```

@notice Duration of the ordinary milestone-review window in Community clock time.

### State: `proofDuration`

```solidity
uint64 public immutable proofDuration
```

@notice Maximum Community-clock time for the executor to submit each proof.

### State: `plans`

```solidity
mapping(uint256 planId => CommunityTypes.ExecutionPlan plan) private plans
```

@notice Per-proposal plan state, reserve accounting, and execution deadlines.

### State: `totalSupportWeightByPlan`

```solidity
mapping(uint256 planId => uint256 weight) public totalSupportWeightByPlan
```

@notice Total sealed winning-support weight used only for pro-rata refunds.
 @dev Includes the execution recipient if it funded the winner. The plan's
      eligibleSupportWeight instead excludes that wallet for review quorum.

### State: `eligibleReviewerCountByPlan`

```solidity
mapping(uint256 planId => uint256 count) public eligibleReviewerCountByPlan
```

@notice Fixed count used for the proportional minimum-approver threshold.
 @dev Excludes the execution recipient even if it appears in the snapshot.

### State: `reviews`

```solidity
mapping(uint256 planId => mapping(uint8 milestone => CommunityTypes.MilestoneReview review)) private reviews
```

@notice Review state for each plan milestone and proof attempt.

### State: `reviewChoice`

```solidity
mapping(uint256 planId => mapping(uint8 milestone => mapping(address reviewer => CommunityTypes.MilestoneReviewChoice choice)))
        public reviewChoice
```

@notice Latest review choice cast by a reviewer for a plan milestone.

### State: `reviewAttemptByVoter`

```solidity
mapping(uint256 planId => mapping(uint8 milestone => mapping(address reviewer => uint8 attempt)))
        private reviewAttemptByVoter
```

@notice Proof-attempt number on which each reviewer last voted.
 @dev This allows one vote for a corrected proof while preventing duplicate
      votes during the same review attempt.

### State: `refundClaimed`

```solidity
mapping(uint256 planId => mapping(address supporter => bool claimed)) public refundClaimed
```

@notice Whether a winning supporter already claimed their failed-plan refund.

### State: `refundPaidByPlan`

```solidity
mapping(uint256 planId => uint256 amount) public refundPaidByPlan
```

@notice Aggregate refunds paid for a failed plan, including rounding dust handling.

### State: `refundClaimCountByPlan`

```solidity
mapping(uint256 planId => uint256 count) public refundClaimCountByPlan
```

@notice Count of winning supporters that have claimed a failed-plan refund.

### State: `unresolvedPlanCount`

```solidity
uint256 public unresolvedPlanCount
```

@notice Number of plans that still block an eligible winning supporter's exit.

### State: `pendingTrancheByPlan`

```solidity
mapping(uint256 planId => uint8 tranche) public pendingTrancheByPlan
```

@notice Pending payment stage: zero for initial 20%, one/two for reviewed 40% tranches.

### State: `tranches`

```solidity
mapping(uint256 planId => mapping(uint8 tranche => CommunityTypes.ExecutionTranche terms)) private tranches
```

@dev Per-plan, per-stage immutable terms. A stage opens exactly once.

### State: `trancheApprovalNonce`

```solidity
mapping(uint256 planId => mapping(uint8 tranche => mapping(address admin => uint256 nonce))) private trancheApprovalNonce
```

@dev Admin role nonce captured by an approval; zero means never approved this stage.

### State: `trancheApprovers`

```solidity
mapping(uint256 planId => mapping(uint8 tranche => address[] admins)) private trancheApprovers
```

@dev Distinct recorded approvers for discovery only; execution checks a threshold-sized witness.

### Event: `ExecutionPlanStarted`

```solidity
event ExecutionPlanStarted(uint256 indexed planId, uint256 indexed proposalId, uint256 budget, uint256 initialTranche);
```

@notice Emitted when voting reserves a winner budget; quorum-enabled plans release nothing yet.
 @param planId Execution-plan ID, equal to the winning proposal ID.
 @param proposalId Proposal selected by its governance lane.
 @param budget Total Community treasury budget reserved for execution.
 @param initialTranche Actually released at start; zero in quorum-enabled Managers.

### Event: `MilestoneProofSubmitted`

```solidity
event MilestoneProofSubmitted(uint256 indexed planId, uint8 indexed milestone, bytes32 evidenceHash, uint256 closesAt);
```

@notice Emitted when the execution recipient submits proof for the active milestone.
 @param planId Execution-plan ID receiving a proof submission.
 @param milestone One-based milestone number being reviewed.
 @param evidenceHash Content hash of off-chain proof material.
 @param closesAt Community-clock deadline for reviewers to vote on this proof.

### Event: `MilestoneReviewCast`

```solidity
event MilestoneReviewCast(uint256 indexed planId, uint8 indexed milestone, address indexed reviewer, bool approved, uint256 weight);
```

@notice Emitted when an eligible winner supporter reviews a milestone proof.
 @param planId Execution-plan ID under review.
 @param milestone One-based milestone number under review.
 @param reviewer Winning supporter who cast the review.
 @param approved Whether the reviewer accepted the submitted proof.
 @param weight Immutable supporter weight counted for the review.

### Event: `MilestoneApproved`

```solidity
event MilestoneApproved(uint256 indexed planId, uint8 indexed milestone, uint256 releasedAmount);
```

@notice Emitted after a milestone passes quorum, approval, and unique-reviewer checks.
 @param planId Execution-plan ID whose milestone passed.
 @param milestone One-based milestone number that passed.
 @param releasedAmount Actually released by review finalization; zero until the separate tranche payment.

### Event: `MilestoneCorrectionOpened`

```solidity
event MilestoneCorrectionOpened(uint256 indexed planId, uint8 indexed milestone, uint256 availableAt);
```

@notice Emitted after the first rejected proof opens a correction path.
 @param planId Execution-plan ID entering correction cooldown.
 @param milestone One-based milestone requiring corrected proof.
 @param availableAt Community-clock time at which resubmission becomes available.

### Event: `MilestoneGraceOpened`

```solidity
event MilestoneGraceOpened(uint256 indexed planId, uint8 indexed milestone, uint256 closesAt);
```

@notice Emitted when an under-quorum review receives its final grace window.
 @param planId Execution-plan ID receiving a grace review.
 @param milestone One-based milestone receiving the grace review.
 @param closesAt Community-clock deadline for the grace review.

### Event: `ExecutionPlanFailed`

```solidity
event ExecutionPlanFailed(uint256 indexed planId, uint256 refundableAmount);
```

@notice Emitted when a plan fails and its unreleased reserve becomes refundable.
 @param planId Failed execution-plan ID.
 @param refundableAmount Unreleased budget available pro rata to winning supporters.

### Event: `ExecutionPlanCompleted`

```solidity
event ExecutionPlanCompleted(uint256 indexed planId);
```

@notice Emitted after the final milestone releases the remaining plan reserve.
 @param planId Execution-plan ID that completed successfully.

### Event: `ExecutionRefundClaimed`

```solidity
event ExecutionRefundClaimed(uint256 indexed planId, address indexed supporter, uint256 amount);
```

@notice Emitted after a winning supporter withdraws their failed-plan refund.
 @param planId Failed execution-plan ID.
 @param supporter Winning supporter receiving the refund.
 @param amount Pro-rata refund amount, including final-claimer rounding dust.

### Event: `ExecutionTrancheReady`

```solidity
event ExecutionTrancheReady(uint256 indexed planId, uint8 indexed tranche, uint256 amount, uint64 readyAt, uint64 expiresAt, uint256 approvalThreshold);
```

@notice Opens an immutable payment authorization; no capital is released yet.
 @param planId Winning execution plan. @param tranche Zero, one or two.
 @param amount Fixed USDC amount. @param readyAt Active-time opening timestamp. @param expiresAt Active-time payment deadline.
 @param approvalThreshold Distinct current Admin approvals required.

### Event: `ExecutionTrancheApproved`

```solidity
event ExecutionTrancheApproved(uint256 indexed planId, uint8 indexed tranche, address indexed admin, uint256 roleNonce);
```

@notice Records a current Admin's explicit approval of one tranche.
 @param planId Execution plan. @param tranche Payment stage. @param admin Approving wallet. @param roleNonce Admin role incarnation.

### Event: `ExecutionTranchePaid`

```solidity
event ExecutionTranchePaid(uint256 indexed planId, uint8 indexed tranche, address indexed recipient, uint256 amount);
```

@notice Records an actual Treasury transfer after quorum validation.
 @param planId Execution plan. @param tranche Payment stage. @param recipient Immutable payee. @param amount Amount transferred.

### Event: `ExecutionTrancheExpired`

```solidity
event ExecutionTrancheExpired(uint256 indexed planId, uint8 indexed tranche);
```

@notice Marks an unpaid payment authorization expired before the plan is failed.
 @param planId Execution plan. @param tranche Expired payment stage.

### Modifier: `onlyVotingModule`

```solidity
modifier onlyVotingModule();
```

@notice Restricts plan creation to the Community voting module.

### Modifier: `onlyHub`

```solidity
modifier onlyHub();
```

@notice Restricts user-originated execution actions to the CommunityHub relay.

### Function: `constructor`

```solidity
constructor(
        address hub_,
        address votingModule_,
        address executionRecipient_,
        ICommunityMilestoneTreasury treasury_,
        ICommunityMilestoneVoting voting_,
        uint64 reviewDuration_,
        uint64 proofDuration_
    );
```

@notice Creates a milestone manager for exactly one Community.
 @param hub_ CommunityHub that checks caller permissions and forwards actions.
 @param votingModule_ CommunityVotingModule that settles winners and starts plans.
 @param executionRecipient_ Immutable treasury recipient responsible for delivery.
 @param treasury_ Treasury module holding Community reserves and refunds.
 @param voting_ Winner snapshot supplying immutable financial support weights.
 @param reviewDuration_ Review duration constrained to one through fourteen days.
 @param proofDuration_ Deadline allowed for each proof submission.

### Function: `getPlan`

```solidity
function getPlan(uint256 planId) external view returns (CommunityTypes.ExecutionPlan memory);
```

@notice Returns all execution-plan accounting and lifecycle state.
 @param planId Winning proposal/execution-plan ID to inspect.
 @return plan Stored plan data; a zero-valued struct means no plan exists.

### Function: `getExecutionTranche`

```solidity
function getExecutionTranche(uint256 planId, uint8 tranche) external view returns (CommunityTypes.ExecutionTranche memory terms);
```

@notice Returns immutable payment terms and actual payment state. @param planId Plan ID. @param tranche Stage zero through two. @return terms Payment amount, opening/deadline, threshold and paid flag.

### Function: `getExecutionTrancheApprovers`

```solidity
function getExecutionTrancheApprovers(uint256 planId, uint8 tranche) external view returns (address[] memory admins);
```

@notice Returns recorded approvers for UI discovery, including any subsequently removed Admins. @param planId Plan ID. @param tranche Payment stage. @return admins Recorded distinct wallets; revalidate each before execution.

### Function: `hasExecutionTrancheApproval`

```solidity
function hasExecutionTrancheApproval(uint256 planId, uint8 tranche, address admin) public view returns (bool valid);
```

@notice Checks whether an approval belongs to the wallet's current Admin incarnation. @param planId Plan ID. @param tranche Payment stage. @param admin Wallet to inspect. @return valid False for non-approvers, removed or reappointed Admins.

### Function: `approveExecutionTranche`

```solidity
function approveExecutionTranche(address admin, uint256 planId, uint64 communityTime) external onlyHub;
```

@notice Records an explicit approval; does not transfer money or restart the deadline. @param admin Original Admin caller supplied by Hub. @param planId Plan whose pending tranche is approved. @param communityTime Current pause-adjusted time.

### Function: `executeExecutionTranche`

```solidity
function executeExecutionTranche(uint256 planId, address[] calldata approvingAdmins, uint64 communityTime) external onlyHub nonReentrant;
```

@notice Pays exactly one fixed tranche after current Admin quorum is proven.
 @dev Witness size equals the immutable threshold and addresses must be strictly
      ascending, so execution does not scan historical Admins or accept duplicates.
      Any caller may relay through Hub; recipient and amount cannot be supplied.
 @param planId Pending execution plan.
 @param approvingAdmins Sorted distinct current Admins whose approvals are recorded.
 @param communityTime Active Community time; must precede the fixed deadline.

### Function: `expireExecutionTranche`

```solidity
function expireExecutionTranche(uint256 planId, uint64 communityTime) external onlyHub nonReentrant;
```

@notice Fails an unpaid authorization at its deadline, refunding all capital not actually transferred. @param planId Pending plan. @param communityTime Current active time; pause freezes expiry.

### Function: `getReview`

```solidity
function getReview(uint256 planId, uint8 milestone)
        external
        view
        returns (CommunityTypes.MilestoneReview memory);
```

@notice Returns the latest proof-review state for one plan milestone.
 @param planId Execution-plan ID to inspect.
 @param milestone One-based milestone number to inspect.
 @return review Stored review data, including weights, deadlines, and proof attempts.

### Function: `startExecutionPlan`

```solidity
function startExecutionPlan(uint256 proposalId, uint256 budget, uint256 totalSupportWeight, uint64 communityTime)
        external
        onlyVotingModule
        nonReentrant;
```

@notice Reserves a winning proposal budget and opens initial twenty-percent authorization.
 @dev Called only after the voting module sealed the winner snapshot. The
      whole budget stays protected until each Admin-authorized transfer
      or failed-plan refund. The proof clock starts only on actual payment.
 @param proposalId Winning proposal ID, reused as the execution-plan ID.
 @param budget Full Community treasury amount approved for this proposal.
 @param totalSupportWeight Full sealed winner weight, including any executor contribution.
 @param communityTime Pausable Community clock time used to start the proof deadline.

### Function: `submitMilestoneProof`

```solidity
function submitMilestoneProof(address executor, uint256 planId, bytes32 evidenceHash, uint64 communityTime) external onlyHub;
```

@notice Opens review for the active milestone using an off-chain evidence hash.
 @dev The Hub supplies the original caller as `executor`; only the immutable
      Community execution recipient can submit proof. Corrected proof
      submissions create a new review attempt with fresh vote eligibility.
 @param executor Original external caller forwarded by CommunityHub.
 @param planId Execution-plan ID receiving the proof.
 @param evidenceHash Content hash that locates the proof bundle off chain.
 @param communityTime Current pausable Community clock time.

### Function: `castMilestoneReview`

```solidity
function castMilestoneReview(address reviewer, uint256 planId, bool approved, uint64 communityTime) external onlyHub;
```

@notice Records an eligible winning supporter's review for the active proof attempt.
 @dev A reviewer may vote once per proof attempt. Only snapshot supporters
      of the winning proposal have nonzero weight. The voting module rejects
      author votes. This function independently rejects the execution recipient,
      regardless of its membership, Admin status or recorded financial support.
 @param reviewer Original Community member forwarded by CommunityHub.
 @param planId Execution-plan ID under review.
 @param approved Whether the reviewer accepts the submitted evidence.
 @param communityTime Current pausable Community clock time.

### Function: `finalizeMilestoneReview`

```solidity
function finalizeMilestoneReview(uint256 planId, uint64 communityTime) external onlyHub nonReentrant;
```

@notice Resolves an expired review into tranche authorization, correction, grace or failure.
 @dev A review requires: (1) the milestone quorum over the sealed winning
      support weight, (2) 6,667 bps weighted approval among participating
      reviewers, and (3) the minimum count of distinct approving wallets.
      An under-quorum initial review receives one grace window; a rejected
      first proof receives one correction opportunity; all terminal failures
      seed refunds from the unreleased treasury reserve.
 @param planId Execution-plan ID whose active review is ready to resolve.
 @param communityTime Current pausable Community clock time.

### Function: `reopenAfterCorrection`

```solidity
function reopenAfterCorrection(address executor, uint256 planId, uint64 communityTime) external onlyHub;
```

@notice Reopens the first rejected proof of either milestone for one correction.
 @dev Previous review tallies are reset, while the proof-attempt counter is
      retained so each supporter may cast one fresh vote on the correction.
      Reopening cannot extend the fixed correction proof deadline.
 @param executor Original external caller forwarded by CommunityHub.
 @param planId Execution-plan ID leaving correction cooldown.
 @param communityTime Current pausable Community clock time.

### Function: `failExpiredPlan`

```solidity
function failExpiredPlan(uint256 planId, uint64 communityTime) external onlyHub;
```

@notice Fails a plan whose recipient missed an initial or correction proof deadline.
 @dev Expiry is also available without the recipient reopening a rejected proof.
 @param planId Execution-plan ID to fail for proof-submission inactivity.
 @param communityTime Current pausable Community clock time.

### Function: `claimFailedPlanRefund`

```solidity
function claimFailedPlanRefund(address supporter, uint256 planId) external onlyHub nonReentrant;
```

@notice Pays a failed plan's unreleased budget back to a winning supporter.
 @dev Refunds are proportional to full immutable winner support weight,
      including any execution-recipient contribution excluded from review. The final
      claimer receives any integer-division dust, ensuring the full reserve
      is distributable without leaving stranded treasury accounting.
 @param supporter Original Community member forwarded by CommunityHub.
 @param planId Failed execution-plan ID from which to claim.

### Function: `canReleaseReviewerLock`

```solidity
function canReleaseReviewerLock(uint256 planId, address supporter) external view returns (bool);
```

@notice Reports whether one winning supporter may release their exit lock.
 @dev Completion releases every reviewer lock. On failure, each supporter
      remains locked only until they personally claim their pro-rata refund.
 @param planId Execution-plan ID that created the reviewer exit lock.
 @param supporter Winning supporter whose lock is being checked.
 @return releasable Whether the voting module may clear this plan's lock.

### Function: `_failPlan`

```solidity
function _failPlan(uint256 planId) private;
```

@notice Marks a plan failed and converts every unreleased tranche into refunds.
 @param planId Execution-plan ID that reached a terminal failure condition.

### Function: `_ceilDiv`

```solidity
function _ceilDiv(uint256 numerator, uint256 denominator) private pure returns (uint256);
```

@notice Divides two unsigned integers and rounds any nonzero remainder up.
 @param numerator Value to divide.
 @param denominator Nonzero divisor.
 @return quotient Ceiling of `numerator / denominator`.

### Function: `_openTranche`

```solidity
function _openTranche(uint256 planId, uint8 stage, uint256 amount, uint64 communityTime) private;
```

@dev Opens each stage exactly once; approvals never extend its deadline.

### Function: `_requirePendingTranche`

```solidity
function _requirePendingTranche(uint256 planId, uint64 communityTime) private view returns (CommunityTypes.ExecutionTranche storage tranche);
```

@dev Returns a pending authorization only while both approval and payment remain permitted.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error ReentrancyGuardReentrantCall()`
- `event ExecutionPlanCompleted(uint256 indexed planId)`
- `event ExecutionPlanFailed(uint256 indexed planId, uint256 refundableAmount)`
- `event ExecutionPlanStarted(uint256 indexed planId, uint256 indexed proposalId, uint256 budget, uint256 initialTranche)`
- `event ExecutionRefundClaimed(uint256 indexed planId, address indexed supporter, uint256 amount)`
- `event ExecutionTrancheApproved(uint256 indexed planId, uint8 indexed tranche, address indexed admin, uint256 roleNonce)`
- `event ExecutionTrancheExpired(uint256 indexed planId, uint8 indexed tranche)`
- `event ExecutionTranchePaid(uint256 indexed planId, uint8 indexed tranche, address indexed recipient, uint256 amount)`
- `event ExecutionTrancheReady(uint256 indexed planId, uint8 indexed tranche, uint256 amount, uint64 readyAt, uint64 expiresAt, uint256 approvalThreshold)`
- `event MilestoneApproved(uint256 indexed planId, uint8 indexed milestone, uint256 releasedAmount)`
- `event MilestoneCorrectionOpened(uint256 indexed planId, uint8 indexed milestone, uint256 availableAt)`
- `event MilestoneGraceOpened(uint256 indexed planId, uint8 indexed milestone, uint256 closesAt)`
- `event MilestoneProofSubmitted(uint256 indexed planId, uint8 indexed milestone, bytes32 evidenceHash, uint256 closesAt)`
- `event MilestoneReviewCast(uint256 indexed planId, uint8 indexed milestone, address indexed reviewer, bool approved, uint256 weight)`
