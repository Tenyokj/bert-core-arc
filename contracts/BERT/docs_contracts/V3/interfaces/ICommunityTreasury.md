# ICommunityTreasury

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityTreasury.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `09134527768c0838135c833226ef0378ae38350f1794ff12ee66ed0d64ac4437`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## ICommunityTreasury

Kind: **interface**.

@title ICommunityTreasury
 @notice Fund-flow surface used by CommunityHub for one BERT V3 community.
 @dev Amounts are denominated in the configured USDC-compatible asset's native units.

### Function: `factory`

```solidity
function factory() external view returns (address);
```

@notice Factory that deployed and may configure this Treasury exactly once.

### Event: `CommunityHubConfigured`

```solidity
event CommunityHubConfigured(address indexed communityHub);
```

@notice Emitted when the factory permanently links the paired CommunityHub.

### Event: `MembershipStakeDeposited`

```solidity
event MembershipStakeDeposited(address indexed member, uint256 amount);
```

@notice Emitted when member USDC becomes membership-locked.

### Event: `MembershipStakeReleased`

```solidity
event MembershipStakeReleased(address indexed member, uint256 amount);
```

@notice Emitted when a member's locked stake is returned.

### Event: `ProposalBondDeposited`

```solidity
event ProposalBondDeposited(uint256 indexed proposalId, address indexed author, uint256 amount);
```

@notice Emitted when a member proposal bond is recorded.

### Event: `ProposalBondSlashed`

```solidity
event ProposalBondSlashed(uint256 indexed proposalId, uint256 amount);
```

@notice Emitted when a rejected proposal bond routes to the global reserve.

### Event: `ProposalBondReturned`

```solidity
event ProposalBondReturned(uint256 indexed proposalId, address indexed author, uint256 amount);
```

@notice Emitted when a proposal bond returns to its author.

### Event: `VoteStakeDeposited`

```solidity
event VoteStakeDeposited(uint256 indexed proposalId, address indexed voter, uint256 amount);
```

@notice Emitted when a member's USDC is escrowed for a binary vote.

### Event: `RoundVoteStakeDeposited`

```solidity
event RoundVoteStakeDeposited(uint256 indexed roundId, address indexed voter, uint256 amount);
```

@notice Emitted when a member's USDC is escrowed for a slate round choice.

### Event: `SlateRoundSettled`

```solidity
event SlateRoundSettled(uint256 indexed roundId, uint256 executionAmount, uint256 validatorReward);
```

@notice Emitted after all escrowed slate-round stake is allocated locally.

### Event: `BinaryYesWinSettled`

```solidity
event BinaryYesWinSettled(uint256 indexed proposalId, uint256 executionAmount, uint256 validatorReward, uint256 globalReserveAmount);
```

@notice Emitted after a YES settlement allocates local and global flows.

### Event: `BinaryNoWinSettled`

```solidity
event BinaryNoWinSettled(uint256 indexed proposalId, uint256 refundLiability, uint256 globalReserveAmount);
```

@notice Emitted after a NO settlement records refunds and global reserve flow.

### Event: `RefundClaimed`

```solidity
event RefundClaimed(uint256 indexed proposalId, address indexed voter, uint256 amount);
```

@notice Emitted when a voter claims a NO-side refund.

### Event: `ValidatorRewardEpochFinalized`

```solidity
event ValidatorRewardEpochFinalized(uint256 indexed epochId, uint256 rewardPerValidator, uint256 activeValidatorCount);
```

@notice Emitted when equal rewards become claimable for an epoch.

### Event: `ValidatorRewardClaimed`

```solidity
event ValidatorRewardClaimed(uint256 indexed epochId, address indexed validator, uint256 amount);
```

@notice Emitted when an active validator claims their epoch share.

### Event: `WithdrawalRequestCreated`

```solidity
event WithdrawalRequestCreated(uint256 indexed requestId, address indexed creator, address indexed to, uint256 amount, string reason, string metadataURI);
```

@notice Emitted when an admin creates a reserved execution withdrawal request.

### Event: `WithdrawalApproved`

```solidity
event WithdrawalApproved(uint256 indexed requestId, address indexed admin);
```

@notice Emitted when an admin approves a withdrawal request.

### Event: `WithdrawalCancelled`

```solidity
event WithdrawalCancelled(uint256 indexed requestId, address indexed admin);
```

@notice Emitted when an admin cancels a pending withdrawal request.

### Event: `WithdrawalExecuted`

```solidity
event WithdrawalExecuted(uint256 indexed requestId, address indexed to, uint256 amount);
```

@notice Emitted when a quorum-approved withdrawal transfers USDC.

### Function: `depositMembershipStake`

```solidity
function depositMembershipStake(
        address member,
        uint256 amount
    ) external;
```

