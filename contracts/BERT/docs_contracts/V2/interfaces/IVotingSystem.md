# IVotingSystem

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IVotingSystem.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `f155eb4912052cac6b2911ea5377947809c8305169ff68a22736336295558661`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## IVotingSystem

Kind: **interface**.

@title IVotingSystem
 @notice Interface for VotingSystem contract that manages voting rounds for idea selection
 @dev Handles token-staked voting, round management, and winner determination

### Event: `VotingSystemInitialized`

```solidity
event VotingSystemInitialized(address sender);
```

@notice Emmited when contract was initialized
 @param sender Address who initialized the contract

### Event: `VotingRoundStarted`

```solidity
event VotingRoundStarted(
        uint256 indexed roundId,
        uint256[] ideaIds,
        uint256 startTime,
        uint256 endTime
    );
```

@notice Emitted when a new voting round starts
 @param roundId Unique identifier of the voting round
 @param ideaIds Array of idea IDs included in the round
 @param startTime Round start timestamp
 @param endTime Round end timestamp

### Event: `VoteCast`

```solidity
event VoteCast(
        address indexed voter,
        uint256 indexed roundId,
        uint256 indexed ideaId,
        uint256 amount
    );
```

@notice Emitted when a user casts votes
 @param voter Address of the voting user
 @param roundId Voting round identifier
 @param ideaId Idea receiving votes
 @param amount Amount of tokens staked as votes

### Event: `VotingRoundEnded`

```solidity
event VotingRoundEnded(
        uint256 indexed roundId,
        uint256 winningIdeaId,
        uint256 winningVotes
    );
```

@notice Emitted when a voting round ends
 @param roundId Unique identifier of the ended round
 @param winningIdeaId ID of the winning idea (0 if no votes)
 @param winningVotes Total votes received by the winner

### Event: `WinningParticipationClaimed`

```solidity
event WinningParticipationClaimed(uint256 indexed roundId, address indexed voter);
```

@notice Emitted when a winning pledger claims their progression credit.
 @param roundId Funding round that the pledger won
 @param voter Winning pledger who received the credit

### Event: `FundingPoolUpdated`

```solidity
event FundingPoolUpdated(address newFundingPool);
```

@notice Emitted when FundingPool address is updated
 @param newFundingPool New FundingPool contract address

### Event: `IdeaRegistryUpdated`

```solidity
event IdeaRegistryUpdated(address newIdeaRegistry);
```

@notice Emitted when IdeaRegistry address is updated
 @param newIdeaRegistry New IdeaRegistry contract address

### Event: `ReputationSystemUpdated`

```solidity
event ReputationSystemUpdated(address newReputationSystem);
```

@notice Emitted when IdeaRegistry address is updated
 @param newReputationSystem New ReputationSystem contract address

### Event: `VoterProgressionUpdated`

```solidity
event VoterProgressionUpdated(address newVoterProgression);
```

@notice Emitted when IdeaRegistry address is updated
 @param newVoterProgression New ReputationSystem contract address

### Event: `VotingDurationUpdated`

```solidity
event VotingDurationUpdated(uint256 newDuration);
```

@notice Emitted when voting duration is updated
 @param newDuration New voting duration in seconds

### Event: `MinStakeUpdated`

```solidity
event MinStakeUpdated(uint256 newMinStake);
```

@notice Emitted when minimum stake is updated
 @param newMinStake New minimum stake amount

### Event: `IdeasPerRoundUpdated`

```solidity
event IdeasPerRoundUpdated(uint256 newQuantity);
```

@notice Emitted when ideas per round is updated
 @param newQuantity New number of ideas per round

### Event: `HumanVerifierUpdated`

```solidity
event HumanVerifierUpdated(address newHumanVerifier);
```

@notice Emitted when the human verifier dependency is updated
 @param newHumanVerifier New human verifier contract address

### Event: `HumanOnlyVotingUpdated`

```solidity
event HumanOnlyVotingUpdated(bool enabled);
```

@notice Emitted when verified-human voting enforcement is toggled
 @param enabled Whether verified-human gating is required for voting

