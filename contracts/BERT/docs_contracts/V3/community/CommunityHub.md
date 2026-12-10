# CommunityHub

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/community/CommunityHub.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `706923097b7f1524aedbb0db17c2340c046fb3175a5a32c99ae847846d690b64`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V3/interfaces/ICommunityFactory.sol](../interfaces/ICommunityFactory.md)
- [interfaces/IHumanVerifier.sol](../../V2/interfaces/IHumanVerifier.md)
- [V3/interfaces/ICommunityHub.sol](../interfaces/ICommunityHub.md)
- [V3/interfaces/ICommunityHubV31.sol](../interfaces/ICommunityHubV31.md)
- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityMilestoneTreasury.sol](../interfaces/ICommunityMilestoneTreasury.md)
- [V3/interfaces/ICommunityWinnerSnapshot.sol](../interfaces/ICommunityWinnerSnapshot.md)
- [V3/interfaces/ICommunityMilestoneManager.sol](../interfaces/ICommunityMilestoneManager.md)
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)
- [V3/libraries/CommunityAdminActions.sol](../libraries/CommunityAdminActions.md)
- [V3/modules/CommunityMembershipModule.sol](../modules/CommunityMembershipModule.md)
- [V3/modules/CommunityProposalModule.sol](../modules/CommunityProposalModule.md)
- [V3/modules/CommunityVotingModule.sol](../modules/CommunityVotingModule.md)
- [V3/modules/CommunityWinnerSnapshot.sol](../modules/CommunityWinnerSnapshot.md)
- [V3/modules/CommunityMilestoneManager.sol](../modules/CommunityMilestoneManager.md)
- [V3/modules/deployers/CommunityMembershipModuleDeployer.sol](../modules/deployers/CommunityMembershipModuleDeployer.md)
- [V3/modules/deployers/CommunityProposalModuleDeployer.sol](../modules/deployers/CommunityProposalModuleDeployer.md)
- [V3/modules/deployers/CommunityVotingModuleDeployer.sol](../modules/deployers/CommunityVotingModuleDeployer.md)
- [V3/modules/deployers/CommunityMilestoneModuleDeployer.sol](../modules/deployers/CommunityMilestoneModuleDeployer.md)
- [utils/Errors.sol](../../V2/utils/Errors.md)
- [V3/utils/CommunityErrors.sol](../utils/CommunityErrors.md)

## CommunityHub

Kind: **contract**. Inherits: `ICommunityHub`, `ICommunityHubV31`, `ICommunityAdminActionTarget`, `ReentrancyGuard`.

@title CommunityHub
 @notice Thin V3.1 Community facade: lifecycle, admin quorum and safe module routing.
 @dev Membership, proposal validation, voting and execution reviews each own
      their storage in a dedicated module. This contract deliberately retains
      only cross-module invariants and pause-adjusted governance time.
      The immutable execution recipient is selected at Community creation,
      normally an administration/team multisig. It cannot be redirected
      after members have voted funds into a proposal.
 @custom:version 2.1.0

### State: `creator`

```solidity
address public immutable override creator
```

@notice Wallet that created this Community through CommunityFactory.
 @dev Only this address may activate its Factory-reserved Treasury.

### State: `treasury`

```solidity
ICommunityTreasury private immutable treasury
```

@notice Sole USDC custodian for this Community.
 @dev Kept private so every user-facing asset action is routed through a
      narrow module rather than exposing Treasury authority from the Hub.

### State: `configHash`

```solidity
bytes32 public immutable override configHash
```

@notice Hash of the complete immutable Community configuration.
 @dev CommunityFactory checks this during activation to prevent config substitution.

### State: `validatorProposalPointsThreshold`

```solidity
uint256 public immutable override validatorProposalPointsThreshold
```

@notice Proposal-point threshold that makes an inactive account eligible for validator nomination.

### State: `validatorRewardShareBps`

```solidity
uint256 public immutable override validatorRewardShareBps
```

@notice Basis-point share of successful Member-origin votes reserved for validator epochs.

### State: `adminApprovalThreshold`

```solidity
uint256 public immutable override(ICommunityHub, ICommunityAdminActionTarget) adminApprovalThreshold
```

@notice Immutable number of Admin approvals required for a control-plane action.

### State: `communityStatus`

