# SponsoredCommunityRequest

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/requests/SponsoredCommunityRequest.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `cb97446c4cb481b49f223f5f3a335e47bed1ba41fbc1d03ea2448d945aa593df`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V3/interfaces/ICommunityHub.sol](../../V3/interfaces/ICommunityHub.md)
- [V3/interfaces/ICommunityMembershipSnapshot.sol](../../V3/interfaces/ICommunityMembershipSnapshot.md)
- [V3/interfaces/ICommunitySnapshotHubDeployer.sol](../../V3/interfaces/ICommunitySnapshotHubDeployer.md)
- [V3/libraries/CommunityTypes.sol](../../V3/libraries/CommunityTypes.md)
- [V4/policies/SponsoredCommunityConsent.sol](../policies/SponsoredCommunityConsent.md)
- [V4/interfaces/ISponsoredCommunityRequest.sol](../interfaces/ISponsoredCommunityRequest.md)
- [V4/interfaces/ISponsoredRequestRegistry.sol](../interfaces/ISponsoredRequestRegistry.md)
- [V4/interfaces/ISponsoredRequest.sol](../interfaces/ISponsoredRequest.md)
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](../interfaces/ISponsoredMilestoneEscrow.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/RequestEnums.sol](../utils/RequestEnums.md)
- [V4/utils/EscrowEnums.sol](../utils/EscrowEnums.md)
- [V4/utils/CommunityPolicyErrors.sol](../utils/CommunityPolicyErrors.md)
- [V4/utils/V4Errors.sol](../utils/V4Errors.md)

## SponsoredCommunityRequest

Kind: **contract**. Inherits: `ISponsoredCommunityRequest`, `ReentrancyGuard`.

@title SponsoredCommunityRequest
 @notice Historical Members govern one externally sponsored request and its delivery.
 @dev The underlying Organizer-mode request has THIS ownerless contract as its
 organizer/decision authority. No EOA can select or review on its behalf.
 Applications go directly to that request; every applicant is excluded in
 bounded batches before voting. Not arbitration or unique-person proof.

### State: `MAX_BATCH`

```solidity
uint256 public constant MAX_BATCH = 64
```

@notice Maximum number of applications processed in a single exclusion transaction: 64.

### State: `MAX_REVIEW_CONFLICTS`

```solidity
uint256 public constant MAX_REVIEW_CONFLICTS = 16
```

@notice Maximum additional fixed fee-beneficiary conflicts accepted from the reviewed registry.

### State: `registry`

```solidity
address public immutable registry
```

@notice Fixed directory that created this instance; not an arbitrary caller-selected trust root.

### State: `organizer`

```solidity
address public immutable organizer
```

@notice Fixed human budget sponsor and refund beneficiary, distinct from the underlying child organizer policy.

### State: `community`

```solidity
ICommunityHub public immutable community
```

@notice Fixed Community Hub whose current status/roles are consulted; identity needs an authenticated origin.

### State: `origin`

```solidity
ICommunitySnapshotHubDeployer public immutable origin
```

@notice Fixed reviewed Hub-construction provenance root, not an arbitrary getter-compatible contract.

### State: `membership`

```solidity
ICommunityMembershipSnapshot public immutable membership
```

@notice Recorded snapshot-capable membership of the authenticated Community.

### State: `snapshotBlock`

```solidity
uint256 public immutable snapshotBlock
```

@notice Strictly past end-of-block electorate cutoff, fixed before intake.

### State: `originalPopulation`

```solidity
uint256 public immutable originalPopulation
```

@notice Complete eligible address count at snapshot, before request-specific conflict exclusions.

### State: `applicationDeadline`

```solidity
uint256 public immutable applicationDeadline
```

@notice Exclusive wall-clock end of intake and inclusive start of selection.

### State: `selectionDeadline`

```solidity
uint256 public immutable selectionDeadline
```

@notice Exclusive wall-clock end of selection; silence does not appoint a contractor.

### State: `budget`

```solidity
uint256 public immutable budget
```

@notice Immutable gross budget ceiling, in settlement-token base units.

### State: `usdc`

```solidity
IERC20 public immutable usdc
```

@notice Exact-transfer, non-rebasing settlement token; amounts use its base units.

### State: `request`

```solidity
ISponsoredRequest public immutable request
```

@notice Underlying Organizer-mode request whose authority is this ownerless Community policy.

