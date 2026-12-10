# ISponsoredMilestoneEscrow

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredMilestoneEscrow.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `096a5c3327b903d0e5719f9529bc17dd657df0e6b3105b4d68615345affa6e7c`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/EscrowEnums.sol](../utils/EscrowEnums.md)

## ISponsoredMilestoneEscrow

Kind: **interface**.

@title ISponsoredMilestoneEscrow
 @notice Public delivery actions, accounting reads and indexer events.

### Event: `Funded`

```solidity
event Funded(address indexed sponsor, uint256 grossBudget);
```

@notice Emitted after exact full-budget custody opens the executor acceptance phase.
 @param sponsor Fixed escrow funder and unapproved-budget refund beneficiary; may be a request contract.
 @param grossBudget Full funded gross amount before executor/commission splitting.

### Event: `OrderAccepted`

```solidity
event OrderAccepted(address indexed executor, bytes32 agreementHash);
```

@notice Emitted when the selected executor accepts the exact fixed configuration; no payment is implied.
 @param executor Selected delivery address entitled only to approved net milestone credits.
 @param agreementHash Nonzero commitment to readable offchain agreement material, not proof of its availability.

### Event: `MilestoneStarted`

```solidity
event MilestoneStarted(uint256 indexed milestone, uint256 deliveryDeadline);
```

@notice Emitted when an explicit stage start fixes its wall-clock delivery deadline.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param deliveryDeadline Exclusive wall-clock proof deadline for the active stage or correction.

### Event: `ProofSubmitted`

```solidity
event ProofSubmitted(
        uint256 indexed milestone,
        uint256 indexed reviewId,
        bytes32 proofHash,
        uint256 reviewDueAt,
        uint256 reviewDeadline
    );
```

@notice Emitted for each new monotonic proof ID with its fixed primary and final review deadlines.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param proofHash Latest submitted proof commitment; readable evidence remains an offchain responsibility.
 @param reviewDueAt End of primary review; decisions remain possible until the fixed reviewDeadline.
 @param reviewDeadline Exclusive wall-clock end of primary review plus grace for this proof.

### Event: `ReviewDecided`

```solidity
event ReviewDecided(
        uint256 indexed milestone,
        uint256 indexed reviewId,
        address indexed authority,
        MilestoneDecision decision,
        bytes32 reasonHash
    );
```

@notice Emitted when the fixed authority records an irreversible decision on the live proof.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param authority Fixed decision-authority address that accepted or rejected the proof.
 @param decision Approve or Reject; silence is not represented as approval.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Event: `ProofRejected`

```solidity
event ProofRejected(uint256 indexed milestone, uint256 indexed reviewId, bytes32 reasonHash, bool terminal);
```

@notice Emitted when a proof is rejected; terminal distinguishes final failure from one permitted correction.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param reasonHash Nonzero commitment to readable decision rationale.
 @param terminal True for a second rejection that terminates the order, false when opening one correction.

### Event: `CorrectionOpened`

```solidity
event CorrectionOpened(uint256 indexed milestone, uint256 deliveryDeadline);
```

@notice Emitted when the first rejection opens a fresh correction delivery window.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param deliveryDeadline Exclusive wall-clock proof deadline for the active stage or correction.

### Event: `MilestoneApproved`

```solidity
event MilestoneApproved(
        uint256 indexed milestone,
        uint256 indexed reviewId,
        uint256 gross,
        uint256 executorCredit,
        uint256 feeCredit
    );
```

@notice Emitted when accepted gross becomes executor and fee credits; credits are not token transfers.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param gross Irrevocably approved gross stage amount in token base units.
 @param executorCredit New net executor credit for this stage; may be zero for tiny rounding increments.
 @param feeCredit New cumulative-rounding fee increment vested by this stage.

### Event: `OrderCompleted`

```solidity
event OrderCompleted();
```

@notice Emitted after every stage is accepted; unpaid earned credits can still be claimed.

### Event: `OrderTerminated`

```solidity
event OrderTerminated(TerminationReason reason, uint256 sponsorRefund);
```

@notice Emitted after unapproved budget becomes sponsor credit; earlier earned credits remain vested.
 @param reason Terminal cause for refunding only the unapproved remainder.
 @param sponsorRefund Unapproved remaining gross converted into sponsor credit, excluding earned credits and donations.

### Event: `CreditWithdrawn`

```solidity
event CreditWithdrawn(address indexed payee, uint256 amount);
```

@notice Emitted after exact payment of a fixed beneficiary outstanding credit.
 @param payee Existing fixed credit beneficiary; tokens always go to this same address.
 @param amount Settlement-token base units, not an extra payment on top of funded budget.

### Function: `fund`

```solidity
function fund() external;
```

@notice Deposits the entire fixed gross budget from the sponsor before acceptBy; partial funding is rejected.