```solidity
CommunityTypes.CommunityStatus public override(ICommunityHub, ICommunityAdminActionTarget) communityStatus
```

@notice Current lifecycle state: Active, Paused, or Archived.

### State: `pausedAt`

```solidity
uint64 public pausedAt
```

@notice Wall-clock timestamp at which the current pause began; zero when active.

### State: `archivedAt`

```solidity
uint64 public archivedAt
```

@notice Final pause-adjusted Community timestamp frozen when the Community is archived.

### State: `totalPausedDuration`

```solidity
uint256 public totalPausedDuration
```

@notice Aggregate wall-clock seconds excluded from all Community deadlines.

### State: `membership`

```solidity
CommunityMembershipModule public immutable membership
```

@notice Module that owns roles, membership stake, and exit obligations.

### State: `proposals`

```solidity
CommunityProposalModule public immutable proposals
```

@notice Module that owns proposal state and validator-review epochs.

### State: `voting`

```solidity
CommunityVotingModule public immutable voting
```

@notice Module that owns binary/slate vote state and settlement.

### State: `winnerSnapshot`

```solidity
CommunityWinnerSnapshot public immutable winnerSnapshot
```

@notice Module that seals winning-supporter weight before milestone review.

### State: `milestones`

```solidity
CommunityMilestoneManager public immutable milestones
```

@notice Module that releases execution tranches and failure refunds.

### Modifier: `onlyActiveCommunity`

```solidity
modifier onlyActiveCommunity();
```

@notice Restricts a call to a currently active Community.
 @dev Paused Communities stop all governance actions; archived Communities
      allow only explicitly documented post-archive claims/finalization.

### Modifier: `onlyNotArchived`

```solidity
modifier onlyNotArchived();
```

@notice Blocks actions after permanent Community archival.

### Modifier: `onlyAdmin`

```solidity
modifier onlyAdmin();
```

@notice Restricts a call to a local Community Admin.

### Modifier: `onlyValidator`

```solidity
modifier onlyValidator();
```

@notice Restricts a call to a local Community validator.

### Modifier: `onlyMember`

```solidity
modifier onlyMember();
```

@notice Restricts a call to an active stake-backed Community member.

### Modifier: `onlySelf`

```solidity
modifier onlySelf();
```

@notice Restricts a control-plane action to a quorum-approved self-call.
 @dev CommunityAdminActions performs the external self-call only after
      the immutable Admin quorum has approved the request.

### Function: `constructor`

```solidity
constructor(CommunityTypes.CommunityConfig memory config_, ICommunityTreasury communityTreasury_, address creator_);
```

@notice Creates a thin V3.1 Hub and deploys its dedicated runtime modules.
 @dev The Factory reserves `communityTreasury_` first. This constructor
      reads the Factory-bound deployer addresses from that Treasury, which
      makes a forged Hub unable to select replacement modules. The Factory
      subsequently verifies `creator`, Treasury, and `configHash` before
      binding Treasury authorities exactly once.
 @param config_ Immutable Community rules, assets, roles, durations, and execution recipient.
 @param communityTreasury_ Factory-reserved Treasury that custody-holds all Community USDC.
 @param creator_ Account that reserved the Treasury and is permitted to activate this Hub.

### Function: `communityTreasury`

```solidity
function communityTreasury() external view override returns (address);
```

@notice Returns the Community's sole USDC Treasury. @return Treasury contract address.

### Function: `membershipModule`

```solidity
function membershipModule() external view override returns (address);
```

@notice Returns the membership module. @return Module contract address.

### Function: `proposalModule`

```solidity
function proposalModule() external view override returns (address);
```

@notice Returns the proposal module. @return Module contract address.

### Function: `votingModule`

```solidity
function votingModule() external view override returns (address);
```

@notice Returns the voting module. @return Module contract address.

### Function: `milestoneManager`

```solidity
function milestoneManager() external view override returns (address);
```

@notice Returns the milestone manager. @return Module contract address.

### Function: `isAdminAccount`

```solidity
function isAdminAccount(address account) external view override returns (bool);
```

@notice Reports whether `account` is a local Admin. @param account Address to inspect.

### Function: `adminRoleNonce`

```solidity
function adminRoleNonce(address account) external view returns (uint256);
```

@notice Returns the role-incarnation nonce used to invalidate stale tranche approvals. @param account Admin wallet to inspect. @return Current membership role nonce.