@notice Pulls and locks membership stake for a Hub-approved join.
 @param member Joining member whose USDC allowance is consumed.
 @param amount USDC membership stake in token-native units.

### Function: `finalizeValidatorRewardEpoch`

```solidity
function finalizeValidatorRewardEpoch(
        uint256 epochId,
        uint256 activeValidatorCount
    ) external;
```

@notice Finalizes equal validator rewards for an epoch.
 @param epochId Ended validator reward epoch.
 @param activeValidatorCount Number of validators eligible for equal reward shares.

### Function: `claimValidatorReward`

```solidity
function claimValidatorReward(uint256 epochId) external;
```

@notice Claims the caller's finalized validator reward.
 @param epochId Finalized epoch from which the caller claims.

### Function: `setCommunityHub`

```solidity
function setCommunityHub(address communityHub_) external;
```

@notice Links the factory-deployed CommunityHub exactly once.
 @param communityHub_ Validated Hub address authorized to initiate Treasury flows.

### Function: `setV31Modules`

```solidity
function setV31Modules(address membershipModule_, address proposalModule_, address votingModule_) external;
```

@notice Binds the immutable V3.1 module authorities after Hub activation.

### Function: `setMilestoneManager`

```solidity
function setMilestoneManager(address milestoneManager_) external;
```

@notice Binds the immutable V3.1 milestone custody authority after Hub activation.

### Function: `releaseMembershipStake`

```solidity
function releaseMembershipStake(
        address member,
        uint256 amount
    ) external;
```

@notice Returns a Hub-approved member exit stake.
 @param member Exiting member receiving the returned stake.
 @param amount USDC membership stake in token-native units.

### Function: `depositProposalBond`

```solidity
function depositProposalBond(
        uint256 proposalId,
        address author,
        uint256 amount
    ) external;
```

@notice Pulls and records the bond for a member proposal.
 @param proposalId Member proposal that owns the bond.
 @param author Member author whose allowance is consumed.
 @param amount USDC anti-spam bond amount.

### Function: `slashProposalBond`

```solidity
function slashProposalBond(
        uint256 proposalId
    ) external;
```

@notice Routes a validator-rejected proposal bond to the global reserve.
 @param proposalId Rejected member proposal whose bond is slashed.

### Function: `returnProposalBond`

```solidity
function returnProposalBond(
        uint256 proposalId,
        address author
    ) external;
```

@notice Returns a proposal bond after an eligible voting outcome.
 @param proposalId Member proposal whose bond is returned.
 @param author Original proposal author receiving the bond.

### Function: `depositVoteStake`

```solidity
function depositVoteStake(
        uint256 proposalId,
        address voter,
        uint256 amount
    ) external;
```

@notice Pulls USDC committed to a binary vote.
 @param proposalId Open binary proposal receiving the stake.
 @param voter Member whose USDC allowance is consumed.
 @param amount USDC vote stake in token-native units.

### Function: `depositRoundVoteStake`

```solidity
function depositRoundVoteStake(
        uint256 roundId,
        address voter,
        uint256 amount
    ) external;
```

@notice Pulls USDC committed to one proposal choice in a slate round.
 @param roundId Open slate round receiving the stake.
 @param voter Member whose USDC allowance is consumed.
 @param amount USDC vote stake in token-native units.

### Function: `settleSlateRound`

```solidity
function settleSlateRound(
        uint256 roundId,
        uint256 totalStake,
        uint256 epochId
    ) external;
```

@notice Allocates complete slate-round escrow between execution and validator rewards.
 @param roundId Settled slate round identifier.
 @param totalStake Complete escrowed USDC amount for the round.
 @param epochId Validator epoch receiving the reward allocation; zero disables validator rewards.

### Function: `settleBinaryYesWin`

```solidity
function settleBinaryYesWin(
        uint256 proposalId,
        uint256 yesStake,
        uint256 noStake,
        uint256 epochId
    ) external;
```

@notice Settles a YES-winning binary proposal.
 @param proposalId Settled binary proposal.
 @param yesStake Aggregate YES USDC stake.
 @param noStake Aggregate NO USDC stake routed to global reserve.
 @param epochId Validator epoch receiving local reward allocation; zero disables validator rewards.

### Function: `settleBinaryNoWin`

```solidity
function settleBinaryNoWin(
        uint256 proposalId,
        uint256 yesStake,
        uint256 noStake,
        uint256 feeBps
    ) external;
```

@notice Settles a NO-winning or tied binary proposal.
 @param proposalId Settled binary proposal.
 @param yesStake Aggregate YES USDC stake routed to global reserve.
 @param noStake Aggregate NO USDC stake that becomes refundable less fee.
 @param feeBps Rejection fee in basis points.

### Function: `createWithdrawalRequest`

```solidity
function createWithdrawalRequest(
        address to,
        uint256 amount,
        string calldata reason,
        string calldata metadataURI
    ) external;
```

