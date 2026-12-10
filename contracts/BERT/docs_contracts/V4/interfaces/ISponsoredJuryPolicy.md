# ISponsoredJuryPolicy

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredJuryPolicy.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `42d41f388d53f7c387c188b60606bb1d5806d05dd86730206846fde8c2bdc7ec`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V4/interfaces/ISponsoredMilestoneEscrow.sol](ISponsoredMilestoneEscrow.md)
- [V4/utils/EscrowEnums.sol](../utils/EscrowEnums.md)

## ISponsoredJuryPolicy

Kind: **interface**.

@title ISponsoredJuryPolicy
 @notice Immutable Jury milestone review surface; not an arbitration interface.

### Event: `JuryOrderCreated`

```solidity
event JuryOrderCreated(address indexed escrow, bytes32 indexed policyHash, uint256 threshold, address[] jurors);
```

@notice Emitted when the immutable Jury policy constructs its bound unfunded escrow.
 @param escrow Bound delivery escrow address; unrelated escrow receipts are not canonical earned revenue.
 @param policyHash Chain/instance-bound commitment to this policy and its fixed dependencies/terms.
 @param threshold Fixed strict-majority count required for one decision, never a fraction of turnout.
 @param jurors Unique fixed Jury roster; Organizer helper/mode requires an empty list.

### Event: `VoteCast`

```solidity
event VoteCast(
        uint256 indexed milestone,
        uint256 indexed reviewId,
        address indexed juror,
        MilestoneDecision decision,
        bytes32 reasonHash
    );
```

@notice Emitted for one irrevocable juror ballot on the current proof attempt.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param juror Fixed juror address that cast this ballot.
 @param decision Approve or Reject; silence is not represented as approval.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Event: `JudgmentExecuted`

```solidity
event JudgmentExecuted(
        uint256 indexed milestone,
        uint256 indexed reviewId,
        MilestoneDecision decision,
        bytes32 decisionHash
    );
```

@notice Emitted after the reached proof majority is relayed to the escrow, not after a token withdrawal.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param decision Approve or Reject; silence is not represented as approval.
 @param decisionHash Commitment to policy, selected candidate/proof and aggregate recorded ballots used for execution.

### Function: `castVote`

```solidity
function castVote(uint256 milestone, uint256 expectedReviewId, MilestoneDecision decision, bytes32 reasonHash) external;
```

@notice Fixed juror casts one irreversible approve/reject ballot for the live proof before review expiry.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param expectedReviewId Monotonic proof ID that must match the current unexecuted review.
 @param decision Approve or Reject; silence is not represented as approval.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Function: `executeDecision`

```solidity
function executeDecision(uint256 milestone, uint256 expectedReviewId) external;
```

@notice Anyone relays a strict full-roster majority before expiry; no sponsor veto, appeal or automatic timeout approval exists.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param expectedReviewId Monotonic proof ID that must match the current unexecuted review.

### Function: `escrow`

```solidity
function escrow() external view returns (ISponsoredMilestoneEscrow);
```

@notice Returns the unique escrow constructed and governed by this fixed Jury policy.
 @return Returns the unique escrow constructed and governed by this fixed Jury policy.

### Function: `threshold`

```solidity
function threshold() external view returns (uint256);
```

@notice Fixed strict-majority count required for one decision, never a fraction of turnout.
 @return Fixed strict-majority count required for one decision, never a fraction of turnout.

### Function: `policyHash`

```solidity
function policyHash() external view returns (bytes32);
```

@notice Chain/instance-bound commitment to this policy and its fixed dependencies/terms.
 @return Chain/instance-bound commitment to this policy and its fixed dependencies/terms.

### Function: `isJuror`

```solidity
function isJuror(address account) external view returns (bool);
```

@notice Whether an address belongs to the immutable roster; not a unique-person proof.
 @param account Address whose membership/role/roster status is queried.
 @return Whether an address belongs to the immutable roster; not a unique-person proof.

### Function: `jurorCount`

```solidity
function jurorCount() external view returns (uint256);
```

@notice Returns the immutable delivery Jury roster length.
 @return Returns the immutable delivery Jury roster length.

### Function: `jurorAt`

```solidity
function jurorAt(uint256 index) external view returns (address);
```

@notice Returns a fixed juror by zero-based index; out-of-range access reverts.
 @param index Zero-based array index; out-of-range access reverts.
 @return Returns a fixed juror by zero-based index; out-of-range access reverts.

### Function: `ballots`

```solidity
function ballots(uint256 reviewId, address juror) external view returns (uint8);
```

@notice Review ID and juror address to ballot encoding: zero unvoted, one approve, two reject.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param juror Fixed juror address whose ballot is queried.
 @return Review ID and juror address to ballot encoding: zero unvoted, one approve, two reject.

### Function: `tallies`

```solidity
function tallies(uint256 reviewId) external view returns (
        uint256 approvals,
        uint256 rejections,
        bytes32 ballotDigest,
        bool executed
    );
```

@notice Monotonic review ID to approval/rejection counts, ballot digest and execution flag.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @return approvals Distinct approval count.
 @return rejections Distinct rejection count.
 @return ballotDigest Commitment to ordered ballots/rationales.
 @return executed Whether the decision has been executed.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event JudgmentExecuted(uint256 indexed milestone, uint256 indexed reviewId, uint8 decision, bytes32 decisionHash)`
- `event JuryOrderCreated(address indexed escrow, bytes32 indexed policyHash, uint256 threshold, address[] jurors)`
- `event VoteCast(uint256 indexed milestone, uint256 indexed reviewId, address indexed juror, uint8 decision, bytes32 reasonHash)`