### Function: `isValidatorAccount`

```solidity
function isValidatorAccount(address account) external view returns (bool);
```

@notice Reports whether `account` is a local validator. @param account Address to inspect.

### Function: `isValidatorEligible`

```solidity
function isValidatorEligible(address account) external view returns (bool);
```

@notice Reports whether an inactive account can be nominated validator. @param account Address to inspect.

### Function: `communityTime`

```solidity
function communityTime() public view override(ICommunityAdminActionTarget) returns (uint64);
```

@notice Returns the pause-adjusted timestamp used by every Community deadline. @return Current Community clock time.

### Function: `getMember`

```solidity
function getMember(address account) external view returns (CommunityTypes.MemberInfo memory);
```

@notice Returns one membership record. @param account Address to inspect. @return Member lifecycle and stake data.

### Function: `getProposal`

```solidity
function getProposal(uint256 proposalId) external view returns (CommunityTypes.Proposal memory);
```

@notice Returns one proposal record. @param proposalId Proposal identifier. @return Proposal lifecycle and vote data.

### Function: `getRound`

```solidity
function getRound(uint256 roundId) external view returns (CommunityTypes.CommunityRound memory);
```

@notice Returns one slate-round record. @param roundId Round identifier. @return Round lifecycle and settlement data.

### Function: `getRoundProposalIds`

```solidity
function getRoundProposalIds(uint256 roundId) external view returns (uint256[] memory);
```

@notice Returns proposal IDs in their deterministic slate-round order.
 @param roundId Existing slate-round identifier.
 @return Ordered proposal identifiers used for winner tie-breaking.

### Function: `getBinaryVote`

```solidity
function getBinaryVote(uint256 proposalId, address voter_) external view override returns (CommunityTypes.VoteChoice choice, uint256 stake);
```

@notice Returns one member's binary vote direction and escrowed USDC.
 @param proposalId Binary proposal identifier.
 @param voter_ Voter address to inspect.
 @return choice Recorded vote direction, or None when no vote exists.
 @return stake USDC amount committed by `voter_`.

### Function: `getSlateVote`

```solidity
function getSlateVote(uint256 roundId, address voter_) external view returns (uint256 proposalId, uint256 stake);
```

@notice Returns one member's selected proposal and escrowed USDC in a slate round.
 @param roundId Slate-round identifier.
 @param voter_ Voter address to inspect.
 @return proposalId Selected proposal, or zero when no vote exists.
 @return stake USDC amount committed by `voter_`.

### Function: `getValidatorRewardEpoch`

```solidity
function getValidatorRewardEpoch(uint256 epochId) external view returns (CommunityTypes.ValidatorRewardEpoch memory);
```

@notice Returns validator activity data for an epoch. @param epochId Epoch identifier. @return Epoch record.

### Function: `isValidatorActiveForEpoch`

```solidity
function isValidatorActiveForEpoch(uint256 epochId, address validator) external view override returns (bool);
```

@notice Reports whether a validator completed the configured share of an epoch's review cases.
 @param epochId Validator reward epoch identifier.
 @param validator Validator address to inspect.
 @return True only after the epoch is finalized and the activity threshold is met.

### Function: `createAdminActionRequest`

```solidity
function createAdminActionRequest(CommunityTypes.AdminActionType action, address target, uint256 value)
        external onlyAdmin onlyNotArchived returns (uint256);
```

@notice Creates an Admin-quorum request for a sensitive Community action.
 @param action Pause, unpause, archive, roster change, or withdrawal cancellation action.
 @param target Role recipient or role holder; zero for lifecycle and cancellation actions.
 @param value Withdrawal request ID for CancelWithdrawal; zero otherwise.
 @return requestId Identifier of the created request; creator supplies its first approval.

### Function: `approveAdminActionRequest`

```solidity
function approveAdminActionRequest(uint256 requestId) external onlyAdmin onlyNotArchived;
```

@notice Adds the calling Admin's approval to an open request. @param requestId Request identifier.

### Function: `executeAdminActionRequest`

```solidity
function executeAdminActionRequest(uint256 requestId) external onlyAdmin onlyNotArchived nonReentrant;
```

@notice Executes an approved request through a Hub self-call.
 @dev Reentrancy protection covers the only flow that can change lifecycle
      state, roster state, or cancel a Treasury withdrawal.
 @param requestId Request identifier that has reached immutable Admin quorum.

