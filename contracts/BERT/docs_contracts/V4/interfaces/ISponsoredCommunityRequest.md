# ISponsoredCommunityRequest

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredCommunityRequest.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `0d9eebba2123b1a450a5c931711e44eb2ae809bb51349a4bca39909835e16a9a`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V4/utils/EscrowEnums.sol](../utils/EscrowEnums.md)

## ISponsoredCommunityRequest

Kind: **interface**.

@title ISponsoredCommunityRequest
 @notice Full-cohort Community governance around a separately funded delivery request.

### Event: `CommunityRequestCreated`

```solidity
event CommunityRequestCreated(address indexed organizer, address indexed community, address indexed request, address consent, uint256 snapshotBlock, uint256 originalPopulation);
```

@notice Emitted when an authenticated Community policy constructs its child request and exact-request consent.
 @param organizer Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.
 @param community Fixed Community Hub whose current status/roles are consulted; identity needs an authenticated origin.
 @param request Underlying Organizer-mode request whose authority is this ownerless Community policy.
 @param consent New single-use current-Admin approval contract for these exact terms and historical cutoff.
 @param snapshotBlock Strictly past end-of-block electorate cutoff, fixed before intake.
 @param originalPopulation Complete eligible address count at snapshot, before request-specific conflict exclusions.

### Event: `ElectorateProgress`

```solidity
event ElectorateProgress(uint256 processedApplications, uint256 excludedPopulation);
```

@notice Emitted after the next bounded application batch is processed for permanent conflict exclusions.
 @param processedApplications Number of applications processed for exclusions, including withdrawn and losing entries.
 @param excludedPopulation Distinct excluded addresses that actually belonged to the original historical cohort.

### Event: `ElectorateSealed`

```solidity
event ElectorateSealed(uint256 eligiblePopulation, uint256 threshold);
```

@notice Emitted only after every application is processed and the full adjusted population/threshold is frozen.
 @param eligiblePopulation Historical population minus eligible conflicts; finalized only when electorateSealed is true.
 @param threshold Fixed strict-majority count required for one decision, never a fraction of turnout.

### Event: `CommunitySelectionVote`

```solidity
event CommunitySelectionVote(address indexed voter, uint256 indexed applicationId, bytes32 reasonHash);
```

@notice Emitted for one irrevocable historical non-conflicted Member candidate/reject-all ballot.
 @param voter Historically eligible non-conflicted Member address casting this ballot.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Event: `CommunitySelectionExecuted`

```solidity
event CommunitySelectionExecuted(uint256 indexed applicationId, bytes32 decisionHash);
```

@notice Emitted after a reached Member selection threshold is relayed to the underlying request.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param decisionHash Commitment to policy, selected candidate/proof and aggregate recorded ballots used for execution.

### Event: `CommunityMilestoneVote`

```solidity
event CommunityMilestoneVote(address indexed voter, uint256 indexed reviewId, MilestoneDecision decision, bytes32 reasonHash);
```

@notice Emitted for one historical non-conflicted Member ballot on the live proof ID.
 @param voter Historically eligible non-conflicted Member address casting this ballot.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param decision Approve or Reject; silence is not represented as approval.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Event: `CommunityMilestoneExecuted`

```solidity
event CommunityMilestoneExecuted(uint256 indexed reviewId, MilestoneDecision decision, bytes32 decisionHash);
```

@notice Emitted after the reached Member proof decision is relayed to the escrow.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param decision Approve or Reject; silence is not represented as approval.
 @param decisionHash Commitment to policy, selected candidate/proof and aggregate recorded ballots used for execution.

### Event: `OrganizerRefundWithdrawn`

```solidity
event OrganizerRefundWithdrawn(address indexed organizer, uint256 amount);
```

@notice Emitted after the human sponsor receives only its next cumulative unused-budget refund delta.
 @param organizer Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.
 @param amount Settlement-token base units, not an extra payment on top of funded budget.

### Function: `fund`

```solidity
function fund(address[] calldata approvingAdmins) external;
```

@notice Human organizer supplies the full budget before intake closes and atomically consumes current-Admin consent; no Community Treasury spending right is granted.
 @param approvingAdmins Exact threshold-sized, strictly ascending current-Admin approval witness.

### Function: `processApplications`

```solidity
function processApplications(uint256 batchSize) external;
```

@notice Anyone processes the next bounded batch after intake and permanently excludes every applicant; all entries must be processed before voting.
 @param batchSize Positive number of next application slots to inspect, capped at MAX_BATCH.

### Function: `castSelectionVote`

```solidity
function castSelectionVote(uint256 applicationId, bytes32 reasonHash) external;
```

@notice Eligible historical non-conflicted Member casts one irreversible candidate/reject-all ballot after electorate sealing.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Function: `executeSelection`

```solidity
function executeSelection(uint256 applicationId) external;
```

@notice Anyone relays full-cohort majority/minimum-three selection before expiry while the Community is active.
 @param applicationId One-based candidate ID, or zero where the action permits reject-all.

### Function: `castMilestoneVote`

```solidity
function castMilestoneVote(uint256 milestone, uint256 reviewId, MilestoneDecision decision, bytes32 reasonHash) external;
```

@notice Eligible historical non-conflicted Member reviews the live proof once; correction has a fresh review ID.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.
 @param decision Approve or Reject; silence is not represented as approval.
 @param reasonHash Nonzero commitment to readable decision rationale.

### Function: `executeMilestoneDecision`

```solidity
function executeMilestoneDecision(uint256 milestone, uint256 reviewId) external;
```

@notice Anyone relays a reached full-cohort majority/minimum-three proof decision before expiry while the Community is active.
 @param milestone Zero-based milestone index that must match the live delivery stage.
 @param reviewId Monotonic proof-attempt ID, not a milestone number.

### Function: `withdrawOrganizerRefund`

```solidity
function withdrawOrganizerRefund() external;
```

@notice Anyone relays only the human organizer cumulative unused-budget refund; donations and vested executor/fee credits are excluded.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event CommunityMilestoneExecuted(uint256 indexed reviewId, uint8 decision, bytes32 decisionHash)`
- `event CommunityMilestoneVote(address indexed voter, uint256 indexed reviewId, uint8 decision, bytes32 reasonHash)`
- `event CommunityRequestCreated(address indexed organizer, address indexed community, address indexed request, address consent, uint256 snapshotBlock, uint256 originalPopulation)`
- `event CommunitySelectionExecuted(uint256 indexed applicationId, bytes32 decisionHash)`
- `event CommunitySelectionVote(address indexed voter, uint256 indexed applicationId, bytes32 reasonHash)`
- `event ElectorateProgress(uint256 processedApplications, uint256 excludedPopulation)`
- `event ElectorateSealed(uint256 eligiblePopulation, uint256 threshold)`
- `event OrganizerRefundWithdrawn(address indexed organizer, uint256 amount)`
