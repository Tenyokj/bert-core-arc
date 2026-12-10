# VotingSystemUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../DAO/VotingSystemUpgradeable.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `c41caa740014dcf34932bdb6063a4ae414dc3ae3244a78cda41ddcd5a7b6afed`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/utils/PausableUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [interfaces/IVotingSystem.sol](../interfaces/IVotingSystem.md)
- [interfaces/IFundingPool.sol](../interfaces/IFundingPool.md)
- [interfaces/IIdeaRegistry.sol](../interfaces/IIdeaRegistry.md)
- [interfaces/IReputationSystem.sol](../interfaces/IReputationSystem.md)
- [interfaces/IVoterProgression.sol](../interfaces/IVoterProgression.md)
- [interfaces/IHumanVerifier.sol](../interfaces/IHumanVerifier.md)
- [extensions/Roles/RolesAwareUpgradeable.sol](../extensions/Roles/RolesAwareUpgradeable.md)
- [utils/IdeaStatus.sol](../utils/IdeaStatus.md)
- [utils/Errors.sol](../utils/Errors.md)

## VotingSystemUpgradeable

Kind: **contract**. Inherits: `Initializable`, `ReentrancyGuardUpgradeable`, `PausableUpgradeable`, `RolesAwareUpgradeable`, `IVotingSystem`.

@title VotingSystem
 @notice Manages voting rounds for idea selection within the protocol
 @dev Handles USDC-committed voting, round management, and winner determination
 @dev Pausable, Upgradeable
 
 @custom:version 1.3.1

### State: `fundingPool`

```solidity
IFundingPool public fundingPool
```

@notice FundingPool contract interface

### State: `ideaRegistry`

```solidity
IIdeaRegistry public ideaRegistry
```

@notice IdeaRegistry contract interface

### State: `reputationSystem`

```solidity
IReputationSystem public reputationSystem
```

@notice ReputationSystem contract interface

### State: `voterProgression`

```solidity
IVoterProgression public voterProgression
```

@notice VoterProgression contract interface

### State: `IDEAS_PER_ROUND`

```solidity
uint256 public IDEAS_PER_ROUND
```

@notice Minimum quantity of ideas required to start a Voting Round

### State: `VOTING_DURATION`

```solidity
uint256 public VOTING_DURATION
```

@notice Default voting duration in seconds (14 days)

### State: `lastRoundEnd`

```solidity
uint256 public lastRoundEnd
```

@notice Timestamp when the last round ended

### State: `lastUsedIdeaId`

```solidity
uint256 public lastUsedIdeaId
```

@notice Last used idea ID in voting rounds

### State: `currentRoundId`

```solidity
uint256 public currentRoundId
```

@notice Current round ID counter

### State: `minStake`

```solidity
uint256 public minStake
```

@notice Minimum USDC commitment required to vote (in token minor units)

### Struct: `VotingRound`

```solidity
struct VotingRound {
        uint256 id;
        uint256[] ideaIds;
        uint256 startTime;
        uint256 endTime;
        bool active;
        bool ended;
        uint256 totalVotes;
        uint256 winningIdeaId;
        uint256 winningVotes;
        mapping(uint256 => uint256) ideaVotes;         
        mapping(address => bool) hasVoted;            
        mapping(uint256 => bool) isIdeaInRound;
        mapping(uint256 => address[]) votersForIdea;        
    }
```

@notice Voting round data structure
 @dev Uses nested mappings for efficient vote tracking
 @param id Round identifier
 @param ideaIds Array of idea IDs included in the round
 @param startTime Round start timestamp
 @param endTime Round end timestamp
 @param active Whether the round is currently active
 @param ended Whether the round has ended
 @param totalVotes Total votes cast in the round
 @param winningIdeaId ID of the winning idea
 @param winningVotes Total votes received by the winning idea
 @param ideaVotes Mapping of votes per idea: ideaId → vote amount
 @param hasVoted Mapping tracking which addresses have voted: voter → voted status
 @param isIdeaInRound Mapping tracking which ideas are in the round: ideaId → inclusion status
 @param votersForIdea Mapping of voters per idea: ideaId → array of voter addresses

### State: `votingRounds`

```solidity
mapping(uint256 => VotingRound) private votingRounds
```

@dev Mapping from round ID to VotingRound struct

### State: `humanVerifier`

```solidity
IHumanVerifier public humanVerifier
```