### Function: `executeAdminAction`

```solidity
function executeAdminAction(CommunityTypes.AdminActionType action, address target, uint256 value) external onlySelf;
```

@notice Applies one quorum-approved control-plane action.
 @dev Callable only by `address(this)` via CommunityAdminActions. Archive
      is blocked while validation, voting, or execution-plan duties remain.
 @param action Approved action type.
 @param target Role target when the action changes the roster.
 @param value Treasury withdrawal request ID for cancellation.

### Function: `renounceValidatorRole`

```solidity
function renounceValidatorRole() external onlyValidator onlyNotArchived;
```

@notice Lets a validator resign when no Member proposal is awaiting review.
 @dev Prevents a validator from escaping an in-flight review set.

### Function: `joinCommunity`

```solidity
function joinCommunity() external onlyActiveCommunity nonReentrant;
```

@notice Joins the Community after Treasury pulls the immutable entry stake.

### Function: `requestMembershipExit`

```solidity
function requestMembershipExit() external onlyActiveCommunity onlyMember;
```

@notice Starts the caller's membership-exit cooldown.

### Function: `finalizeMembershipExit`

```solidity
function finalizeMembershipExit() external onlyMember nonReentrant;
```

@notice Releases a requested membership exit once cooldown and obligations clear.
 @dev A request made before archive may finalize after archive; this avoids
      trapping stake while keeping archive itself free of arbitrary exits.

### Function: `createAdminProposal`

```solidity
function createAdminProposal(string calldata title, string calldata description, string calldata metadataURI)
        external onlyAdmin onlyActiveCommunity returns (uint256);
```

@notice Creates an Admin-owned binary proposal, immediately eligible for voting.
 @param title Short proposal title.
 @param description Human-readable proposal body.
 @param metadataURI Off-chain immutable metadata reference.
 @return New proposal identifier.

### Function: `createMemberProposal`

```solidity
function createMemberProposal(string calldata title, string calldata description, string calldata metadataURI)
        external onlyMember onlyActiveCommunity nonReentrant returns (uint256);
```

@notice Creates a Member-owned binary proposal and starts validator review.
 @param title Short proposal title.
 @param description Human-readable proposal body.
 @param metadataURI Off-chain immutable metadata reference.
 @return New proposal identifier whose bond remains locked through review/settlement.

### Function: `createAdminSlateProposal`

```solidity
function createAdminSlateProposal(string calldata title, string calldata description, string calldata metadataURI)
        external onlyAdmin onlyActiveCommunity returns (uint256);
```

@notice Creates an Admin-owned proposal for a slate round. @param title Proposal title. @param description Proposal body. @param metadataURI Off-chain metadata. @return New proposal identifier.

### Function: `createMemberSlateProposal`

```solidity
function createMemberSlateProposal(string calldata title, string calldata description, string calldata metadataURI)
        external onlyMember onlyActiveCommunity nonReentrant returns (uint256);
```

@notice Creates a Member-owned slate proposal and starts validator review. @param title Proposal title. @param description Proposal body. @param metadataURI Off-chain metadata. @return New proposal identifier.

### Function: `castValidationDecision`

```solidity
function castValidationDecision(uint256 proposalId, bool approved) external onlyValidator onlyActiveCommunity;
```

@notice Records one validator decision. @param proposalId Pending Member proposal. @param approved True to approve, false to reject.

### Function: `finalizeMemberProposalValidation`

```solidity
function finalizeMemberProposalValidation(uint256 proposalId) external onlyActiveCommunity;
```

@notice Finalizes a validation window after expiry. @param proposalId Pending Member proposal.

### Function: `finalizeValidatorRewardEpoch`

```solidity
function finalizeValidatorRewardEpoch(uint256 epochId) external onlyActiveCommunity;
```

@notice Finalizes a closed validator reward epoch. @param epochId Epoch to finalize.

### Function: `rollValidatorRewardEpoch`

```solidity
function rollValidatorRewardEpoch() external onlyActiveCommunity;
```

@notice Opens the next validator reward epoch when the current epoch has elapsed.

### Function: `openBinaryVoting`

```solidity
function openBinaryVoting(uint256 proposalId) external onlyAdmin onlyActiveCommunity;
```

