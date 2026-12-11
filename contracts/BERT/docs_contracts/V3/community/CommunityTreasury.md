# CommunityTreasury

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/community/CommunityTreasury.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `24f7abbe4b3564f75a57d900c842237e2af51ca8a928b13aa80134f62208eff7`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)
- [V3/interfaces/IGlobalBertReserve.sol](../interfaces/IGlobalBertReserve.md)
- [V3/interfaces/ICommunityFactory.sol](../interfaces/ICommunityFactory.md)
- [V3/interfaces/ICommunityHub.sol](../interfaces/ICommunityHub.md)
- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityVotingModule.sol](../interfaces/ICommunityVotingModule.md)
- [V3/interfaces/ICommunityMilestoneTreasury.sol](../interfaces/ICommunityMilestoneTreasury.md)
- [interfaces/IHumanVerifier.sol](../../V2/interfaces/IHumanVerifier.md)
- [V3/utils/CommunityErrors.sol](../utils/CommunityErrors.md)
- [utils/Errors.sol](../../V2/utils/Errors.md)

## CommunityTreasury

Kind: **contract**. Inherits: `ICommunityTreasury`, `ICommunityMilestoneTreasury`, `ReentrancyGuard`.

@title CommunityTreasury
 @notice Holds USDC and settlement accounting for one BERT V3 community.
 @dev Governance decisions live in CommunityHub; this contract only executes authorized fund flows.
 
 @custom:version 2.0.2

### State: `usdc`

```solidity
IERC20 public immutable usdc
```

@notice USDC-compatible asset accepted by this community treasury.

### State: `globalBertReserve`

```solidity
address public immutable globalBertReserve
```

@notice Existing BERT V2 reserve receiver for protocol-level inflows.

### State: `factory`

```solidity
address public immutable factory
```

@notice Factory allowed to bind this treasury to one CommunityHub instance.

### State: `communityHub`

```solidity
address public communityHub
```

@notice Paired Hub that authorizes governance-originated fund flows.

### State: `milestoneManager`

```solidity
address public milestoneManager
```

@notice V3.1 execution-plan module, configured once by the Factory.

### State: `membershipModule`

```solidity
address public membershipModule
```

@notice Narrow V3.1 callers for membership, proposal-bond and vote-settlement flows.

### State: `proposalModule`

```solidity
address public proposalModule
```

Visibility: public. No field-level NatSpec is present.

### State: `votingModule`

```solidity
address public votingModule
```

Visibility: public. No field-level NatSpec is present.

### State: `totalMembershipLocked`

```solidity
uint256 public totalMembershipLocked
```

@notice Refundable member stakes; never spendable as execution funds.

### State: `executionBalance`

```solidity
uint256 public executionBalance
```

@notice Funds available for approved community execution.

### State: `validatorRewardBalance`

```solidity
uint256 public validatorRewardBalance
```

@notice Unclaimed rewards accrued by active validators.

### State: `totalVoteEscrow`

```solidity
uint256 public totalVoteEscrow
```

@notice Votes-USDC awaiting settlement across active binary proposals.

### State: `totalRoundVoteEscrow`

```solidity
uint256 public totalRoundVoteEscrow
```

@notice Votes-USDC awaiting settlement across active slate rounds.

### State: `totalRefundLiability`

```solidity
uint256 public totalRefundLiability
```

@notice Funds reserved for NO-voter refund claims.

### State: `reservedExecutionBalance`

```solidity
uint256 public reservedExecutionBalance
```

@notice Portion of executionBalance already reserved by pending withdrawals.

### State: `totalProposalBondLocked`

```solidity
uint256 public totalProposalBondLocked
```

@notice Proposal bonds not yet returned or routed to the global reserve.

### State: `totalMilestoneReserved`

```solidity
uint256 public totalMilestoneReserved
```

@notice Capital protected for active V3.1 winner execution plans.

### State: `totalMilestoneRefundLiability`

```solidity
uint256 public totalMilestoneRefundLiability
```