### State: `consent`

```solidity
SponsoredCommunityConsent public immutable consent
```

@notice New single-use current-Admin approval contract for these exact terms and historical cutoff.

### State: `policyHash`

```solidity
bytes32 public immutable policyHash
```

@notice Chain/instance-bound commitment to this policy and its fixed dependencies/terms.

### State: `reviewConflictHash`

```solidity
bytes32 public immutable reviewConflictHash
```

@notice Hash of the complete ordered additional conflict roster committed to Admin consent.

### State: `funded`

```solidity
bool public funded
```

@notice Whether the human organizer funded this policy and its child after Admin consent.

### State: `electorateSealed`

```solidity
bool public electorateSealed
```

@notice Whether every application has been processed and the denominator is frozen.

### State: `processedApplications`

```solidity
uint256 public processedApplications
```

@notice Number of applications processed for exclusions, including withdrawn and losing entries.

### State: `excludedPopulation`

```solidity
uint256 public excludedPopulation
```

@notice Distinct excluded addresses that actually belonged to the original historical cohort.

### State: `eligiblePopulation`

```solidity
uint256 public eligiblePopulation
```

@notice Historical population minus eligible conflicts; finalized only when electorateSealed is true.

### State: `threshold`

```solidity
uint256 public threshold
```

@notice After sealing, max(floor(eligiblePopulation / 2) + 1, 3); zero beforehand. If population is below three no quorum is possible.

### State: `refundedToOrganizer`

```solidity
uint256 public refundedToOrganizer
```

@notice Cumulative original-sponsor refund already paid; prevents replay after third-party relays.

### State: `selectionDigest`

```solidity
bytes32 public selectionDigest
```

@notice Order-sensitive commitment to recorded candidate/reject-all ballots.

### State: `excluded`

```solidity
mapping(address => bool) public excluded
```

@notice Addresses barred for this order, independent of whether they were historical Members.

### State: `selectionBallots`

```solidity
mapping(address => uint256) public selectionBallots
```

@notice Voter-address to candidate ID plus one; zero is unvoted, one means reject all.

### State: `selectionVotes`

```solidity
mapping(uint256 => uint256) public selectionVotes
```

@notice Candidate ID to distinct ballots; candidate zero is the reject-all option.

### State: `tallies`

```solidity
mapping(uint256 => V4Types.JuryTally) public tallies
```

@notice Monotonic review ID to approval/rejection counts, ballot digest and execution flag.

### State: `milestoneBallots`

```solidity
mapping(uint256 => mapping(address => uint8)) public milestoneBallots
```

@notice Review ID and voter address to encoding: zero unvoted, one approve, two reject.

### Function: `constructor`

```solidity
constructor(
        address organizer_,
        ISponsoredRequestRegistry requests_,
        ICommunitySnapshotHubDeployer origin_,
        address community_,
        uint256 snapshotBlock_,
        uint256 consentExpiresAt,
        V4Types.RequestTerms memory terms
    );
```

@notice Authenticates historical membership through the fixed origin, excludes initial conflicts and constructs exact-request Admin consent.
 @param organizer_ Fixed original organizer; may be an ownerless Community policy for an underlying request.
 @param requests_ Fixed reviewed underlying request registry used by this Community path.
 @param origin_ Exact trusted Hub-construction origin; not a per-request user-selected root.
 @param community_ Reviewed active Community Hub; arbitrary getters do not certify its identity.
 @param snapshotBlock_ Strictly past eligible-cohort cutoff agreed before application intake.
 @param consentExpiresAt Exclusive wall-clock Admin consent expiry, no later than intake close.
 @param terms Complete fixed order/request terms; validation applies before any funding.

### Function: `fund`

```solidity
function fund(address[] calldata approvingAdmins) external nonReentrant;
```

@inheritdoc ISponsoredCommunityRequest

### Function: `processApplications`

```solidity
function processApplications(uint256 batchSize) external nonReentrant;
```

@inheritdoc ISponsoredCommunityRequest

### Function: `castSelectionVote`

```solidity
function castSelectionVote(uint256 applicationId, bytes32 reasonHash) external nonReentrant;
```

@inheritdoc ISponsoredCommunityRequest

### Function: `executeSelection`

```solidity
function executeSelection(uint256 applicationId) external nonReentrant;
```