### Function: `accept`

```solidity
function accept(bytes32 expectedConfigurationHash) external;
```

@notice Executor accepts the exact configuration before acceptBy and starts stage zero; no advance is paid.
 @param expectedConfigurationHash Exact configurationHash read and accepted by the executor; a mismatch reverts.

### Function: `decline`

```solidity
function decline() external;
```

@notice Selected executor declines before acceptance; any funded unapproved gross becomes sponsor credit.

### Function: `startNextMilestone`

```solidity
function startNextMilestone() external;
```

@notice Executor starts the next stage before its start deadline, only after prior net credit is claimed.

### Function: `submitProof`

```solidity
function submitProof(bytes32 evidenceHash) external;
```

@notice Executor submits a nonzero proof before the delivery deadline; creates a new review ID and fixed review/grace clock.
 @param evidenceHash Nonzero commitment to readable proof material; no onchain quality oracle is implied.

### Function: `decide`

```solidity
function decide(uint256 milestone, uint256 expectedReviewId, MilestoneDecision decision, bytes32 reasonHash) external;
```

@notice Fixed authority decides the live proof before reviewDeadline; approval vests credits, first rejection opens one correction, second terminates.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param expectedReviewId Monotonic proof ID that must match the current unexecuted review.
 @param decision Approve or Reject; silence is not represented as approval.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Function: `expire`

```solidity
function expire() external;
```

@notice Anyone closes an expired outstanding duty; only unapproved gross becomes sponsor credit, never automatic approval.

### Function: `withdraw`

```solidity
function withdraw(address payee) external;
```

@notice Anyone relays a beneficiary entire backed credit to that same beneficiary; failure preserves entitlement.
 @param payee Existing fixed credit beneficiary; tokens always go to this same address.

### Function: `usdc`

```solidity
function usdc() external view returns (IERC20);
```

@notice Exact-transfer, non-rebasing settlement token; amounts use its base units.
 @return Exact-transfer, non-rebasing settlement token; amounts use its base units.

### Function: `sponsor`

```solidity
function sponsor() external view returns (address);
```

@notice Fixed escrow funder and unapproved-budget refund beneficiary; may be a request contract.
 @return Fixed escrow funder and unapproved-budget refund beneficiary; may be a request contract.

### Function: `executor`

```solidity
function executor() external view returns (address);
```

@notice Selected delivery address entitled only to approved net milestone credits.
 @return Selected delivery address entitled only to approved net milestone credits.

### Function: `decisionAuthority`

```solidity
function decisionAuthority() external view returns (address);
```

@notice Only address allowed to decide proofs; a contract address alone does not certify its policy.
 @return Only address allowed to decide proofs; a contract address alone does not certify its policy.

### Function: `feeReceiver`

```solidity
function feeReceiver() external view returns (address);
```

@notice Immediate beneficiary of accepted fee credits, not necessarily its ultimate payee.
 @return Immediate beneficiary of accepted fee credits, not necessarily its ultimate payee.

### Function: `feeBps`

```solidity
function feeBps() external view returns (uint256);
```

@notice Commission in basis points of cumulative approved gross; 10000 equals 100 percent.
 @return Commission in basis points of cumulative approved gross; 10000 equals 100 percent.

### Function: `agreementHash`

```solidity
function agreementHash() external view returns (bytes32);
```

@notice Nonzero commitment to readable offchain agreement material, not proof of its availability.
 @return Nonzero commitment to readable offchain agreement material, not proof of its availability.

### Function: `configurationHash`

```solidity
function configurationHash() external view returns (bytes32);
```

@notice Chain/instance-bound hash of token, fixed terms and every milestone.
 @return Chain/instance-bound hash of token, fixed terms and every milestone.

### Function: `acceptBy`

```solidity
function acceptBy() external view returns (uint256);
```

@notice Exclusive wall-clock acceptance deadline in seconds since Unix epoch.
 @return Exclusive wall-clock acceptance deadline in seconds since Unix epoch.

### Function: `reviewWindow`

```solidity
function reviewWindow() external view returns (uint256);
```

@notice Primary review duration in seconds from each proof submission.
 @return Primary review duration in seconds from each proof submission.

### Function: `reviewGraceWindow`

```solidity
function reviewGraceWindow() external view returns (uint256);
```

@notice Additional fixed seconds after primary review; never restarted by late execution.
 @return Additional fixed seconds after primary review; never restarted by late execution.

### Function: `correctionWindow`

```solidity
function correctionWindow() external view returns (uint256);
```

@notice Fresh delivery seconds after the first rejection; only one correction per stage.
 @return Fresh delivery seconds after the first rejection; only one correction per stage.

### Function: `nextMilestoneStartWindow`

```solidity
function nextMilestoneStartWindow() external view returns (uint256);
```