@notice Unreleased plan capital converted into winning-supporter refund liabilities.

### State: `proposalBondById`

```solidity
mapping(uint256 proposalId => uint256 amount) public proposalBondById
```

@notice USDC anti-spam bond amount locked for each member proposal.

### State: `proposalBondSettled`

```solidity
mapping(uint256 proposalId => bool settled) public proposalBondSettled
```

@notice Whether each proposal bond has already been returned or routed to global reserve.

### State: `milestoneReserveByPlan`

```solidity
mapping(uint256 planId => uint256 amount) public milestoneReserveByPlan
```

Visibility: public. No field-level NatSpec is present.

### State: `milestoneRefundByPlan`

```solidity
mapping(uint256 planId => uint256 amount) public milestoneRefundByPlan
```

Visibility: public. No field-level NatSpec is present.

### State: `binaryVoteSettled`

```solidity
mapping(uint256 proposalId => bool settled) public binaryVoteSettled
```

@notice Whether each binary proposal's voting escrow has completed settlement.

### State: `rejectionFeeBpsByProposal`

```solidity
mapping(uint256 proposalId => uint256 feeBps) public rejectionFeeBpsByProposal
```

@notice NO-side rejection fee applied to each settled rejected binary proposal.

### State: `rewardAmountByEpoch`

```solidity
mapping(uint256 epochId => uint256 amount) public rewardAmountByEpoch
```

@notice Validator reward funding allocated to each epoch before equal-share finalization.

### State: `rewardPerValidatorByEpoch`

```solidity
mapping(uint256 epochId => uint256 amount) public rewardPerValidatorByEpoch
```

@notice Claimable equal USDC reward per active validator for each finalized epoch.

### State: `validatorRewardClaimed`

```solidity
mapping(uint256 epochId => mapping(address validator => bool claimed)) public validatorRewardClaimed
```

@notice Prevents a validator from claiming the same finalized epoch reward more than once.

### State: `voteEscrowByProposal`

```solidity
mapping(uint256 proposalId => uint256 amount) public voteEscrowByProposal
```

@notice Voting USDC escrowed for a single proposal until its terminal outcome.

### State: `voteEscrowByRound`

```solidity
mapping(uint256 roundId => uint256 amount) public voteEscrowByRound
```

@notice Escrowed USDC for each active slate round.

### State: `slateRoundSettled`

```solidity
mapping(uint256 roundId => bool settled) public slateRoundSettled
```

@notice Whether each slate round's escrow has been settled.

### State: `noWonByProposal`

```solidity
mapping(uint256 proposalId => bool noWonByProposal) public noWonByProposal
```

@notice Whether a binary proposal settled through the NO/tie refund route.

### State: `validatorRewardEpochFinalized`

```solidity
mapping(uint256 epochId => bool finalized) public validatorRewardEpochFinalized
```

@notice Whether validator rewards for an epoch have been finalized.

### State: `refundClaimed`

```solidity
mapping(uint256 proposalId => mapping(address voter => bool claimed)) public refundClaimed
```

@notice Prevents a NO voter from claiming their refundable stake more than once.

### State: `withdrawalRequestCount`

```solidity
uint256 public withdrawalRequestCount
```

@notice Monotonic identifier for withdrawal requests, starting at one.

### State: `withdrawalRequests`

```solidity
mapping(uint256 requestId => CommunityTypes.WithdrawalRequest) private withdrawalRequests
```

@notice Full locally governed withdrawal request by its monotonic identifier.

### State: `withdrawalApprovedBy`

```solidity
mapping(uint256 requestId => mapping(address admin => bool)) public withdrawalApprovedBy
```

@notice Records which admins approved each withdrawal request exactly once.

### Function: `constructor`

```solidity
constructor(
        IERC20 usdc_,
        address globalBertReserve_,
        address factory_
    );
```

@notice Creates an unlinked treasury that a factory binds to a Hub exactly once.
 @param usdc_ USDC-compatible asset for all community flows.
 @param globalBertReserve_ Global BERT reserve receiver.
 @param factory_ Factory permitted to link the Hub.

