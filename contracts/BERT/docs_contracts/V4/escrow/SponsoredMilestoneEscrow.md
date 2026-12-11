# SponsoredMilestoneEscrow

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/escrow/SponsoredMilestoneEscrow.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `52a7067665cb648b8b0502f01b0d439316566a614c4b14bfc86dc0af6dae8606`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/math/Math.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](../interfaces/ISponsoredMilestoneEscrow.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/EscrowEnums.sol](../utils/EscrowEnums.md)
- [V4/utils/V4Errors.sol](../utils/V4Errors.md)

## SponsoredMilestoneEscrow

Kind: **contract**. Inherits: `ISponsoredMilestoneEscrow`, `ReentrancyGuard`.

@title SponsoredMilestoneEscrow
 @notice Local V4 delivery kernel for a single already selected contractor.
 @dev Not a complete request/selection protocol. The immutable decision authority
 must be the organizer or a separately reviewed Jury/Community policy.
 There is no owner, upgrade, arbitrary withdrawal, pause or arbitration.
 Only exact-transfer, non-rebasing ERC20 assets are supported.
 @custom:version 1.0.0

### State: `BPS`

```solidity
uint256 public constant BPS = 10_000
```

@notice Basis-point denominator; 10000 represents the entire gross amount.

### State: `MAX_MILESTONES`

```solidity
uint256 public constant MAX_MILESTONES = 8
```

@notice Maximum fixed delivery stages per application/order: eight.

### State: `MAX_WINDOW`

```solidity
uint256 public constant MAX_WINDOW = 90 days
```

@notice Maximum permitted duration of any bounded order window: 90 days.

### State: `usdc`

```solidity
IERC20 public immutable override usdc
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `sponsor`

```solidity
address public immutable override sponsor
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `executor`

```solidity
address public immutable override executor
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `decisionAuthority`

```solidity
address public immutable override decisionAuthority
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `feeReceiver`

```solidity
address public immutable override feeReceiver
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `feeBps`

```solidity
uint256 public immutable override feeBps
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `agreementHash`

```solidity
bytes32 public immutable override agreementHash
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `configurationHash`

```solidity
bytes32 public immutable override configurationHash
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `acceptBy`

```solidity
uint256 public immutable override acceptBy
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `reviewWindow`

```solidity
uint256 public immutable override reviewWindow
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `reviewGraceWindow`

```solidity
uint256 public immutable override reviewGraceWindow
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `correctionWindow`

```solidity
uint256 public immutable override correctionWindow
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `nextMilestoneStartWindow`

```solidity
uint256 public immutable override nextMilestoneStartWindow
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `budget`

```solidity
uint256 public immutable override budget
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `status`

```solidity
EscrowStatus public override status
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `currentMilestone`

```solidity
uint256 public override currentMilestone
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `deliveryDeadline`

```solidity
uint256 public override deliveryDeadline
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `reviewDueAt`

```solidity
uint256 public override reviewDueAt
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `reviewDeadline`

```solidity
uint256 public override reviewDeadline
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `nextMilestoneStartDeadline`

```solidity
uint256 public override nextMilestoneStartDeadline
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `reviewId`

```solidity
uint256 public override reviewId
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `proofHash`

```solidity
bytes32 public override proofHash
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `correctionUsed`

```solidity
bool public override correctionUsed
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `remainingBudget`

```solidity
uint256 public override remainingBudget
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `approvedGross`

```solidity
uint256 public override approvedGross
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `earnedFee`

```solidity
uint256 public override earnedFee
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `totalCredits`

```solidity
uint256 public override totalCredits
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `credits`

```solidity
mapping(address => uint256) public override credits
```

@inheritdoc ISponsoredMilestoneEscrow

### State: `_milestones`

```solidity
V4Types.Milestone[] private _milestones
```

@dev Ordered fixed requirements, gross amounts and delivery windows accepted by the executor.

### Function: `constructor`

```solidity
constructor(
        IERC20 token,
        V4Types.EscrowTerms memory terms,
        V4Types.Milestone[] memory milestones
    );
```

@notice Pins complete delivery terms and schedule without funding or paying an advance.
 @param token Exact-transfer settlement token, not a native gas balance.
 @param terms Complete fixed order/request terms; validation applies before any funding.
 @param milestones Ordered fixed stage requirements, gross amounts and delivery windows; one to eight entries.

### Function: `fund`

```solidity
function fund() external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `accept`