@notice Seconds allowed after approval to claim prior net pay and start the next stage.
 @return Seconds allowed after approval to claim prior net pay and start the next stage.

### Function: `budget`

```solidity
function budget() external view returns (uint256);
```

@notice Immutable gross budget ceiling, in settlement-token base units.
 @return Immutable gross budget ceiling, in settlement-token base units.

### Function: `status`

```solidity
function status() external view returns (EscrowStatus);
```

@notice Current lifecycle state; time-dependent availability must also check the relevant deadline.
 @return Current lifecycle state; time-dependent availability must also check the relevant deadline.

### Function: `currentMilestone`

```solidity
function currentMilestone() external view returns (uint256);
```

@notice Zero-based current delivery index; after non-final approval it points to the next stage.
 @return Zero-based current delivery index; after non-final approval it points to the next stage.

### Function: `deliveryDeadline`

```solidity
function deliveryDeadline() external view returns (uint256);
```

@notice Exclusive wall-clock proof deadline for the active stage or correction.
 @return Exclusive wall-clock proof deadline for the active stage or correction.

### Function: `reviewDueAt`

```solidity
function reviewDueAt() external view returns (uint256);
```

@notice End of primary review; decisions remain possible until the fixed reviewDeadline.
 @return End of primary review; decisions remain possible until the fixed reviewDeadline.

### Function: `reviewDeadline`

```solidity
function reviewDeadline() external view returns (uint256);
```

@notice Exclusive wall-clock end of primary review plus grace for this proof.
 @return Exclusive wall-clock end of primary review plus grace for this proof.

### Function: `nextMilestoneStartDeadline`

```solidity
function nextMilestoneStartDeadline() external view returns (uint256);
```

@notice Exclusive wall-clock start deadline while awaiting the next stage; otherwise may be stale.
 @return Exclusive wall-clock start deadline while awaiting the next stage; otherwise may be stale.

### Function: `reviewId`

```solidity
function reviewId() external view returns (uint256);
```

@notice Monotonic proof-attempt identifier; never reused after correction or stage advancement.
 @return Monotonic proof-attempt identifier; never reused after correction or stage advancement.

### Function: `proofHash`

```solidity
function proofHash() external view returns (bytes32);
```

@notice Latest submitted proof commitment; readable evidence remains an offchain responsibility.
 @return Latest submitted proof commitment; readable evidence remains an offchain responsibility.

### Function: `correctionUsed`

```solidity
function correctionUsed() external view returns (bool);
```

@notice Whether the active stage has consumed its single correction opportunity.
 @return Whether the active stage has consumed its single correction opportunity.

### Function: `remainingBudget`

```solidity
function remainingBudget() external view returns (uint256);
```

@notice Unapproved reserved gross; terminal closure converts only this amount into sponsor credit.
 @return Unapproved reserved gross; terminal closure converts only this amount into sponsor credit.

### Function: `approvedGross`

```solidity
function approvedGross() external view returns (uint256);
```

@notice Cumulative accepted gross, including executor and earned commission portions.
 @return Cumulative accepted gross, including executor and earned commission portions.

### Function: `earnedFee`

```solidity
function earnedFee() external view returns (uint256);
```

@notice Cumulative floor-rounded commission vested by accepted stages, never by deposits or refunds.
 @return Cumulative floor-rounded commission vested by accepted stages, never by deposits or refunds.

### Function: `totalCredits`

```solidity
function totalCredits() external view returns (uint256);
```

@notice Sum of all outstanding beneficiary credits, including terminal sponsor refunds.
 @return Sum of all outstanding beneficiary credits, including terminal sponsor refunds.

### Function: `credits`

```solidity
function credits(address payee) external view returns (uint256);
```

@notice Fixed beneficiary to outstanding pull-credit; relayers cannot redirect it.
 @param payee Existing fixed credit beneficiary; tokens always go to this same address.
 @return Fixed beneficiary to outstanding pull-credit; relayers cannot redirect it.

### Function: `milestoneCount`

```solidity
function milestoneCount() external view returns (uint256);
```

@notice Returns the fixed number of ordered delivery stages.
 @return Returns the fixed number of ordered delivery stages.

### Function: `getMilestone`

```solidity
function getMilestone(uint256 index) external view returns (V4Types.Milestone memory);
```

@notice Returns one fixed zero-based stage; out-of-range access reverts.
 @param index Zero-based array index; out-of-range access reverts.
 @return Returns one fixed zero-based stage; out-of-range access reverts.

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

@notice Reports actual custody against unapproved reservations and all pull credits; donations never create entitlement.
 @return actual Actual token balance held by the escrow.
 @return reserved Unapproved gross reserved for future stages.
 @return claimable All outstanding executor, fee and sponsor-refund credits.
 @return surplus Balance above total liabilities, with no withdrawal entitlement.
 @return shortfall Liabilities above actual token custody.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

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