### Event: `MaxVoteAmountUpdated`

```solidity
event MaxVoteAmountUpdated(uint256 newMaxVoteAmount);
```

@notice Emitted when the single-vote cap is updated
 @param newMaxVoteAmount New maximum amount allowed per vote

### Event: `BackerMilestonesEnabledUpdated`

```solidity
event BackerMilestonesEnabledUpdated(bool enabled);
```

@notice Emitted when future funding rounds toggle backer-governed milestones.

### Event: `LegacyFundingQueueSkipped`

```solidity
event LegacyFundingQueueSkipped(uint256 indexed lastRetiredIdeaId);
```

@notice Emitted after the voting cursor is moved past the retired pre-V2.3 proposal range.

### Function: `startFundingRound`

```solidity
function startFundingRound() external;
```

@notice Starts the next funding round from the pending proposal queue.

### Function: `skipRetiredLegacyFundingQueue`

```solidity
function skipRetiredLegacyFundingQueue() external;
```

@notice One-time migration step that advances the cursor past retired pre-V2.3 proposals.

### Function: `vote`

```solidity
function vote(
        uint256 roundId,
        uint256 ideaId,
        uint256 amount
    ) external;
```

@notice Casts votes for an idea in a specific round
 @dev Transfers tokens from voter to funding pool as stake
 @param roundId Voting round identifier
 @param ideaId Idea to vote for
 @param amount Amount of tokens to stake as votes

### Function: `endVotingRound`

```solidity
function endVotingRound(uint256 roundId) external returns (uint256 winningIdeaId);
```

@notice Ends a voting round and determines winner (callable by anyone)
 @dev Identifies idea with highest votes, updates statuses, and handles rewards
 @param roundId Voting round to end
 @return winningIdeaId ID of the winning idea (0 if no votes)

### Function: `claimWinningParticipation`

```solidity
function claimWinningParticipation(uint256 roundId) external;
```

@notice Claims the progression credit for a pledge on the winning idea.
 @dev This replaces the unbounded voter loop that previously ran in endVotingRound.
 @param roundId Completed funding round identifier

### Function: `isBackerMilestoneRound`

```solidity
function isBackerMilestoneRound(uint256 roundId) external view returns (bool);
```

@notice Returns whether a round uses the V2.3 backer-governed grant lifecycle.

### Function: `getRoundResults`

```solidity
function getRoundResults(uint256 roundId) external view returns (uint256 winningIdeaId, uint256 totalVotes);
```

@notice Retrieves voting results for a completed round
 @param roundId Voting round to query
 @return winningIdeaId ID of the winning idea
 @return totalVotes Total votes cast in the round

### Function: `getRoundWinner`

```solidity
function getRoundWinner(uint256 roundId) external view returns(uint256 winningIdeaId, uint256 winningVotes);
```

@notice Gets the winner and winning votes for a completed round
 @param roundId Voting round to query
 @return winningIdeaId ID of the winning idea
 @return winningVotes Votes received by the winning idea

### Function: `getVotesForIdea`

```solidity
function getVotesForIdea(uint256 roundId, uint256 ideaId) external view returns (uint256 votes);
```

@notice Returns votes received by a specific idea in a round
 @param roundId Voting round identifier
 @param ideaId Idea to query votes for
 @return votes Amount of votes received
 @custom:requires Round must exist

### Function: `getRoundInfo`

```solidity
function getRoundInfo(uint256 roundId) external view returns (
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
function hasVoted(uint256 roundId, address voter) external view returns (bool);
```

@notice Checks if an address has voted in a specific round
 @param roundId Voting round identifier
 @param voter Address to check
 @return bool True if the address has voted in the round

### Function: `getVotersForIdea`

```solidity
function getVotersForIdea(uint256 roundId, uint256 ideaId) external view returns (address[] memory voters);
```

@notice Gets all voters for a specific idea in a round
 @param roundId Voting round identifier
 @param ideaId Idea to query
 @return voters Array of voter addresses

### Function: `canStartNewRound`

```solidity
function canStartNewRound() external view returns (bool canStart, string memory reason);
```