### Modifier: `onlyFactory`

```solidity
modifier onlyFactory();
```

@notice Restricts a function to the deploying factory.

### Modifier: `onlyCommunityHub`

```solidity
modifier onlyCommunityHub();
```

@notice Restricts a function to the configured CommunityHub.

### Modifier: `onlyCommunityAdmin`

```solidity
modifier onlyCommunityAdmin();
```

@notice Restricts a function to a current community-local admin.

### Modifier: `onlyMilestoneManager`

```solidity
modifier onlyMilestoneManager();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `CommunityMilestoneManagerConfigured`

```solidity
event CommunityMilestoneManagerConfigured(address indexed milestoneManager);
```

@notice Emitted when the Factory permanently binds the execution-plan manager.

### Event: `CommunityV31ModulesConfigured`

```solidity
event CommunityV31ModulesConfigured(
        address indexed membershipModule,
        address indexed proposalModule,
        address votingModule
    );
```

@notice Emitted when the Factory permanently binds the least-privilege V3.1 modules.

### Event: `ExecutionPlanReserved`

```solidity
event ExecutionPlanReserved(uint256 indexed planId, uint256 amount);
```

@notice Emitted when execution balance becomes reserved for a V3.1 plan.

### Modifier: `onlyMembershipAuthority`

```solidity
modifier onlyMembershipAuthority();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Modifier: `onlyProposalAuthority`

```solidity
modifier onlyProposalAuthority();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Modifier: `onlyVotingAuthority`

```solidity
modifier onlyVotingAuthority();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Modifier: `onlyActiveCommunity`

```solidity
modifier onlyActiveCommunity();
```

@notice Restricts governance-changing actions to an active community.

### Modifier: `hubIsConfigured`

```solidity
modifier hubIsConfigured();
```

@notice Requires a factory-linked Hub before querying community state.

### Function: `depositMembershipStake`

```solidity
function depositMembershipStake(
        address member,
        uint256 amount
    ) external override onlyMembershipAuthority onlyActiveCommunity nonReentrant;
```

@notice Pulls and locks a member's refundable entry stake.
 @param member Member whose USDC allowance is consumed.
 @param amount USDC amount in token-native units.

### Function: `finalizeValidatorRewardEpoch`

```solidity
function finalizeValidatorRewardEpoch(
        uint256 epochId,
        uint256 activeValidatorCount
    ) external override onlyProposalAuthority onlyActiveCommunity;
```

@notice Finalizes equal validator rewards for one epoch.
 @dev Rounding dust, or all rewards when no validator is active, returns to executionBalance.
 @param epochId Epoch to finalize.
 @param activeValidatorCount Validators eligible to claim in the epoch.

### Function: `releaseMembershipStake`

```solidity
function releaseMembershipStake(
        address member,
        uint256 amount
    ) external override onlyMembershipAuthority nonReentrant;
```

@notice Releases a member stake after CommunityHub exit checks pass.
 @param member Recipient of the returned USDC.
 @param amount USDC amount in token-native units.

### Function: `depositProposalBond`

```solidity
function depositProposalBond(
        uint256 proposalId,
        address author,
        uint256 amount
    ) external override onlyProposalAuthority onlyActiveCommunity nonReentrant;
```

@notice Pulls and records the anti-spam bond for a member proposal.
 @param proposalId Proposal that owns the bond.
 @param author Proposal author whose USDC allowance is consumed.
 @param amount USDC bond amount in token-native units.

### Function: `claimValidatorReward`

```solidity
function claimValidatorReward(
        uint256 epochId
    ) external override hubIsConfigured nonReentrant;
```

@notice Allows an active validator to claim one finalized epoch reward.
 @param epochId Finalized reward epoch to claim.

### Function: `slashProposalBond`

```solidity
function slashProposalBond(
        uint256 proposalId
    ) external override onlyProposalAuthority nonReentrant;
```

