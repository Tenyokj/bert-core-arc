# ISponsoredRequest

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredRequest.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `ddbca3f49bfe41203158979a8f4bf346ff4613671cee81e049ae9b38972eba09`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V4/interfaces/ISponsoredMilestoneEscrow.sol](ISponsoredMilestoneEscrow.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/RequestEnums.sol](../utils/RequestEnums.md)

## ISponsoredRequest

Kind: **interface**.

@title ISponsoredRequest
 @notice One prefunded brief and its immutable application/selection records.

### Event: `RequestFunded`

```solidity
event RequestFunded(address indexed organizer, uint256 budget);
```

@notice Emitted after complete gross prefunding opens application intake.
 @param organizer Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.
 @param budget Immutable gross budget ceiling, in settlement-token base units.

### Event: `ApplicationSubmitted`

```solidity
event ApplicationSubmitted(uint256 indexed applicationId, address indexed executor, bytes32 proposalHash, bytes32 agreementHash, bytes32 scheduleHash, uint256 price);
```

@notice Emitted with the new immutable application commitments and total gross price.
 @param applicationId New nonzero one-based application ID.
 @param executor Applicant address; this event does not appoint a contractor.
 @param proposalHash Nonzero commitment to the applicant approach, not a requirement to deliver the entire brief for free.
 @param agreementHash Nonzero commitment to readable offchain agreement material, not proof of its availability.
 @param scheduleHash Commitment to the complete fixed ordered milestone array.
 @param price Sum of proposed gross milestone amounts, no greater than the funded request budget.

### Event: `ApplicationWithdrawn`

```solidity
event ApplicationWithdrawn(uint256 indexed applicationId);
```

@notice Emitted when an applicant withdraws without reclaiming its permanent submission slot.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.

### Event: `SelectionVoteCast`

```solidity
event SelectionVoteCast(address indexed juror, uint256 indexed applicationId, bytes32 reasonHash);
```

@notice Emitted for one irrevocable fixed-juror candidate/reject-all ballot.
 @param juror Fixed juror address that cast this ballot.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Event: `SelectionDecided`

```solidity
event SelectionDecided(uint256 indexed applicationId, bytes32 reasonHash);
```

@notice Emitted for the selected candidate or reject-all option before its atomic award/closure.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Event: `RequestAwarded`

```solidity
event RequestAwarded(uint256 indexed applicationId, address indexed escrow, address indexed policy, uint256 price);
```

@notice Emitted after the selected child is constructed and exactly funded; price savings are separate organizer credit.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param escrow Bound delivery escrow address; unrelated escrow receipts are not canonical earned revenue.
 @param policy Constructed Jury/Community authority, or zero for a direct Organizer order where documented.
 @param price Sum of proposed gross milestone amounts, no greater than the funded request budget.

### Event: `RequestClosed`

```solidity
event RequestClosed(uint256 refund);
```

@notice Emitted when unused pre-award prefunding becomes organizer refund credit.
 @param refund Pre-award reserved gross converted into organizer refund credit.

### Event: `DeliveryRefundCollected`

```solidity
event DeliveryRefundCollected(uint256 amount);
```

@notice Emitted for the newly recognized terminal child refund delta, never for donated surplus.
 @param amount Settlement-token base units, not an extra payment on top of funded budget.

### Event: `RefundWithdrawn`

```solidity
event RefundWithdrawn(address indexed organizer, uint256 amount);
```

@notice Emitted after exact payment to the fixed original organizer.
 @param organizer Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.
 @param amount Settlement-token base units, not an extra payment on top of funded budget.

### Function: `fund`

```solidity
function fund() external;
```

@notice Original organizer prefunds the complete budget before intake closes; exact token custody opens applications.

### Function: `submitApplication`

```solidity
function submitApplication(bytes32 proposalHash, bytes32 agreementHash, V4Types.Milestone[] calldata milestones) external;
```

