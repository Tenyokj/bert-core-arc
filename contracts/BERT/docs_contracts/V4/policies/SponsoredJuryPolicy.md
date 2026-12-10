# SponsoredJuryPolicy

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/policies/SponsoredJuryPolicy.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `aa1f9d7284284d2fa090668293a65db70bf41c69bb5304a3b6fedaf812f073f5`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V4/escrow/SponsoredMilestoneEscrow.sol](../escrow/SponsoredMilestoneEscrow.md)
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](../interfaces/ISponsoredMilestoneEscrow.md)
- [V4/interfaces/ISponsoredJuryPolicy.sol](../interfaces/ISponsoredJuryPolicy.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/EscrowEnums.sol](../utils/EscrowEnums.md)
- [V4/utils/V4Errors.sol](../utils/V4Errors.md)

## SponsoredJuryPolicy

Kind: **contract**. Inherits: `ISponsoredJuryPolicy`, `ReentrancyGuard`.

@title SponsoredJuryPolicy
 @notice Immutable jury for milestone reviews of one already-selected order.
 @dev Deploys its own bound escrow. No application selection, Community adapter,
 roster replacement, proxy, arbitration, custody or arbitrary-call relay.
 Thresholds are strict majorities of the entire roster, not votes cast.
 @custom:version 1.0.0

### State: `MIN_JURORS`

```solidity
uint256 public constant MIN_JURORS = 3
```

@notice Minimum immutable Jury roster size: three addresses.

### State: `MAX_JURORS`

```solidity
uint256 public constant MAX_JURORS = 16
```

@notice Maximum immutable Jury roster size: sixteen addresses.

### State: `escrow`

```solidity
ISponsoredMilestoneEscrow public immutable override escrow
```

@inheritdoc ISponsoredJuryPolicy

### State: `threshold`

```solidity
uint256 public immutable override threshold
```

@inheritdoc ISponsoredJuryPolicy

### State: `policyHash`

```solidity
bytes32 public immutable override policyHash
```

@inheritdoc ISponsoredJuryPolicy

### State: `_jurors`

```solidity
address[] private _jurors
```

@dev Ordered, fixed juror roster; address inequality does not establish independent people.

### State: `isJuror`

```solidity
mapping(address => bool) public override isJuror
```

@inheritdoc ISponsoredJuryPolicy

### State: `tallies`

```solidity
mapping(uint256 => V4Types.JuryTally) public override tallies
```

@inheritdoc ISponsoredJuryPolicy

### State: `ballots`

```solidity
mapping(uint256 => mapping(address => uint8)) public override ballots
```

@inheritdoc ISponsoredJuryPolicy

### Function: `constructor`

```solidity
constructor(
        IERC20 token,
        V4Types.EscrowTerms memory terms,
        V4Types.Milestone[] memory milestones,
        address[] memory jurors,
        uint256 requiredVotes
    );
```

@notice Validates a fixed full-roster majority and constructs its own bound escrow; no budget is transferred.
 @param token Exact-transfer settlement token, not a native gas balance.
 @param terms decisionAuthority must be zero: this policy binds it to itself.
 @param milestones Ordered fixed stage requirements, gross amounts and delivery windows; one to eight entries.
 @param jurors Unique fixed Jury roster; Organizer helper/mode requires an empty list.
 @param requiredVotes Fixed strict-majority threshold over the entire Jury roster.

### Function: `castVote`

```solidity
function castVote(
        uint256 milestone,
        uint256 expectedReviewId,
        MilestoneDecision decision,
        bytes32 reasonHash
    ) external nonReentrant;
```

@inheritdoc ISponsoredJuryPolicy

### Function: `executeDecision`

```solidity
function executeDecision(uint256 milestone, uint256 expectedReviewId) external nonReentrant;
```

@inheritdoc ISponsoredJuryPolicy
 @dev No sponsor veto, paid executor approval, automatic timeout approval or
       vote-cast denominator. Votes alone do not release money: execute this call.

### Function: `jurorCount`

```solidity
function jurorCount() external view returns (uint256);
```

@inheritdoc ISponsoredJuryPolicy

### Function: `jurorAt`

```solidity
function jurorAt(uint256 index) external view returns (address);
```

@inheritdoc ISponsoredJuryPolicy

### Function: `_checkReview`

```solidity
function _checkReview(uint256 milestone, uint256 expectedReviewId) private view;
```

@dev Requires the live unexecuted proof/stage and time strictly before escrow review expiry.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param expectedReviewId Monotonic proof ID that must match the current unexecuted review.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AlreadyVoted()`
- `error DeadlinePassed()`
- `error InvalidPolicy()`
- `error InvalidReason()`
- `error InvalidReview()`
- `error QuorumNotReached()`
- `error ReentrancyGuardReentrantCall()`
- `error Unauthorized()`
- `event JudgmentExecuted(uint256 indexed milestone, uint256 indexed reviewId, uint8 decision, bytes32 decisionHash)`
- `event JuryOrderCreated(address indexed escrow, bytes32 indexed policyHash, uint256 threshold, address[] jurors)`
- `event VoteCast(uint256 indexed milestone, uint256 indexed reviewId, address indexed juror, uint8 decision, bytes32 reasonHash)`