@notice Routes a validator-rejected member proposal bond to the global BERT reserve.
 @param proposalId Proposal whose bond should be slashed.

### Function: `returnProposalBond`

```solidity
function returnProposalBond(
        uint256 proposalId,
        address author
    ) external override onlyProposalAuthority nonReentrant;
```

@notice Returns a proposal bond after a fair community voting outcome.
 @param proposalId Proposal whose bond should be returned.
 @param author Recipient proposal author.

### Function: `depositVoteStake`

```solidity
function depositVoteStake(
        uint256 proposalId,
        address voter,
        uint256 amount
    ) external override onlyVotingAuthority onlyActiveCommunity nonReentrant;
```

@notice Pulls USDC committed by a member to a binary vote.
 @param proposalId Proposal receiving the vote stake.
 @param voter Member whose USDC allowance is consumed.
 @param amount USDC vote stake in token-native units.

### Function: `depositRoundVoteStake`

```solidity
function depositRoundVoteStake(
        uint256 roundId,
        address voter,
        uint256 amount
    ) external override onlyVotingAuthority onlyActiveCommunity nonReentrant;
```

@notice Pulls USDC committed by a member to one slate round choice.

### Function: `settleSlateRound`

```solidity
function settleSlateRound(
        uint256 roundId,
        uint256 totalStake,
        uint256 epochId
    ) external override onlyVotingAuthority onlyActiveCommunity nonReentrant;
```

@notice Routes every slate-round vote into local execution and optional validator reward buckets.
 @dev Slate voting has no NO side, so no portion routes to the global reserve. Epoch ID zero
 disables validator rewards for Admin rounds that required no validator review.

### Function: `settleBinaryYesWin`

```solidity
function settleBinaryYesWin(
        uint256 proposalId,
        uint256 yesStake,
        uint256 noStake,
        uint256 epochId
    ) external override onlyVotingAuthority onlyActiveCommunity nonReentrant;
```

@notice Settles a YES-winning binary proposal.
 @dev Member-proposal YES stake splits between execution and validator rewards; Admin-proposal
 YES stake routes entirely to execution by passing epoch ID zero. NO stake routes to global reserve.
 @param proposalId Settled proposal.
 @param yesStake Total USDC committed to YES.
 @param noStake Total USDC committed to NO.
 @param epochId Validator reward epoch receiving the reward share; zero disables rewards.

### Function: `settleBinaryNoWin`

```solidity
function settleBinaryNoWin(
        uint256 proposalId,
        uint256 yesStake,
        uint256 noStake,
        uint256 feeBps
    ) external override onlyVotingAuthority onlyActiveCommunity nonReentrant;
```

@notice Settles a NO-winning or tied binary proposal.
 @dev YES stake and the NO-side fee route to global reserve; remaining NO stake becomes claimable.
 @param proposalId Settled proposal.
 @param yesStake Total USDC committed to YES.
 @param noStake Total USDC committed to NO.
 @param feeBps NO-side fee in basis points.

### Function: `claimNoVoteRefund`

```solidity
function claimNoVoteRefund(
        uint256 proposalId
    ) external override nonReentrant hubIsConfigured;
```

@notice Claims a NO-side refund after a rejected binary proposal.
 @param proposalId Rejected proposal whose refund is claimed.

### Function: `createWithdrawalRequest`

```solidity
function createWithdrawalRequest(
        address to,
        uint256 amount,
        string calldata reason,
        string calldata metadataURI
    ) external override onlyCommunityAdmin onlyActiveCommunity;
```

@notice Creates an execution withdrawal request and records the creator's first approval.
 @param to Recipient of the USDC withdrawal.
 @param amount Requested USDC amount in token-native units.
 @param reason Human-readable execution reason.
 @param metadataURI Offchain evidence or implementation metadata.

### Function: `approveWithdrawal`

```solidity
function approveWithdrawal(
        uint256 requestId
    ) external override onlyCommunityAdmin onlyActiveCommunity;
```