@notice Opens voting on an approved binary proposal. @param proposalId Approved binary proposal identifier.

### Function: `castBinaryVote`

```solidity
function castBinaryVote(uint256 proposalId, CommunityTypes.VoteChoice choice, uint256 amount) external onlyMember onlyActiveCommunity;
```

@notice Commits USDC to a binary YES or NO vote. @param proposalId Open binary proposal. @param choice YES or NO. @param amount USDC commitment.

### Function: `settleBinaryProposal`

```solidity
function settleBinaryProposal(uint256 proposalId) external onlyActiveCommunity;
```

@notice Settles an expired binary vote and starts a plan when YES wins. @param proposalId Binary proposal identifier.

### Function: `createAdminSlateRound`

```solidity
function createAdminSlateRound(uint256[] calldata proposalIds) external onlyAdmin onlyActiveCommunity returns (uint256);
```

@notice Creates an Admin-origin slate round. @param proposalIds Approved Admin slate proposal IDs. @return New round identifier.

### Function: `createMemberSlateRound`

```solidity
function createMemberSlateRound(uint256[] calldata proposalIds) external onlyAdmin onlyActiveCommunity returns (uint256);
```

@notice Creates a Member-origin slate round. @param proposalIds validator-approved Member slate proposal IDs. @return New round identifier.

### Function: `castSlateRoundVote`

```solidity
function castSlateRoundVote(uint256 roundId, uint256 proposalId, uint256 amount) external onlyMember onlyActiveCommunity;
```

@notice Commits USDC to one proposal in an open slate round. @param roundId Open round. @param proposalId Selected round proposal. @param amount USDC commitment.

### Function: `settleSlateRound`

```solidity
function settleSlateRound(uint256 roundId) external onlyActiveCommunity;
```

@notice Settles an expired slate round and starts a plan for its winner. @param roundId Slate-round identifier.

### Function: `clearSettledVoteLock`

```solidity
function clearSettledVoteLock(uint256 proposalId) external;
```

@notice Clears a settled binary vote lock once any reviewer duty is complete. @param proposalId Settled binary proposal.

### Function: `clearSettledRoundVoteLock`

```solidity
function clearSettledRoundVoteLock(uint256 roundId) external;
```

@notice Clears a settled slate vote lock once any reviewer duty is complete. @param roundId Settled slate round.

### Function: `approveExecutionTranche`

```solidity
function approveExecutionTranche(uint256 planId) external onlyAdmin onlyActiveCommunity;
```

@notice Approves the fixed pending tranche using the caller's current Admin role. @param planId Execution-plan ID.

### Function: `executeExecutionTranche`

```solidity
function executeExecutionTranche(uint256 planId, address[] calldata approvingAdmins) external onlyActiveCommunity;
```

@notice Executes a quorum-approved tranche; anyone may relay the immutable payment. @param planId Execution-plan ID. @param approvingAdmins Strictly ascending list of current approving Admins, exactly matching the threshold.

### Function: `expireExecutionTranche`

```solidity
function expireExecutionTranche(uint256 planId) external onlyActiveCommunity;
```

@notice Fails a plan whose pending tranche was not paid before its seven-day deadline. @param planId Execution-plan ID.

### Function: `submitMilestoneProof`

```solidity
function submitMilestoneProof(uint256 planId, bytes32 evidenceHash) external onlyActiveCommunity;
```

@notice Submits evidence for the current execution milestone. @param planId Winning proposal/plan identifier. @param evidenceHash Hash of the off-chain evidence bundle.

### Function: `castMilestoneReview`

```solidity
function castMilestoneReview(uint256 planId, bool approved) external onlyActiveCommunity;
```

@notice Casts a winning-supporter review decision. @param planId Plan identifier. @param approved True for approval, false for rejection.

### Function: `finalizeMilestoneReview`

```solidity
function finalizeMilestoneReview(uint256 planId) external onlyActiveCommunity;
```

@notice Finalizes an elapsed review window. @param planId Plan identifier.

### Function: `reopenAfterCorrection`

```solidity
function reopenAfterCorrection(uint256 planId) external onlyActiveCommunity;
```

@notice Reopens a rejected first proof after correction cooldown. @param planId Plan identifier.

### Function: `failExpiredPlan`

```solidity
function failExpiredPlan(uint256 planId) external onlyActiveCommunity;
```