@inheritdoc ISponsoredCommunityRequest

### Function: `castMilestoneVote`

```solidity
function castMilestoneVote(
        uint256 milestone,
        uint256 reviewId,
        MilestoneDecision decision,
        bytes32 reasonHash
    ) external nonReentrant;
```

@inheritdoc ISponsoredCommunityRequest

### Function: `executeMilestoneDecision`

```solidity
function executeMilestoneDecision(uint256 milestone, uint256 reviewId) external nonReentrant;
```

@inheritdoc ISponsoredCommunityRequest

### Function: `withdrawOrganizerRefund`

```solidity
function withdrawOrganizerRefund() external nonReentrant;
```

@inheritdoc ISponsoredCommunityRequest

### Function: `organizerRefundEntitlement`

```solidity
function organizerRefundEntitlement() public view returns (uint256 amount);
```

@notice Computes the original human sponsor cumulative unused-budget entitlement, independent of live token balances or prior relays.
 @return amount Computes the original human sponsor cumulative unused-budget entitlement, independent of live token balances or prior relays.

### Function: `isEligibleVoter`

```solidity
function isEligibleVoter(address account) public view returns (bool);
```

@notice Checks historical membership and currently recorded exclusions only; not sealing, phase, pause or proof availability.
 @param account Address whose membership/role/roster status is queried.
 @return Checks historical membership and currently recorded exclusions only; not sealing, phase, pause or proof availability.

### Function: `_exclude`

```solidity
function _exclude(address account) private;
```

@dev Records an address exclusion once and subtracts it from population only if historically eligible.
 @param account Address whose membership/role/roster status is queried.

### Function: `_checkVoter`

```solidity
function _checkVoter(address account) private view;
```

@dev Rejects an address absent from the historical non-conflicted electorate.
 @param account Address whose membership/role/roster status is queried.

### Function: `_checkActive`

```solidity
function _checkActive() private view;
```

@dev Requires the authenticated Community to be active; does not pause wall-clock deadlines.

### Function: `_checkSelection`

```solidity
function _checkSelection() private view;
```

@dev Requires sealed electorate, Open child, selection window and active Community.

### Function: `_checkCandidate`

```solidity
function _checkCandidate(uint256 applicationId) private view;
```

@dev Permits reject-all zero; otherwise requires a live application not submitted by the human organizer.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.

### Function: `_checkReview`

```solidity
function _checkReview(uint256 milestone, uint256 reviewId) private view;
```

@dev Requires sealed electorate, Awarded child, active Community and the live unexecuted proof before its fixed deadline.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AddressEmptyCode(address target)`
- `error AddressInsufficientBalance(address account)`
- `error AlreadyVoted()`
- `error CommunityElectorateAlreadySealed()`
- `error CommunityElectorateNotSealed()`
- `error CommunityVoterRequired(address account)`
- `error CustodyShortfall()`
- `error DeadlineNotReached()`
- `error DeadlinePassed()`
- `error FailedInnerCall()`
- `error InvalidApplication()`
- `error InvalidCommunityBatch()`
- `error InvalidCommunityPolicy()`
- `error InvalidReason()`
- `error InvalidReview()`
- `error InvalidState()`
- `error NothingToWithdraw()`
- `error QuorumNotReached()`
- `error ReentrancyGuardReentrantCall()`
- `error SafeERC20FailedOperation(address token)`
- `error Unauthorized()`
- `error UnsupportedTransfer()`
- `event CommunityMilestoneExecuted(uint256 indexed reviewId, uint8 decision, bytes32 decisionHash)`
- `event CommunityMilestoneVote(address indexed voter, uint256 indexed reviewId, uint8 decision, bytes32 reasonHash)`
- `event CommunityRequestCreated(address indexed organizer, address indexed community, address indexed request, address consent, uint256 snapshotBlock, uint256 originalPopulation)`
- `event CommunitySelectionExecuted(uint256 indexed applicationId, bytes32 decisionHash)`
- `event CommunitySelectionVote(address indexed voter, uint256 indexed applicationId, bytes32 reasonHash)`
- `event ElectorateProgress(uint256 processedApplications, uint256 excludedPopulation)`
- `event ElectorateSealed(uint256 eligiblePopulation, uint256 threshold)`
- `event OrganizerRefundWithdrawn(address indexed organizer, uint256 amount)`