@notice Submits a free approach/agreement and 1-8 fixed stages with total gross at most budget; one permanent slot per eligible address.
 @param proposalHash Nonzero commitment to the applicant approach, not a requirement to deliver the entire brief for free.
 @param agreementHash Nonzero commitment to readable offchain agreement material, not proof of its availability.
 @param milestones Ordered fixed stage requirements, gross amounts and delivery windows; one to eight entries.

### Function: `withdrawApplication`

```solidity
function withdrawApplication(uint256 applicationId) external;
```

@notice Applicant withdraws its own live application before intake ends; no new slot or electorate restoration is created.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.

### Function: `selectApplication`

```solidity
function selectApplication(uint256 applicationId, bytes32 reasonHash) external;
```

@notice Organizer authority selects a live candidate or rejects all during the fixed selection window; Jury mode cannot call this.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Function: `castSelectionVote`

```solidity
function castSelectionVote(uint256 applicationId, bytes32 reasonHash) external;
```

@notice Fixed juror casts one irreversible candidate/reject-all ballot with a nonzero rationale during selection.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Function: `executeSelection`

```solidity
function executeSelection(uint256 applicationId) external;
```

@notice Anyone relays a reached Jury candidate/reject-all threshold before selection closes; votes alone do not appoint a winner.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.

### Function: `expire`

```solidity
function expire() external;
```

@notice Closes an unfunded draft at intake expiry or an open request at selection expiry; funded unused budget becomes organizer credit.

### Function: `collectDeliveryRefund`

```solidity
function collectDeliveryRefund() external;
```

@notice Recognizes the terminated child unapproved gross once, including a prior fixed-payee relay; does not collect child donations.

### Function: `withdrawRefund`

```solidity
function withdrawRefund() external;
```

@notice Anyone pays the original organizer its full backed refund credit; the recipient cannot be overridden.

### Function: `registry`

```solidity
function registry() external view returns (address);
```

@notice Fixed directory that created this instance; not an arbitrary caller-selected trust root.
 @return Fixed directory that created this instance; not an arbitrary caller-selected trust root.

### Function: `organizer`

```solidity
function organizer() external view returns (address);
```

@notice Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.
 @return Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.

### Function: `requestHash`

```solidity
function requestHash() external view returns (bytes32);
```

@notice Chain/instance-bound commitment to organizer, terms, roster and construction helpers.
 @return Chain/instance-bound commitment to organizer, terms, roster and construction helpers.

### Function: `status`

```solidity
function status() external view returns (RequestStatus);
```

@notice Current lifecycle state; time-dependent availability must also check the relevant deadline.
 @return Current lifecycle state; time-dependent availability must also check the relevant deadline.

### Function: `applicationCount`

```solidity
function applicationCount() external view returns (uint256);
```

@notice Total submitted applications, including withdrawn entries; IDs start at one.
 @return Total submitted applications, including withdrawn entries; IDs start at one.

### Function: `selectedApplication`

```solidity
function selectedApplication() external view returns (uint256);
```

@notice Winning nonzero application ID, or zero when no contractor was selected.
 @return Winning nonzero application ID, or zero when no contractor was selected.

### Function: `deliveryEscrow`

```solidity
function deliveryEscrow() external view returns (ISponsoredMilestoneEscrow);
```

@notice Bound delivery escrow after award; zero before a winner is appointed.
 @return Bound delivery escrow after award; zero before a winner is appointed.

### Function: `deliveryPolicy`

```solidity
function deliveryPolicy() external view returns (address);
```

@notice Bound Jury policy after award, or zero for direct Organizer authority.
 @return Bound Jury policy after award, or zero for direct Organizer authority.

### Function: `refundCredit`

```solidity
function refundCredit() external view returns (uint256);
```

@notice Unwithdrawn entitlement of the fixed organizer, excluding unsolicited donations.
 @return Unwithdrawn entitlement of the fixed organizer, excluding unsolicited donations.

### Function: `reservedBudget`

```solidity
function reservedBudget() external view returns (uint256);
```

@notice Funded gross amount still reserved before award or closure, excluding pull refunds.
 @return Funded gross amount still reserved before award or closure, excluding pull refunds.

