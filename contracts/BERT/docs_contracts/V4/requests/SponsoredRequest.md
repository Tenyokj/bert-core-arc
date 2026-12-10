# SponsoredRequest

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/requests/SponsoredRequest.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `724d2cf79079c70d89296ad26f5765e915999cf212a49badc5c0c2b3b326dfe0`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V4/interfaces/ISponsoredRequest.sol](../interfaces/ISponsoredRequest.md)
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](../interfaces/ISponsoredMilestoneEscrow.md)
- [V4/interfaces/ISponsoredOrderDeployer.sol](../interfaces/ISponsoredOrderDeployer.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/RequestEnums.sol](../utils/RequestEnums.md)
- [V4/utils/EscrowEnums.sol](../utils/EscrowEnums.md)
- [V4/utils/V4Errors.sol](../utils/V4Errors.md)

## SponsoredRequest

Kind: **contract**. Inherits: `ISponsoredRequest`, `ReentrancyGuard`.

@title SponsoredRequest
 @notice One prefunded brief, competing proposals and a single delivery award.
 @dev Deploy through a verified registry with pinned constructor helpers. This
 contract is the child's refund sponsor, not the economic organizer.
 All refunds can only leave this wrapper for the fixed organizer.
 @custom:version 1.0.0

### State: `MAX_WINDOW`

```solidity
uint256 public constant MAX_WINDOW = 90 days
```

@notice Maximum permitted duration of any bounded order window: 90 days.

### State: `MAX_MILESTONES`

```solidity
uint256 public constant MAX_MILESTONES = 8
```

@notice Maximum fixed delivery stages per application/order: eight.

### State: `registry`

```solidity
address public immutable override registry
```

@inheritdoc ISponsoredRequest

### State: `organizer`

```solidity
address public immutable override organizer
```

@inheritdoc ISponsoredRequest

### State: `requestHash`

```solidity
bytes32 public immutable override requestHash
```

@inheritdoc ISponsoredRequest

### State: `threshold`

```solidity
uint256 public immutable override threshold
```

@inheritdoc ISponsoredRequest

### State: `usdc`

```solidity
IERC20 public immutable usdc
```

@notice Exact-transfer, non-rebasing settlement token; amounts use its base units.

### State: `escrowDeployer`

```solidity
ISponsoredOrderDeployer public immutable escrowDeployer
```

@notice Fixed stateless Organizer escrow constructor helper; receives no allowance.

### State: `juryDeployer`

```solidity
ISponsoredOrderDeployer public immutable juryDeployer
```

@notice Fixed stateless Jury/escrow constructor helper; receives no allowance.

### State: `_terms`

```solidity
V4Types.RequestTerms private _terms
```

@dev Private immutable-by-API request terms copied at construction.

### State: `_jurors`

```solidity
address[] private _jurors
```

@dev Ordered, fixed juror roster; address inequality does not establish independent people.

### State: `isJuror`

```solidity
mapping(address => bool) public override isJuror
```

@inheritdoc ISponsoredRequest

### State: `status`

```solidity
RequestStatus public override status
```

@inheritdoc ISponsoredRequest

### State: `applicationCount`

```solidity
uint256 public override applicationCount
```

@inheritdoc ISponsoredRequest

### State: `selectedApplication`

```solidity
uint256 public override selectedApplication
```

@inheritdoc ISponsoredRequest

### State: `deliveryEscrow`

```solidity
ISponsoredMilestoneEscrow public override deliveryEscrow
```

@inheritdoc ISponsoredRequest

### State: `deliveryPolicy`

```solidity
address public override deliveryPolicy
```

@inheritdoc ISponsoredRequest

### State: `reservedBudget`

```solidity
uint256 public override reservedBudget
```

@inheritdoc ISponsoredRequest

### State: `refundCredit`

```solidity
uint256 public override refundCredit
```

@inheritdoc ISponsoredRequest

### State: `deliveryRefundRecorded`

```solidity
uint256 public override deliveryRefundRecorded
```

@inheritdoc ISponsoredRequest

### State: `selectionDigest`

```solidity
bytes32 public selectionDigest
```

@notice Order-sensitive commitment to recorded candidate/reject-all ballots.

### State: `_applications`

```solidity
mapping(uint256 => V4Types.Application) private _applications
```

@dev One immutable application record per nonzero ID, except its withdrawal flag.

### State: `_applicationMilestones`

```solidity
mapping(uint256 => V4Types.Milestone[]) private _applicationMilestones
```

@dev Ordered immutable delivery schedule per submitted application ID.

### State: `applicationOf`

```solidity
mapping(address => uint256) public override applicationOf
```

@inheritdoc ISponsoredRequest

### State: `selectionBallots`

```solidity
mapping(address => uint256) public override selectionBallots
```

@inheritdoc ISponsoredRequest

### State: `selectionVotes`

```solidity
mapping(uint256 => uint256) public override selectionVotes
```

@inheritdoc ISponsoredRequest

### Function: `constructor`