```solidity
function accept(bytes32 expectedConfigurationHash) external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `decline`

```solidity
function decline() external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `startNextMilestone`

```solidity
function startNextMilestone() external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `submitProof`

```solidity
function submitProof(bytes32 evidenceHash) external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `decide`

```solidity
function decide(
        uint256 milestone,
        uint256 expectedReviewId,
        MilestoneDecision decision,
        bytes32 reasonHash
    ) external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow
 @dev Approval vests backed pull-credits, not an external token transfer. It is
       final: there is no appeal or sponsor veto, including after a later expiry.

### Function: `expire`

```solidity
function expire() external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `withdraw`

```solidity
function withdraw(address payee) external nonReentrant;
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `milestoneCount`

```solidity
function milestoneCount() external view returns (uint256);
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `getMilestone`

```solidity
function getMilestone(uint256 index) external view returns (V4Types.Milestone memory);
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `accounting`

```solidity
function accounting() external view returns (
        uint256 actual,
        uint256 reserved,
        uint256 claimable,
        uint256 surplus,
        uint256 shortfall
    );
```

@inheritdoc ISponsoredMilestoneEscrow

### Function: `_approve`

```solidity
function _approve() private;
```

@dev Moves one gross stage reservation into irreversible net/fee credits using cumulative floor rounding, then advances the stage or completes.

### Function: `_startMilestone`

```solidity
function _startMilestone() private;
```

@dev Starts the explicit delivery clock for the active index and clears stale proof/review/start metadata.

### Function: `_terminate`

```solidity
function _terminate(TerminationReason reason) private;
```

@dev Converts only unapproved remainingBudget into fixed sponsor credit; previously earned credits are not clawed back.
 @param reason Terminal cause for refunding only the unapproved remainder.

### Function: `_credit`

```solidity
function _credit(address payee, uint256 amount) private;
```

@dev Increases one beneficiary credit and aggregate liability together, including a possible zero increment.
 @param payee Existing fixed credit beneficiary; tokens always go to this same address.
 @param amount Settlement-token base units, not an extra payment on top of funded budget.

### Function: `_validWindow`

```solidity
function _validWindow(uint256 value) private pure returns (bool);
```

@dev Checks a positive bounded duration no longer than MAX_WINDOW.
 @param value Duration in seconds to validate against the positive MAX_WINDOW bound.
 @return True only for a positive duration no longer than MAX_WINDOW.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AddressEmptyCode(address target)`
- `error AddressInsufficientBalance(address account)`
- `error CustodyShortfall()`
- `error DeadlineNotReached()`
- `error DeadlinePassed()`
- `error FailedInnerCall()`
- `error InvalidEvidence()`
- `error InvalidState()`
- `error InvalidTerms()`
- `error MathOverflowedMulDiv()`
- `error NothingToWithdraw()`
- `error PreviousPaymentUnclaimed()`
- `error ReentrancyGuardReentrantCall()`
- `error SafeERC20FailedOperation(address token)`
- `error StaleReview()`
- `error Unauthorized()`
- `error UnsupportedTransfer()`
- `event CorrectionOpened(uint256 indexed milestone, uint256 deliveryDeadline)`
- `event CreditWithdrawn(address indexed payee, uint256 amount)`
- `event Funded(address indexed sponsor, uint256 grossBudget)`
- `event MilestoneApproved(uint256 indexed milestone, uint256 indexed reviewId, uint256 gross, uint256 executorCredit, uint256 feeCredit)`
- `event MilestoneStarted(uint256 indexed milestone, uint256 deliveryDeadline)`
- `event OrderAccepted(address indexed executor, bytes32 agreementHash)`
- `event OrderCompleted()`
- `event OrderTerminated(uint8 reason, uint256 sponsorRefund)`
- `event ProofRejected(uint256 indexed milestone, uint256 indexed reviewId, bytes32 reasonHash, bool terminal)`
- `event ProofSubmitted(uint256 indexed milestone, uint256 indexed reviewId, bytes32 proofHash, uint256 reviewDueAt, uint256 reviewDeadline)`
- `event ReviewDecided(uint256 indexed milestone, uint256 indexed reviewId, address indexed authority, uint8 decision, bytes32 reasonHash)`