@notice Fails a plan whose executor missed its proof deadline. @param planId Plan identifier.

### Function: `claimFailedPlanRefund`

```solidity
function claimFailedPlanRefund(uint256 planId) external;
```

@notice Claims a pro-rata failed-plan refund; remains available after archive. @param planId Failed plan identifier.

### Function: `_communityTime`

```solidity
function _communityTime() private view returns (uint64);
```

@notice Calculates the pause-adjusted Community clock.
 @dev Every module receives this value rather than `block.timestamp`; a
      pause therefore freezes voting, validation, proof, and review time.
 @return Community timestamp, frozen at `archivedAt` after archive.

### Function: `_validateConfig`

```solidity
function _validateConfig(CommunityTypes.CommunityConfig memory config_, ICommunityTreasury treasury_, address creator_) private pure;
```

@notice Validates immutable configuration before any module is deployed.
 @dev Bounds ensure every successful vote can create an executable plan,
      a reviewer window is meaningful, and local quorums are achievable.
 @param config_ Candidate immutable Community configuration.
 @param treasury_ Factory-reserved Treasury paired with this Hub.
 @param creator_ Factory-recorded Community creator.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error CommunityArchiveBlocked(uint256 pendingValidationProposals, uint256 activeBinaryProposals, uint256 activeSlateRounds, uint256 unresolvedMemberProposals)`
- `error CommunityIsArchived()`
- `error CommunityIsPaused()`
- `error CommunityNotActive()`
- `error InvalidAdminActionParameters()`
- `error InvalidCommunityConfig(string field)`
- `error NotCommunityAdmin(address account)`
- `error NotCommunityHub(address caller)`
- `error NotCommunityMember(address account)`
- `error NotCommunityValidator(address account)`
- `error ReentrancyGuardReentrantCall()`
- `error ValidatorNotEligible(address account, uint256 points, uint256 required)`
- `error ValidatorSetLocked()`
- `error ZeroAddress(string paramName)`
- `event AdminActionApproved(uint256 indexed requestId, address indexed admin)`
- `event AdminActionCancelled(uint256 indexed requestId, address indexed proposer)`
- `event AdminActionExecuted(uint256 indexed requestId, uint8 action, address indexed executor)`
- `event AdminActionRequested(uint256 indexed requestId, uint8 action, address indexed proposer, address indexed target, uint256 value, uint256 expiresAt)`
- `event AdminAdded(address indexed admin)`
- `event AdminRemoved(address indexed admin)`
- `event BinaryProposalSettled(uint256 indexed proposalId, bool accepted)`
- `event BinaryVoteCast(uint256 indexed proposalId, address indexed voter, uint8 choice, uint256 amount)`
- `event BinaryVotingOpened(uint256 indexed proposalId, uint256 votingDeadline)`
- `event CommunityArchived(uint256 archivedAt)`
- `event CommunityStatusChanged(uint8 newStatus)`
- `event MemberJoined(address indexed member, uint256 stake)`
- `event MembershipExitRequested(address indexed member, uint256 availableAt)`
- `event MembershipExited(address indexed member, uint256 returnedStake)`
- `event ProposalCreated(uint256 indexed proposalId, address indexed creator, uint8 origin)`
- `event ProposalPointAwarded(uint256 indexed proposalId, address indexed member, uint256 totalPoints)`
- `event ProposalValidationFinalized(uint256 indexed proposalId, bool approved)`
- `event SlateRoundCreated(uint256 indexed roundId, uint8 origin, uint256 votingDeadline)`
- `event SlateRoundSettled(uint256 indexed roundId, uint256 indexed winningProposalId, uint256 winningVotes, uint256 totalVotes)`
- `event SlateRoundVoteCast(uint256 indexed roundId, uint256 indexed proposalId, address indexed voter, uint256 amount)`
- `event ValidatorAdded(address indexed validator)`
- `event ValidatorDecisionCast(uint256 indexed proposalId, address indexed validator, bool approved)`
- `event ValidatorEligibilityReached(address indexed member, uint256 totalPoints)`
- `event ValidatorRemoved(address indexed validator)`
- `event ValidatorRewardEpochFinalized(uint256 indexed epochId, uint256 activeValidatorCount)`
- `event ValidatorRewardEpochRolled(uint256 indexed epochId, uint256 startTime, uint256 endTime)`