@notice Optional verifier contract used to gate voting to verified-human wallets
 @dev Declared after legacy voting storage to preserve upgrade compatibility

### State: `humanOnlyVoting`

```solidity
bool public humanOnlyVoting
```

@notice Whether voting is restricted to verified-human wallets
 @dev Declared after legacy voting storage to preserve upgrade compatibility

### State: `maxVoteAmount`

```solidity
uint256 public maxVoteAmount
```

@notice Maximum amount a single wallet can commit in one vote (0 disables the cap)
 @dev Declared after legacy voting storage to preserve upgrade compatibility

### State: `winningParticipationClaimed`

```solidity
mapping(uint256 => mapping(address => bool)) public winningParticipationClaimed
```

@notice Tracks whether a winning pledger has claimed progression for a round.
 @dev Appended storage; progression is claimed individually to keep round settlement bounded.

### State: `backerMilestonesEnabled`

```solidity
bool public backerMilestonesEnabled
```

@notice Whether future funding rounds should use the V2.3 backer-governed grant lifecycle.
 @dev Existing rounds snapshot this setting in `backerMilestonesByRound` when they start.

### State: `backerMilestonesByRound`

```solidity
mapping(uint256 => bool) public backerMilestonesByRound
```

@notice Immutable V2.3 lifecycle selection for each funding round.

### State: `backerHumanVerifierByRound`

```solidity
mapping(uint256 => IHumanVerifier) public backerHumanVerifierByRound
```

@notice Human verifier fixed when a V2.3 round starts.
 @dev A later admin configuration change must not weaken an in-flight
      backer-governed round after pledges have begun.

### State: `legacyFundingQueueSkipped`

```solidity
bool public legacyFundingQueueSkipped
```

@notice Prevents any second movement of the queue cursor during the pre-V2.3 migration.

### Modifier: `roundExists`

```solidity
modifier roundExists(uint256 roundId);
```

@notice Verifies a voting round exists
 @param roundId ID to check for existence
 @custom:requires Voting round with given ID must exist

### Modifier: `canEndRound`

```solidity
modifier canEndRound(uint256 roundId);
```

@notice Verifies that a round can be ended (time has expired)
 @param roundId ID of the round to check
 @custom:requires Current time must be past round end time

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize(
        address _fundingPool, 
        address _ideaRegistry, 
        address _reputationSystem,
        address _voterProgression,
        address _rolesRegistry
    ) public initializer;
```

@notice Initializes the VotingSystem contract
 @dev Sets up all external contract dependencies
 @param _fundingPool Address of the FundingPool contract
 @param _ideaRegistry Address of the IdeaRegistry contract
 @param _reputationSystem Address of the ReputationSystem contract
 @param _voterProgression Address of the VoterProgression contract
 @param _rolesRegistry Address of the RolesRegistry contract
 @custom:emits VotingSystemInitialized
 @custom:requires All addresses must be non-zero

### Function: `startFundingRound`

```solidity
function startFundingRound()
        external 
        nonReentrant  
        whenNotPaused;
```

@notice Starts the next stake-backed funding round (anyone can call).
 @dev Selects exactly `IDEAS_PER_ROUND` pending funding proposals from the queue.
 @custom:emits VotingRoundStarted
 @custom:requires Enough new ideas must be available (≥ IDEAS_PER_ROUND)
 @custom:reentrancy protected

### Function: `skipRetiredLegacyFundingQueue`

```solidity
function skipRetiredLegacyFundingQueue() external onlyAdmin whenPaused;
```

@notice Advances the round cursor past the one retired pre-V2.3 queue.
 @dev This is only possible before the first round while voting is paused. Future pending
      proposals remain strictly sequential and cannot be skipped by an administrator.

### Function: `vote`

```solidity
function vote(
        uint256 roundId,
        uint256 ideaId,
        uint256 amount
    ) external 
      nonReentrant 
      roundExists(roundId) 
      whenNotPaused;
```

@notice Casts votes for an idea in a specific round
 @dev Transfers USDC from voter to funding pool as voting weight
 @param roundId Voting round identifier
 @param ideaId Idea to vote for
 @param amount Amount of USDC to commit as votes
 @custom:emits VoteCast
 @custom:requires Round id must be > 0 
 @custom:requires Idea must exists
 @custom:requires Cannot vote for own idea
 @custom:requires Round must exist and be active
 @custom:requires Voting must be within round time window
 @custom:requires Voter hasn't voted in this round
 @custom:requires Amount must be ≥ minStake
 @custom:requires Idea must be included in the round
 @custom:reentrancy protected

### Function: `endVotingRound`

```solidity
function endVotingRound(uint256 roundId)
        external
        nonReentrant
        roundExists(roundId)
        canEndRound(roundId)
        returns (uint256 winningIdeaId);
