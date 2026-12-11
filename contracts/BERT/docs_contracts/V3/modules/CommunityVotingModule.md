# CommunityVotingModule

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/modules/CommunityVotingModule.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `a34373a4fe6fec0093dc51474962f002a21d09d96615361bc22573cbeb657f1b`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityMembershipModule.sol](../interfaces/ICommunityMembershipModule.md)
- [V3/interfaces/ICommunityProposalModule.sol](../interfaces/ICommunityProposalModule.md)
- [V3/interfaces/ICommunityWinnerSnapshot.sol](../interfaces/ICommunityWinnerSnapshot.md)
- [V3/interfaces/ICommunityMilestoneManager.sol](../interfaces/ICommunityMilestoneManager.md)
- [V3/interfaces/ICommunityVotingModule.sol](../interfaces/ICommunityVotingModule.md)
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)
- [utils/Errors.sol](../../V2/utils/Errors.md)
- [V3/utils/CommunityErrors.sol](../utils/CommunityErrors.md)

## CommunityVotingModule

Kind: **contract**. Inherits: `ICommunityVotingModule`, `ReentrancyGuard`.

@title CommunityVotingModule
 @notice Owns V3.1 binary and slate vote state, settlement, and winner snapshots.
 @dev The Hub supplies the original actor and community-clock timestamp. This
      module rechecks roles, membership, proposal state, stake limits, and
      deadlines itself, so a facade cannot bypass governance invariants.
 @custom:version 1.0.1

### State: `MAX_SLATE_PROPOSALS_PER_ROUND`

```solidity
uint256 public constant MAX_SLATE_PROPOSALS_PER_ROUND = 30
```

@notice Maximum number of proposals in one slate round, keeping settlement bounded.

### State: `MAX_VOTE_STAKE_USDC`

```solidity
uint256 public constant MAX_VOTE_STAKE_USDC = 10_000 * 1e6
```

@notice Maximum USDC minor-unit commitment permitted from one wallet in one vote.

### State: `BPS_DENOMINATOR`

```solidity
uint256 private constant BPS_DENOMINATOR = 10_000
```

@dev Denominator for basis-point configuration and calculations.

### State: `hub`

```solidity
address public immutable hub
```

@notice Hub that exclusively routes mutating voting operations.

### State: `treasury`

```solidity
ICommunityTreasury public immutable treasury
```

@notice Treasury that locks and settles all binary/slate vote escrow.

### State: `membership`

```solidity
ICommunityMembershipModule public immutable membership
```

@notice Membership module used for member/role/exit checks.

### State: `proposals`

```solidity
ICommunityProposalModule public immutable proposals
```

@notice Proposal module used to validate and persist proposal transitions.

### State: `voteMinStakeUSDC`

```solidity
uint256 public immutable voteMinStakeUSDC
```

@notice Minimum USDC vote amount for either voting lane.

### State: `binaryVotingDuration`

```solidity
uint256 public immutable binaryVotingDuration
```

@notice Fixed Community-clock duration for binary voting.

### State: `roundVotingDuration`

```solidity
uint256 public immutable roundVotingDuration
```

@notice Fixed Community-clock duration for slate rounds.

### State: `binaryRejectionFeeBps`

```solidity
uint256 public immutable binaryRejectionFeeBps
```

@notice Maximum-10% disclosed fee applied only to NO-side refunds.

### State: `validatorRewardShareBps`

```solidity
uint256 public immutable validatorRewardShareBps
```

@notice Member-origin successful-vote share reserved for validator reward epochs.

### State: `winnerSnapshot`

```solidity
ICommunityWinnerSnapshot public winnerSnapshot
```

@notice Sealed winner-support snapshot module, configured exactly once.

### State: `milestoneManager`

```solidity
ICommunityMilestoneManager public milestoneManager
```

@notice Execution-plan manager, configured exactly once.

### State: `roundCount`

```solidity
uint256 public roundCount
```

@notice Monotonic slate-round identifier.

### State: `activeBinaryProposalCount`

```solidity
uint256 public activeBinaryProposalCount
```

@notice Number of currently open binary proposal votes; blocks archive.

### State: `activeSlateRoundCount`

```solidity
uint256 public activeSlateRoundCount
```

@notice Number of currently open slate rounds; blocks archive.

### State: `binaryChoice`

```solidity
mapping(uint256 proposalId => mapping(address voter => CommunityTypes.VoteChoice choice)) private binaryChoice
```

@dev Binary direction by proposal and voter; prevents duplicate binary votes.

### State: `binaryStake`

```solidity
mapping(uint256 proposalId => mapping(address voter => uint256 stake)) private binaryStake
```