### Function: `deliveryRefundRecorded`

```solidity
function deliveryRefundRecorded() external view returns (uint256);
```

@notice Cumulative terminal child refund already recognized, including pre-relayed withdrawals.
 @return Cumulative terminal child refund already recognized, including pre-relayed withdrawals.

### Function: `threshold`

```solidity
function threshold() external view returns (uint256);
```

@notice Fixed strict-majority count required for one decision, never a fraction of turnout.
 @return Fixed strict-majority count required for one decision, never a fraction of turnout.

### Function: `isJuror`

```solidity
function isJuror(address account) external view returns (bool);
```

@notice Whether an address belongs to the immutable roster; not a unique-person proof.
 @param account Address whose membership/role/roster status is queried.
 @return Whether an address belongs to the immutable roster; not a unique-person proof.

### Function: `applicationOf`

```solidity
function applicationOf(address executor) external view returns (uint256);
```

@notice Executor-address to its nonzero application ID; withdrawal never resets the slot.
 @param executor Selected delivery address entitled only to approved net milestone credits.
 @return Executor-address to its nonzero application ID; withdrawal never resets the slot.

### Function: `selectionBallots`

```solidity
function selectionBallots(address juror) external view returns (uint256);
```

@notice Voter-address to candidate ID plus one; zero is unvoted, one means reject all.
 @param juror Fixed juror address whose ballot is queried.
 @return Voter-address to candidate ID plus one; zero is unvoted, one means reject all.

### Function: `selectionVotes`

```solidity
function selectionVotes(uint256 applicationId) external view returns (uint256);
```

@notice Candidate ID to distinct ballots; candidate zero is the reject-all option.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @return Candidate ID to distinct ballots; candidate zero is the reject-all option.

### Function: `getTerms`

```solidity
function getTerms() external view returns (V4Types.RequestTerms memory);
```

@notice Returns the constructor-fixed brief, budget, token, fees, mode and deadlines.
 @return Returns the constructor-fixed brief, budget, token, fees, mode and deadlines.

### Function: `getApplication`

```solidity
function getApplication(uint256 applicationId) external view returns (V4Types.Application memory);
```

@notice Returns the application record, including withdrawn entries; zero/unknown IDs revert.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @return Returns the application record, including withdrawn entries; zero/unknown IDs revert.

### Function: `getApplicationMilestones`

```solidity
function getApplicationMilestones(uint256 applicationId) external view returns (V4Types.Milestone[] memory);
```

@notice Returns the immutable ordered application schedule; zero/unknown IDs revert.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @return Returns the immutable ordered application schedule; zero/unknown IDs revert.

### Function: `jurorCount`

```solidity
function jurorCount() external view returns (uint256);
```

@notice Returns fixed Jury roster length; Organizer mode returns zero.
 @return Returns fixed Jury roster length; Organizer mode returns zero.

### Function: `jurorAt`

```solidity
function jurorAt(uint256 index) external view returns (address);
```

@notice Returns a juror by zero-based roster index; out-of-range access reverts.
 @param index Zero-based array index; out-of-range access reverts.
 @return Returns a juror by zero-based roster index; out-of-range access reverts.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event ApplicationSubmitted(uint256 indexed applicationId, address indexed executor, bytes32 proposalHash, bytes32 agreementHash, bytes32 scheduleHash, uint256 price)`
- `event ApplicationWithdrawn(uint256 indexed applicationId)`
- `event DeliveryRefundCollected(uint256 amount)`
- `event RefundWithdrawn(address indexed organizer, uint256 amount)`
- `event RequestAwarded(uint256 indexed applicationId, address indexed escrow, address indexed policy, uint256 price)`
- `event RequestClosed(uint256 refund)`
- `event RequestFunded(address indexed organizer, uint256 budget)`
- `event SelectionDecided(uint256 indexed applicationId, bytes32 reasonHash)`
- `event SelectionVoteCast(address indexed juror, uint256 indexed applicationId, bytes32 reasonHash)`