@notice Adds the caller's approval to a pending withdrawal request.
 @param requestId Withdrawal request identifier.

### Function: `cancelWithdrawalRequestByGovernance`

```solidity
function cancelWithdrawalRequestByGovernance(
        uint256 requestId
    ) external override onlyCommunityHub;
```

@notice Cancels a pending request after CommunityHub executes a quorum-approved control-plane action.
 @param requestId Withdrawal request identifier.

### Function: `executeWithdrawal`

```solidity
function executeWithdrawal(
        uint256 requestId
    ) external override onlyCommunityAdmin onlyActiveCommunity nonReentrant;
```

@notice Executes a reserved withdrawal after the configured admin quorum is reached.
 @param requestId Withdrawal request identifier.

### Function: `availableExecutionBalance`

```solidity
function availableExecutionBalance() public view override returns (uint256);
```

@notice Returns execution USDC not already reserved by pending withdrawals.

### Function: `getWithdrawalRequest`

```solidity
function getWithdrawalRequest(
        uint256 requestId
    ) external view override returns (CommunityTypes.WithdrawalRequest memory);
```

@notice Returns one full withdrawal request record.
 @param requestId Withdrawal request identifier.

### Function: `hasApprovedWithdrawal`

```solidity
function hasApprovedWithdrawal(
        uint256 requestId,
        address admin
    ) external view override returns (bool);
```

@notice Reports whether an admin approved a withdrawal request.
 @param requestId Withdrawal request identifier.
 @param admin Admin address to inspect.

### Function: `getProposalBond`

```solidity
function getProposalBond(
        uint256 proposalId
    ) external view override returns (uint256 amount, bool settled);
```

@notice Returns the recorded amount and settlement state of a proposal bond.
 @param proposalId Proposal identifier.

### Function: `getRefundPreview`

```solidity
function getRefundPreview(
        uint256 proposalId,
        address voter
    ) external view override hubIsConfigured returns (uint256, bool);
```

@notice Calculates a voter's current NO-side refund without changing state.
 @param proposalId Rejected binary proposal.
 @param voter Address to inspect.

### Function: `setCommunityHub`

```solidity
function setCommunityHub(address communityHub_) external override onlyFactory;
```

@notice Permanently links this treasury to the Hub deployed by its factory.
 @param communityHub_ Hub authorized to call governance fund-flow methods.

### Function: `setMilestoneManager`

```solidity
function setMilestoneManager(address milestoneManager_) external onlyFactory;
```

@notice Binds the V3.1 execution-plan module exactly once.
 @dev The Factory controls this binding; neither Community admins nor the
      Hub may install a replacement spender after Community creation.

### Function: `setV31Modules`

```solidity
function setV31Modules(address membershipModule_, address proposalModule_, address votingModule_)
        external
        onlyFactory;
```

@notice Binds the least-privilege V3.1 runtime modules once.

### Function: `reserveExecutionPlan`

```solidity
function reserveExecutionPlan(uint256 planId, uint256 amount)
        external
        onlyMilestoneManager
        nonReentrant;
```

@notice Moves settled Community execution capital into a protected V3.1 plan reserve.

### Function: `releaseExecutionTranche`

```solidity
function releaseExecutionTranche(uint256 planId, address recipient, uint256 amount)
        external
        onlyMilestoneManager
        nonReentrant;
```

@notice Releases an approved tranche only to the Community's immutable execution recipient.

### Function: `seedExecutionPlanRefund`

```solidity
function seedExecutionPlanRefund(uint256 planId, uint256 amount)
        external
        onlyMilestoneManager;
```

@notice Converts unreleased plan capital into a pull-refund reserve for winning supporters.

### Function: `claimExecutionPlanRefund`

```solidity
function claimExecutionPlanRefund(uint256 planId, address recipient, uint256 amount)
        external
        onlyMilestoneManager
        nonReentrant;
```

@notice Pays a pro-rata failed-plan refund after Manager verifies the supporter snapshot.

### Function: `_getWithdrawalRequest`