@dev Binary escrow weight by proposal and voter.

### State: `binaryVoteLockCleared`

```solidity
mapping(uint256 proposalId => mapping(address voter => bool cleared)) private binaryVoteLockCleared
```

@dev Marks a settled binary vote lock as explicitly cleared.

### State: `binaryVoterCount`

```solidity
mapping(uint256 proposalId => uint256 count) public binaryVoterCount
```

@notice Number of wallets that voted in each binary proposal.

### State: `rounds`

```solidity
mapping(uint256 roundId => CommunityTypes.CommunityRound round) private rounds
```

@dev Full slate-round records by monotonic round ID.

### State: `proposalIdsByRound`

```solidity
mapping(uint256 roundId => uint256[] proposalIds) private proposalIdsByRound
```

@dev Deterministic proposal order for each slate round and tie-breaking.

### State: `proposalIncludedInRound`

```solidity
mapping(uint256 roundId => mapping(uint256 proposalId => bool included)) public proposalIncludedInRound
```

@notice Whether a proposal is included in one specific slate round.

### State: `selectedProposal`

```solidity
mapping(uint256 roundId => mapping(address voter => uint256 proposalId)) private selectedProposal
```

@dev One selected proposal per voter per slate round.

### State: `roundStake`

```solidity
mapping(uint256 roundId => mapping(address voter => uint256 stake)) private roundStake
```

@dev Slate escrow weight by round and voter.

### State: `roundVoteLockCleared`

```solidity
mapping(uint256 roundId => mapping(address voter => bool cleared)) private roundVoteLockCleared
```

@dev Marks a settled slate vote lock as explicitly cleared.

### State: `roundVoterCount`

```solidity
mapping(uint256 roundId => uint256 count) public roundVoterCount
```

@notice Number of wallets that voted in each slate round.

### State: `unresolvedVoteLocks`

```solidity
mapping(address member => uint256 count) private unresolvedVoteLocks
```

@dev Number of vote locks still preventing each member's exit.

### Event: `MilestoneModulesConfigured`

```solidity
event MilestoneModulesConfigured(address indexed winnerSnapshot, address indexed milestoneManager);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `BinaryVotingOpened`

```solidity
event BinaryVotingOpened(uint256 indexed proposalId, uint256 votingDeadline);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `BinaryVoteCast`

```solidity
event BinaryVoteCast(uint256 indexed proposalId, address indexed voter, CommunityTypes.VoteChoice choice, uint256 amount);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `BinaryProposalSettled`

```solidity
event BinaryProposalSettled(uint256 indexed proposalId, bool accepted, uint256 executionBudget);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `SlateRoundCreated`

```solidity
event SlateRoundCreated(uint256 indexed roundId, CommunityTypes.ProposalOrigin origin, uint256 votingDeadline);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `SlateRoundVoteCast`

```solidity
event SlateRoundVoteCast(uint256 indexed roundId, uint256 indexed proposalId, address indexed voter, uint256 amount);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `SlateRoundSettled`

```solidity
event SlateRoundSettled(uint256 indexed roundId, uint256 indexed winner, uint256 winningVotes, uint256 executionBudget);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `VoteLockReleased`

```solidity
event VoteLockReleased(address indexed member, uint256 indexed scopeId, bool slateRound);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Modifier: `onlyHub`

```solidity
modifier onlyHub();
```

@notice Restricts every mutating operation to the immutable Hub.

### Function: `constructor`

```solidity
constructor(
        address hub_,
        ICommunityTreasury treasury_,
        ICommunityMembershipModule membership_,
        ICommunityProposalModule proposals_,
        uint256 voteMinStakeUSDC_,
        uint256 binaryVotingDuration_,
        uint256 roundVotingDuration_,
        uint256 binaryRejectionFeeBps_,
        uint256 validatorRewardShareBps_
    );
```

@notice Creates a Community's isolated binary/slate voting engine.
 @param hub_ Hub that forwards all actor and Community-clock values.
 @param treasury_ Treasury that locks and settles USDC vote escrow.
 @param membership_ Membership module used for eligibility and exit checks.
 @param proposals_ Proposal module used for all lifecycle transitions.
 @param voteMinStakeUSDC_ Minimum USDC commitment accepted in one vote.
 @param binaryVotingDuration_ Community-clock duration of binary votes.
 @param roundVotingDuration_ Community-clock duration of slate rounds.
 @param binaryRejectionFeeBps_ NO-side refund fee in basis points, capped at 10%.
 @param validatorRewardShareBps_ Member-origin success share for validator epochs.

### Function: `setMilestoneModules`