```

@notice Ends a voting round and determines winner (callable by anyone)
 @dev Identifies idea with highest votes, updates statuses, and handles rewards
 @param roundId Voting round to end
 @return winningIdeaId ID of the winning idea (0 if no votes)
 @custom:emits VotingRoundEnded
 @custom:requires Round must exist and be active
 @custom:requires Round must not already be ended
 @custom:requires Current time must be past round end time

### Function: `claimWinningParticipation`

```solidity
function claimWinningParticipation(uint256 roundId)
        external
        nonReentrant
        whenNotPaused
        roundExists(roundId);
```

@notice Claims one progression credit for a pledge on a completed round's winning idea.
 @dev The FundingPool pledge ledger is the source of truth, so losing pledges and
      duplicate claims cannot receive progression. This keeps endVotingRound bounded
      regardless of the number of winning pledgers.
 @param roundId Completed funding round identifier

### Function: `_settleFundingRound`

```solidity
function _settleFundingRound(uint256 roundId, uint256 winningIdeaId) internal;
```

@dev Normalizes FundingPool settlement failures for both winner and no-winner paths.

### Function: `getRoundResults`

```solidity
function getRoundResults(uint256 roundId)
        external
        view
        roundExists(roundId)
        returns (uint256 winningIdeaId, uint256 totalVotes);
```

@notice Retrieves voting results for a completed round
 @param roundId Voting round to query
 @return winningIdeaId ID of the winning idea
 @return totalVotes Total votes cast in the round
 @custom:requires Round must exist
 @custom:requires Round must be ended

### Function: `getRoundWinner`

```solidity
function getRoundWinner(uint256 roundId)
        external
        view 
        roundExists(roundId)
        returns(uint256 winningIdeaId, uint256 winningVotes);
```

@notice Gets the winner and winning votes for a completed round
 @param roundId Voting round to query
 @return winningIdeaId ID of the winning idea
 @return winningVotes Votes received by the winning idea
 @custom:requires Round must exist
 @custom:requires Round must be ended

### Function: `getVotesForIdea`

```solidity
function getVotesForIdea(uint256 roundId, uint256 ideaId)
        external
        view
        roundExists(roundId)
        returns (uint256);
```

@notice Returns votes received by a specific idea in a round
 @param roundId Voting round identifier
 @param ideaId Idea to query votes for
 @return votes Amount of votes received
 @custom:requires Round must exist

### Function: `getRoundInfo`

```solidity
function getRoundInfo(uint256 roundId)
        external
        view
        roundExists(roundId)
        returns (
            uint256 id,
            uint256[] memory ideaIds,
            uint256 startTime,
            uint256 endTime,
            bool active,
            bool ended,
            uint256 totalVotes,
            uint256 winningIdeaId,
            uint256 winningVotes
        );
```

@notice Returns comprehensive round information
 @param roundId Voting round to query
 @return id Round identifier
 @return ideaIds Array of included idea IDs
 @return startTime Round start timestamp
 @return endTime Round end timestamp
 @return active Whether round is currently active
 @return ended Whether round has ended
 @return totalVotes Total votes cast
 @return winningIdeaId ID of winning idea (if ended)
 @return winningVotes Votes received by winner (if ended)
 @custom:requires Round must exist

### Function: `hasVoted`

```solidity
function hasVoted(uint256 roundId, address voter) 
        external 
        view 
        roundExists(roundId) 
        returns (bool);
```

@notice Checks if an address has voted in a specific round
 @param roundId Voting round identifier
 @param voter Address to check
 @return bool True if the address has voted in the round
 @custom:requires Round must exist

### Function: `getVotersForIdea`

```solidity
function getVotersForIdea(uint256 roundId, uint256 ideaId)
        external
        view
        roundExists(roundId)
        returns (address[] memory);
```

@notice Gets all voters for a specific idea in a round
 @param roundId Voting round identifier
 @param ideaId Idea to query
 @return voters Array of voter addresses
 @custom:requires Round must exist

### Function: `isBackerMilestoneRound`

```solidity
function isBackerMilestoneRound(uint256 roundId)
        external
        view
        roundExists(roundId)
        returns (bool);