```solidity
constructor(
        address organizer_,
        V4Types.RequestTerms memory terms,
        address[] memory jurors,
        uint256 requiredVotes,
        ISponsoredOrderDeployer escrowDeployer_,
        ISponsoredOrderDeployer juryDeployer_
    );
```

@notice Pins an isolated draft brief, roster, windows and construction helpers; no budget is transferred.
 @param organizer_ Fixed original organizer; may be an ownerless Community policy for an underlying request.
 @param terms Complete fixed order/request terms; validation applies before any funding.
 @param jurors Unique fixed Jury roster; Organizer helper/mode requires an empty list.
 @param requiredVotes Fixed strict-majority threshold over the entire Jury roster.
 @param escrowDeployer_ Reviewed stateless Organizer order helper; generic registry pins exact runtime code.
 @param juryDeployer_ Reviewed stateless Jury order helper; generic registry pins exact runtime code.

### Function: `fund`

```solidity
function fund() external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `submitApplication`

```solidity
function submitApplication(
        bytes32 proposalHash,
        bytes32 agreementHash,
        V4Types.Milestone[] calldata milestones
    ) external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `withdrawApplication`

```solidity
function withdrawApplication(uint256 applicationId) external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `selectApplication`

```solidity
function selectApplication(uint256 applicationId, bytes32 reasonHash) external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `castSelectionVote`

```solidity
function castSelectionVote(uint256 applicationId, bytes32 reasonHash) external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `executeSelection`

```solidity
function executeSelection(uint256 applicationId) external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `expire`

```solidity
function expire() external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `collectDeliveryRefund`

```solidity
function collectDeliveryRefund() external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `withdrawRefund`

```solidity
function withdrawRefund() external nonReentrant;
```

@inheritdoc ISponsoredRequest

### Function: `getTerms`

```solidity
function getTerms() external view returns (V4Types.RequestTerms memory);
```

@inheritdoc ISponsoredRequest

### Function: `getApplication`

```solidity
function getApplication(uint256 applicationId) external view returns (V4Types.Application memory);
```

@inheritdoc ISponsoredRequest

### Function: `getApplicationMilestones`

```solidity
function getApplicationMilestones(uint256 applicationId) external view returns (V4Types.Milestone[] memory);
```

@inheritdoc ISponsoredRequest

### Function: `jurorCount`

```solidity
function jurorCount() external view returns (uint256);
```

@inheritdoc ISponsoredRequest

### Function: `jurorAt`

```solidity
function jurorAt(uint256 index) external view returns (address);
```

@inheritdoc ISponsoredRequest

### Function: `_select`

```solidity
function _select(uint256 applicationId, bytes32 reasonHash) private;
```

@dev Atomically closes reject-all or deploys/funds the winning child, records price savings as refund and clears its exact allowance.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Function: `_close`

```solidity
function _close() private;
```

@dev Moves the remaining pre-award reservation into organizer refund credit without transferring tokens.

### Function: `_checkApplicationWindow`

```solidity
function _checkApplicationWindow() private view;
```

@dev Requires the current wall-clock time to precede the exclusive intake deadline.

### Function: `_checkSelectionWindow`

```solidity
function _checkSelectionWindow() private view;
```

@dev Requires Open state and the half-open interval from intake close to selection close.

### Function: `_checkCandidate`

```solidity
function _checkCandidate(uint256 applicationId) private view;
```

@dev Rejects unknown or withdrawn candidates; zero deliberately represents reject-all.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.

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
- `error AlreadyApplied()`
- `error AlreadyVoted()`
- `error CustodyShortfall()`
- `error DeadlineNotReached()`
- `error DeadlinePassed()`
- `error FailedInnerCall()`
- `error InvalidApplication()`
- `error InvalidEvidence()`
- `error InvalidPolicy()`
- `error InvalidReason()`
- `error InvalidState()`
- `error InvalidTerms()`
- `error NothingToWithdraw()`
- `error QuorumNotReached()`
- `error ReentrancyGuardReentrantCall()`
- `error SafeERC20FailedOperation(address token)`
- `error Unauthorized()`
- `error UnsupportedTransfer()`
- `event ApplicationSubmitted(uint256 indexed applicationId, address indexed executor, bytes32 proposalHash, bytes32 agreementHash, bytes32 scheduleHash, uint256 price)`
- `event ApplicationWithdrawn(uint256 indexed applicationId)`
- `event DeliveryRefundCollected(uint256 amount)`
- `event RefundWithdrawn(address indexed organizer, uint256 amount)`
- `event RequestAwarded(uint256 indexed applicationId, address indexed escrow, address indexed policy, uint256 price)`
- `event RequestClosed(uint256 refund)`
- `event RequestFunded(address indexed organizer, uint256 budget)`
- `event SelectionDecided(uint256 indexed applicationId, bytes32 reasonHash)`
- `event SelectionVoteCast(address indexed juror, uint256 indexed applicationId, bytes32 reasonHash)`