```solidity
function setMilestoneModules(ICommunityWinnerSnapshot winnerSnapshot_, ICommunityMilestoneManager milestoneManager_)
        external
        onlyHub;
```

@notice Binds plan dependencies exactly once after all modules are deployed.
 @param winnerSnapshot_ Module that seals winning supporter weight.
 @param milestoneManager_ Module that reserves and releases execution plans.

### Function: `getBinaryVote`

```solidity
function getBinaryVote(uint256 proposalId, address voter)
        external
        view
        returns (CommunityTypes.VoteChoice choice, uint256 stake);
```

@notice Returns one binary vote. @param proposalId Binary proposal identifier. @param voter Voter address. @return choice Recorded direction. @return stake Escrowed USDC amount.

### Function: `getSlateVote`

```solidity
function getSlateVote(uint256 roundId, address voter) external view returns (uint256 proposalId, uint256 stake);
```

@notice Returns one slate vote. @param roundId Slate-round identifier. @param voter Voter address. @return proposalId Selected proposal or zero. @return stake Escrowed USDC amount.

### Function: `getRound`

```solidity
function getRound(uint256 roundId) external view returns (CommunityTypes.CommunityRound memory);
```

@notice Returns a complete slate-round record. @param roundId Round identifier. @return Round lifecycle and settlement data.

### Function: `getRoundProposalIds`

```solidity
function getRoundProposalIds(uint256 roundId) external view returns (uint256[] memory);
```

@notice Returns deterministic slate proposal order. @param roundId Round identifier. @return Ordered proposal IDs.

### Function: `hasExitBlockingObligation`

```solidity
function hasExitBlockingObligation(address member) external view returns (bool);
```

@notice Reports whether vote locks still block member exit. @param member Member address. @return True while any settled/active vote lock remains.

### Function: `openBinaryVoting`

```solidity
function openBinaryVoting(address actor, uint256 proposalId, uint64 communityTime) external onlyHub;
```

@notice Opens an approved binary proposal. @param actor Admin requesting open. @param proposalId Approved binary proposal. @param communityTime Current Community timestamp.

### Function: `castBinaryVote`

```solidity
function castBinaryVote(address voter, uint256 proposalId, CommunityTypes.VoteChoice choice, uint256 amount, uint64 communityTime)
        external
        onlyHub
        nonReentrant;
```

@notice Locks USDC and records a single binary YES/NO vote.
 @dev YES voters are recorded in the provisional winner snapshot. The
      snapshot is sealed only if YES wins at settlement.
 @param voter Active member casting the vote.
 @param proposalId Open binary proposal.
 @param choice YES or NO; None is invalid.
 @param amount USDC minor units committed to the selected direction.
 @param communityTime Current Community timestamp used for deadline enforcement.

### Function: `settleBinaryProposal`

```solidity
function settleBinaryProposal(uint256 proposalId, uint64 communityTime) external onlyHub nonReentrant;
```

@notice Settles an elapsed binary vote and starts a plan if YES wins.
 @dev YES escrow becomes execution capital. NO escrow routes to BERT's
      global reserve on a YES win; on NO/tie, eligible NO voters receive
      their disclosed pull refund through Treasury.
 @param proposalId Expired binary proposal.
 @param communityTime Current Community timestamp, which must reach deadline.

### Function: `createAdminSlateRound`

```solidity
function createAdminSlateRound(address actor, uint256[] calldata proposalIds, uint64 communityTime)
        external
        onlyHub
        returns (uint256);
```

@notice Creates an Admin-origin slate round. @param actor Admin creator. @param proposalIds Approved Admin slate proposals. @param communityTime Current Community timestamp. @return New round identifier.

### Function: `createMemberSlateRound`

```solidity
function createMemberSlateRound(address actor, uint256[] calldata proposalIds, uint64 communityTime)
        external
        onlyHub
        returns (uint256);
```

@notice Creates a Member-origin slate round. @param actor Admin creator. @param proposalIds Validator-approved Member slate proposals. @param communityTime Current Community timestamp. @return New round identifier.

### Function: `castSlateRoundVote`

```solidity
function castSlateRoundVote(address voter, uint256 roundId, uint256 proposalId, uint256 amount, uint64 communityTime)
        external
        onlyHub
        nonReentrant;
```

@notice Locks USDC and selects one proposal in an open slate round. @param voter Active member voter. @param roundId Open slate round. @param proposalId Included proposal selected by voter. @param amount USDC commitment. @param communityTime Current Community timestamp.

### Function: `settleSlateRound`

```solidity
function settleSlateRound(uint256 roundId, uint64 communityTime) external onlyHub nonReentrant;
```