@notice Creates a reserved execution withdrawal request.
 @param to Recipient of USDC if quorum later executes the request.
 @param amount Requested USDC amount.
 @param reason Human-readable withdrawal rationale.
 @param metadataURI Offchain evidence or structured request metadata.

### Function: `claimNoVoteRefund`

```solidity
function claimNoVoteRefund(
        uint256 proposalId
    ) external;
```

@notice Claims the caller's NO-side refund for a rejected proposal.
 @param proposalId Rejected binary proposal whose refund is claimed.

### Function: `approveWithdrawal`

```solidity
function approveWithdrawal(
        uint256 requestId
    ) external;
```

@notice Records the caller's approval for a pending withdrawal request.
 @param requestId Pending withdrawal request identifier.

### Function: `cancelWithdrawalRequestByGovernance`

```solidity
function cancelWithdrawalRequestByGovernance(
        uint256 requestId
    ) external;
```

@notice Cancels a pending withdrawal request after CommunityHub Admin-action quorum.
 @param requestId Pending withdrawal request identifier.

### Function: `executeWithdrawal`

```solidity
function executeWithdrawal(
        uint256 requestId
    ) external;
```

@notice Executes a quorum-approved withdrawal request.
 @param requestId Quorum-approved withdrawal request identifier.

### Function: `availableExecutionBalance`

```solidity
function availableExecutionBalance() external view returns (uint256);
```

@notice Returns execution balance not reserved by pending withdrawals.

### Function: `getWithdrawalRequest`

```solidity
function getWithdrawalRequest(
        uint256 requestId
    ) external view returns (CommunityTypes.WithdrawalRequest memory);
```

@notice Returns a complete withdrawal request record.
 @param requestId Existing withdrawal request identifier.
 @return Full request record including approvals and terminal state.

### Function: `hasApprovedWithdrawal`

```solidity
function hasApprovedWithdrawal(
        uint256 requestId,
        address admin
    ) external view returns (bool);
```

@notice Reports whether an admin approved a withdrawal request.
 @param requestId Existing withdrawal request identifier.
 @param admin Local admin address to inspect.
 @return True if the admin approved the request.

### Function: `getProposalBond`

```solidity
function getProposalBond(
        uint256 proposalId
    ) external view returns (uint256 amount, bool settled);
```

@notice Returns a proposal bond's amount and settlement state.
 @param proposalId Member proposal identifier.
 @return amount Bond amount in USDC token-native units.
 @return settled True when the bond was returned or slashed.

### Function: `getRefundPreview`

```solidity
function getRefundPreview(
        uint256 proposalId,
        address voter
    ) external view returns (uint256 amount, bool claimable);
```

@notice Returns a voter's currently claimable NO-side refund, if any.
 @param proposalId Rejected binary proposal identifier.
 @param voter Voter address to inspect.
 @return amount Current refundable USDC amount.
 @return claimable True when the voter may claim the displayed amount.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event BinaryNoWinSettled(uint256 indexed proposalId, uint256 refundLiability, uint256 globalReserveAmount)`
- `event BinaryYesWinSettled(uint256 indexed proposalId, uint256 executionAmount, uint256 validatorReward, uint256 globalReserveAmount)`
- `event CommunityHubConfigured(address indexed communityHub)`
- `event MembershipStakeDeposited(address indexed member, uint256 amount)`
- `event MembershipStakeReleased(address indexed member, uint256 amount)`
- `event ProposalBondDeposited(uint256 indexed proposalId, address indexed author, uint256 amount)`
- `event ProposalBondReturned(uint256 indexed proposalId, address indexed author, uint256 amount)`
- `event ProposalBondSlashed(uint256 indexed proposalId, uint256 amount)`
- `event RefundClaimed(uint256 indexed proposalId, address indexed voter, uint256 amount)`
- `event RoundVoteStakeDeposited(uint256 indexed roundId, address indexed voter, uint256 amount)`
- `event SlateRoundSettled(uint256 indexed roundId, uint256 executionAmount, uint256 validatorReward)`
- `event ValidatorRewardClaimed(uint256 indexed epochId, address indexed validator, uint256 amount)`
- `event ValidatorRewardEpochFinalized(uint256 indexed epochId, uint256 rewardPerValidator, uint256 activeValidatorCount)`
- `event VoteStakeDeposited(uint256 indexed proposalId, address indexed voter, uint256 amount)`
- `event WithdrawalApproved(uint256 indexed requestId, address indexed admin)`
- `event WithdrawalCancelled(uint256 indexed requestId, address indexed admin)`
- `event WithdrawalExecuted(uint256 indexed requestId, address indexed to, uint256 amount)`
- `event WithdrawalRequestCreated(uint256 indexed requestId, address indexed creator, address indexed to, uint256 amount, string reason, string metadataURI)`