@notice Checks if a round can be started (cooldown passed and enough ideas)
 @return canStart True if a new round can be started
 @return reason Human-readable reason if cannot start

### Function: `setFundingPool`

```solidity
function setFundingPool(address _newPool) external;
```

@notice Updates the funding pool contract address
 @dev Can only be called by the contract owner
 @param _newPool New FundingPool contract address

### Function: `setIdeaRegistry`

```solidity
function setIdeaRegistry(address _newRegistry) external;
```

@notice Updates the idea registry contract address
 @dev Can only be called by the contract owner
 @param _newRegistry New IdeaRegistry contract address

### Function: `setReputationSystem`

```solidity
function setReputationSystem(address _newReputationSystem) external;
```

@notice Updates the reputation system contract address
 @dev Can only be called by the contract owner
 @param _newReputationSystem New ReputationSystem contract address

### Function: `setVoterProgression`

```solidity
function setVoterProgression(address _newVoterProgression) external;
```

@notice Updates the voter progression contract address
 @dev Can only be called by the contract owner
 @param _newVoterProgression New VoterProgression contract address

### Function: `setVotingDuration`

```solidity
function setVotingDuration(uint256 _duration) external;
```

@notice Updates the default voting duration
 @dev Can only be called by the contract owner
 @param _duration New voting duration in seconds

### Function: `setMinStake`

```solidity
function setMinStake(uint256 _minStake) external;
```

@notice Updates the minimum stake required to vote
 @dev Can only be called by the contract owner
 @param _minStake New minimum stake amount (in token units)

### Function: `setHumanVerifier`

```solidity
function setHumanVerifier(address _newHumanVerifier) external;
```

@notice Updates the external human verifier contract
 @param _newHumanVerifier New verifier contract address

### Function: `setHumanOnlyVoting`

```solidity
function setHumanOnlyVoting(bool enabled) external;
```

@notice Toggles verified-human voting enforcement
 @param enabled Whether voting should require a verified-human wallet

### Function: `setMaxVoteAmount`

```solidity
function setMaxVoteAmount(uint256 _maxVoteAmount) external;
```

@notice Updates the maximum amount allowed for a single vote
 @param _maxVoteAmount New per-vote cap (0 disables the cap)

### Function: `setBackerMilestonesEnabled`

```solidity
function setBackerMilestonesEnabled(bool enabled) external;
```

@notice Enables V2.3 backer-governed milestones for funding rounds started afterwards.
 @dev Such rounds require human-only voting at their start.

### Function: `setIdeaPerRound`

```solidity
function setIdeaPerRound(uint256 quantity) external;
```

@notice Updates the minimum ideas per round required to start a voting round
 @dev Can only be called by the contract owner
 @param quantity New number of ideas per round

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event BackerMilestonesEnabledUpdated(bool enabled)`
- `event FundingPoolUpdated(address newFundingPool)`
- `event HumanOnlyVotingUpdated(bool enabled)`
- `event HumanVerifierUpdated(address newHumanVerifier)`
- `event IdeaRegistryUpdated(address newIdeaRegistry)`
- `event IdeasPerRoundUpdated(uint256 newQuantity)`
- `event LegacyFundingQueueSkipped(uint256 indexed lastRetiredIdeaId)`
- `event MaxVoteAmountUpdated(uint256 newMaxVoteAmount)`
- `event MinStakeUpdated(uint256 newMinStake)`
- `event ReputationSystemUpdated(address newReputationSystem)`
- `event VoteCast(address indexed voter, uint256 indexed roundId, uint256 indexed ideaId, uint256 amount)`
- `event VoterProgressionUpdated(address newVoterProgression)`
- `event VotingDurationUpdated(uint256 newDuration)`
- `event VotingRoundEnded(uint256 indexed roundId, uint256 winningIdeaId, uint256 winningVotes)`
- `event VotingRoundStarted(uint256 indexed roundId, uint256[] ideaIds, uint256 startTime, uint256 endTime)`
- `event VotingSystemInitialized(address sender)`
- `event WinningParticipationClaimed(uint256 indexed roundId, address indexed voter)`