@notice Settles an elapsed slate round, preserving deterministic first-ID tie-breaking.
 @dev The whole round's escrow becomes execution capital, while the
      winner snapshot contains only voters who selected the winner.
 @param roundId Expired slate round.
 @param communityTime Current Community timestamp, which must reach deadline.

### Function: `clearSettledBinaryVoteLock`

```solidity
function clearSettledBinaryVoteLock(address voter, uint256 proposalId) external onlyHub;
```

@notice Clears a settled binary vote lock after any reviewer duty has resolved. @param voter Voter whose lock is cleared. @param proposalId Settled binary proposal.

### Function: `clearSettledRoundVoteLock`

```solidity
function clearSettledRoundVoteLock(address voter, uint256 roundId) external onlyHub;
```

@notice Clears a settled slate vote lock after any reviewer duty has resolved. @param voter Voter whose lock is cleared. @param roundId Settled slate round.

### Function: `_createSlateRound`

```solidity
function _createSlateRound(CommunityTypes.ProposalOrigin origin, uint256[] calldata proposalIds, uint64 communityTime)
        private
        returns (uint256 roundId);
```

@dev Creates a bounded round, validates uniform origin/mode, and records deterministic proposal order.

### Function: `_executionBudget`

```solidity
function _executionBudget(uint256 grossStake, CommunityTypes.ProposalOrigin origin, uint256 rewardEpochId)
        private
        view
        returns (uint256);
```

@dev Deducts validator reward share only for a successful Member-origin proposal tied to an epoch.

### Function: `_requireReviewerLockReleased`

```solidity
function _requireReviewerLockReleased(uint256 proposalId, address voter) private view;
```

@dev Keeps winning supporters locked until completion or their failed-plan refund claim.

### Function: `_requireStake`

```solidity
function _requireStake(uint256 amount) private view;
```

@dev Enforces immutable per-Community minimum and protocol-wide maximum vote stake.

### Function: `_requireRound`

```solidity
function _requireRound(uint256 roundId) private view;
```

@dev Reverts unless `roundId` belongs to a created slate round.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error BinaryVoteAlreadyCast(uint256 proposalId, address voter)`
- `error CommunityRoundNotFound(uint256 roundId)`
- `error CommunityV31ModulesAlreadyConfigured()`
- `error InvalidCommunityConfig(string field)`
- `error InvalidProposalState(uint256 proposalId)`
- `error InvalidRoundProposal(uint256 proposalId)`
- `error InvalidVoteChoice()`
- `error MembershipExitBlocked(address account)`
- `error NotCommunityAdmin(address account)`
- `error NotCommunityHub(address caller)`
- `error NotCommunityMember(address account)`
- `error ProposalAlreadySettled(uint256 proposalId)`
- `error ProposalAuthorCannotVote(uint256 proposalId, address author)`
- `error ProposalNotSettled(uint256 proposalId)`
- `error ReentrancyGuardReentrantCall()`
- `error RejectionFeeTooHigh(uint256 feeBps, uint256 maxFeeBps)`
- `error RoundVoteAlreadyCast(uint256 roundId, address voter)`
- `error VoteAmountCapExceeded(uint256 amount, uint256 maxAllowed)`
- `error VoteLockAlreadyCleared(uint256 proposalId, address voter)`
- `error VoteLockNotFound(uint256 proposalId, address voter)`
- `error VoteStakeTooLow(uint256 supplied, uint256 required)`
- `error VotingNotOpen(uint256 proposalId)`
- `error VotingStillOpen(uint256 proposalId, uint256 availableAt)`
- `error VotingWindowClosed(uint256 proposalId)`
- `error ZeroAddress(string paramName)`
- `event BinaryProposalSettled(uint256 indexed proposalId, bool accepted, uint256 executionBudget)`
- `event BinaryVoteCast(uint256 indexed proposalId, address indexed voter, uint8 choice, uint256 amount)`
- `event BinaryVotingOpened(uint256 indexed proposalId, uint256 votingDeadline)`
- `event MilestoneModulesConfigured(address indexed winnerSnapshot, address indexed milestoneManager)`
- `event SlateRoundCreated(uint256 indexed roundId, uint8 origin, uint256 votingDeadline)`
- `event SlateRoundSettled(uint256 indexed roundId, uint256 indexed winner, uint256 winningVotes, uint256 executionBudget)`
- `event SlateRoundVoteCast(uint256 indexed roundId, uint256 indexed proposalId, address indexed voter, uint256 amount)`
- `event VoteLockReleased(address indexed member, uint256 indexed scopeId, bool slateRound)`