```

@notice Returns whether a round was started with V2.3 backer-governed milestones.

### Function: `canStartNewRound`

```solidity
function canStartNewRound() 
        external 
        view 
        returns (
            bool canStart, 
            string memory reason
        );
```

@notice Checks if a round can be started (enough ideas)
 @return canStart True if a new round can be started
 @return reason Human-readable reason if cannot start

### Function: `setFundingPool`

```solidity
function setFundingPool(address _newPool) external onlyAdmin;
```

@notice Updates the funding pool contract address
 @dev Can only be called by the contract admin
 @param _newPool New FundingPool contract address
 @custom:emits FundingPoolUpdated
 @custom:requires Only admin can call
 @custom:requires _newPool cannot be zero address

### Function: `setIdeaRegistry`

```solidity
function setIdeaRegistry(address _newRegistry) external onlyAdmin;
```

@notice Updates the idea registry contract address
 @dev Can only be called by the contract admin
 @param _newRegistry New IdeaRegistry contract address
 @custom:emits IdeaRegistryUpdated
 @custom:requires Only admin can call
 @custom:requires _newRegistry cannot be zero address

### Function: `setReputationSystem`

```solidity
function setReputationSystem(address _newReputationSystem) external onlyAdmin;
```

@notice Updates the reputation system contract address
 @dev Can only be called by the contract admin
 @param _newReputationSystem New ReputationSystem contract address
 @custom:requires Only admin can call
 @custom:requires _newReputationSystem cannot be zero address

### Function: `setVoterProgression`

```solidity
function setVoterProgression(address _newVoterProgression) external onlyAdmin;
```

@notice Updates the voter progression contract address
 @dev Can only be called by the contract admin
 @param _newVoterProgression New VoterProgression contract address
 @custom:requires Only admin can call
 @custom:requires _newVoterProgression cannot be zero address

### Function: `setVotingDuration`

```solidity
function setVotingDuration(uint256 _duration) external onlyAdmin;
```

@notice Updates the default voting duration
 @dev Can only be called by the contract admin
 @param _duration New voting duration in seconds
 @custom:emits VotingDurationUpdated
 @custom:requires Only admin can call

### Function: `setMinStake`

```solidity
function setMinStake(uint256 _minStake) external onlyAdmin;
```

@notice Updates the minimum stake required to vote
 @dev Can only be called by the contract admin
 @param _minStake New minimum stake amount (in token units)
 @custom:emits MinStakeUpdated
 @custom:requires Only admin can call

### Function: `setHumanVerifier`

```solidity
function setHumanVerifier(address _newHumanVerifier) external onlyAdmin;
```

@notice Updates the human verifier contract used for verified-human gating
 @dev Can only be called by the contract admin
 @param _newHumanVerifier New human verifier contract address
 @custom:emits HumanVerifierUpdated
 @custom:requires Only admin can call
 @custom:requires _newHumanVerifier cannot be zero address

### Function: `setHumanOnlyVoting`

```solidity
function setHumanOnlyVoting(bool enabled) external onlyAdmin;
```

@notice Toggles verified-human voting enforcement
 @dev Can only be called by the contract admin
 @param enabled Whether voting should require a verified-human wallet
 @custom:emits HumanOnlyVotingUpdated
 @custom:requires Only admin can call

### Function: `setMaxVoteAmount`

```solidity
function setMaxVoteAmount(uint256 _maxVoteAmount) external onlyAdmin;
```

@notice Updates the maximum amount allowed for a single vote
 @dev Can only be called by the contract admin
 @param _maxVoteAmount New cap for one vote; 0 disables the cap
 @custom:emits MaxVoteAmountUpdated
 @custom:requires Only admin can call

### Function: `setBackerMilestonesEnabled`

```solidity
function setBackerMilestonesEnabled(bool enabled) external onlyAdmin;
```

@notice Selects the V2.3 backer-governed grant lifecycle for subsequently started rounds.
 @dev A running round retains its stored mode, so this cannot alter rules mid-round.

### Function: `setIdeaPerRound`

```solidity
function setIdeaPerRound(uint256 quantity) external onlyAdmin;
```

@notice Updates the minimum ideas per round required to start a voting round
 @dev Can only be called by the contract admin
 @param quantity New number of ideas per round
 @custom:emits IdeasPerRoundUpdated
 @custom:requires Only admin can call

### Function: `pause`

```solidity
function pause() external onlyAdmin;
```

@notice Emergency pause the voting system
 @dev Only admin can pause. Stops all critical operations.
 @custom:requires Only admin can call

### Function: `unpause`

```solidity
function unpause() external onlyAdmin;
```

@notice Unpause the voting system
 @dev Only admin can unpause. Resumes normal operations.
 @custom:requires Only admin can call

### Function: `isPaused`

```solidity
function isPaused() external view returns (bool);
```

@notice Check if contract is paused
 @return bool True if contract is paused

### State: `__gap`

```solidity
uint256[42] private __gap
```

@notice Storage gap for future upgrades
 @dev Reserved storage space to allow for new variables in upgrades
 @dev Prevents storage collisions when adding new state variables
 
 @custom:upgrade-safety Always include 50 slots gap in upgradeable contracts
 @custom:warning Do not remove or reduce this gap in future versions

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error ActiveFundingRound(uint256 roundId)`
- `error AlreadyVoted(address voter, uint256 roundId)`
- `error CannotVoteForOwnIdea(address voter, uint256 ideaId)`
- `error DuplicateIdea(uint256 roundId, uint256 ideaId)`
- `error EnforcedPause()`
- `error ExpectedPause()`
- `error ExternalCallFailed(string contractName, string functionName)`
- `error FundingRoundStateInvalid(uint256 roundId)`
- `error HumanVerificationRequired(address voter)`
- `error HumanVerifierNotConfigured()`
- `error IdeaNotInRound(uint256 roundId, uint256 ideaId)`
- `error IdeaNotPending(uint256 ideaId, uint8 actualStatus)`
- `error InsufficientStake(uint256 amount, uint256 minStake)`
- `error InvalidId(string idType)`
- `error InvalidInitialization()`
- `error InvalidMinimumFunding(uint256 ideaId, uint256 minimumNetFunding)`
- `error InvalidParameter(string paramName, string reason)`
- `error LegacyQueueAlreadyProcessed()`
- `error LegacyQueueMigrationUnavailable()`
- `error LegacyQueueNotRetired()`
- `error MilestonePlanMissing(uint256 ideaId)`
- `error NotAdmin()`
- `error NotEnoughIdeas(uint256 available, uint256 required)`
- `error NotInVotingWindow(uint256 startTime, uint256 endTime, uint256 currentTime)`
- `error NotInitializing()`
- `error ReentrancyGuardReentrantCall()`
- `error RoundAlreadyEnded(uint256 roundId)`
- `error RoundDoesNotExist(uint256 roundId)`
- `error RoundNotActive(uint256 roundId)`
- `error RoundNotEnded(uint256 roundId)`
- `error VoteAmountCapExceeded(uint256 amount, uint256 maxAllowed)`
- `error WinningParticipationAlreadyClaimed(uint256 roundId, address voter)`
- `error WinningParticipationUnavailable(uint256 roundId, address voter)`
- `error ZeroAddress(string paramName)`
- `event BackerMilestonesEnabledUpdated(bool enabled)`
- `event FundingPoolUpdated(address newFundingPool)`
- `event HumanOnlyVotingUpdated(bool enabled)`
- `event HumanVerifierUpdated(address newHumanVerifier)`
- `event IdeaRegistryUpdated(address newIdeaRegistry)`
- `event IdeasPerRoundUpdated(uint256 newQuantity)`
- `event Initialized(uint64 version)`
- `event LegacyFundingQueueSkipped(uint256 indexed lastRetiredIdeaId)`
- `event MaxVoteAmountUpdated(uint256 newMaxVoteAmount)`
- `event MinStakeUpdated(uint256 newMinStake)`
- `event Paused(address account)`
- `event ReputationSystemUpdated(address newReputationSystem)`
- `event Unpaused(address account)`
- `event VoteCast(address indexed voter, uint256 indexed roundId, uint256 indexed ideaId, uint256 amount)`
- `event VoterProgressionUpdated(address newVoterProgression)`
- `event VotingDurationUpdated(uint256 newDuration)`
- `event VotingRoundEnded(uint256 indexed roundId, uint256 winningIdeaId, uint256 winningVotes)`
- `event VotingRoundStarted(uint256 indexed roundId, uint256[] ideaIds, uint256 startTime, uint256 endTime)`
- `event VotingSystemInitialized(address sender)`
- `event WinningParticipationClaimed(uint256 indexed roundId, address indexed voter)`