```solidity
function _getWithdrawalRequest(
        uint256 requestId
    ) private view returns (CommunityTypes.WithdrawalRequest storage request);
```

@dev Returns a request storage pointer after validating that it was created.
 @param requestId Withdrawal request identifier.

### Function: `_routeToGlobalReserve`

```solidity
function _routeToGlobalReserve(uint256 amount) private;
```

@notice Routes USDC into the V2 FundingPool through its accounting-aware V3 reserve entrypoint.
 @dev The receiver pulls the approved amount and increments its own protocol-reserve accounting.
 @param amount USDC amount in token-native units.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AddressEmptyCode(address target)`
- `error AddressInsufficientBalance(address account)`
- `error CommunityHubAlreadyConfigured()`
- `error CommunityHubNotConfigured()`
- `error CommunityMilestoneManagerAlreadyConfigured()`
- `error CommunityNotActive()`
- `error CommunityV31ModulesAlreadyConfigured()`
- `error FailedInnerCall()`
- `error HumanVerificationRequired(address voter)`
- `error InsufficientExecutionBalance(uint256 requested, uint256 available)`
- `error InsufficientMembershipLocked(uint256 requested, uint256 available)`
- `error InsufficientMilestoneReserve(uint256 requested, uint256 available)`
- `error InvalidBinarySettlement(uint256 proposalId, uint256 yesStake, uint256 noStake)`
- `error InvalidCommunityConfig(string field)`
- `error InvalidId(string idType)`
- `error InvalidParameter(string paramName, string reason)`
- `error NotCommunityAdmin(address account)`
- `error NotCommunityFactory(address caller)`
- `error NotCommunityHub(address caller)`
- `error NotCommunityMilestoneManager(address caller)`
- `error ProposalAlreadySettled(uint256 proposalId)`
- `error ProposalBondAlreadyDeposited(uint256 proposalId)`
- `error ProposalBondAlreadySettled(uint256 proposalId)`
- `error ProposalBondNotFound(uint256 proposalId)`
- `error ReentrancyGuardReentrantCall()`
- `error RefundAlreadyClaimed(uint256 proposalId, address voter)`
- `error RefundNotAvailable(uint256 proposalId, address voter)`
- `error RejectionFeeTooHigh(uint256 feeBps, uint256 maxFeeBps)`
- `error SafeERC20FailedOperation(address token)`
- `error ValidatorNotActiveForEpoch(uint256 epochId, address validator)`
- `error ValidatorRewardAlreadyClaimed(uint256 epochId, address validator)`
- `error ValidatorRewardEpochAlreadyFinalized(uint256 epochId)`
- `error ValidatorRewardEpochNotFinalized(uint256 epochId)`
- `error ValidatorRewardUnavailable(uint256 epochId)`
- `error VoteEscrowMismatch(uint256 proposalId, uint256 expected, uint256 supplied)`
- `error WithdrawalAlreadyApproved(uint256 requestId, address admin)`
- `error WithdrawalAlreadyCancelled(uint256 requestId)`
- `error WithdrawalAlreadyExecuted(uint256 requestId)`
- `error WithdrawalApprovalThresholdNotMet(uint256 requestId, uint256 approvals, uint256 required)`
- `error WithdrawalRequestNotFound(uint256 requestId)`
- `error ZeroAddress(string paramName)`
- `error ZeroAmount()`
- `event BinaryNoWinSettled(uint256 indexed proposalId, uint256 refundLiability, uint256 globalReserveAmount)`
- `event BinaryYesWinSettled(uint256 indexed proposalId, uint256 executionAmount, uint256 validatorReward, uint256 globalReserveAmount)`
- `event CommunityHubConfigured(address indexed communityHub)`
- `event CommunityMilestoneManagerConfigured(address indexed milestoneManager)`
- `event CommunityV31ModulesConfigured(address indexed membershipModule, address indexed proposalModule, address votingModule)`
- `event ExecutionPlanReserved(uint256 indexed planId, uint256 amount)`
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
