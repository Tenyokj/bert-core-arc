# IIdeaRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IIdeaRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `c3462d0758f5684f1ad5934b23d2266dfad31707114cde9a46412326bb242814`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [utils/IdeaStatus.sol](../utils/IdeaStatus.md)

## IIdeaRegistry

Kind: **interface**.

@title IIdeaRegistry
 @notice Interface for IdeaRegistry contract - central registry for storing and managing ideas
 @dev Provides external function declarations and event definitions for idea lifecycle management.
      In v1.1.0 idea creation requires an author stake and funded ideas move through
      the milestone-aware flow `WonVoting -> Funded -> InProcess -> Completed`.

### Event: `IdeaRegistryInitialized`

```solidity
event IdeaRegistryInitialized(address sender);
```

@notice Emmited when contract was initialized
 @param sender Address who initialized the contract

### Event: `IdeaCreated`

```solidity
event IdeaCreated(uint256 indexed ideaId, address indexed author, string title);
```

@notice Emitted when a new idea is created
 @param ideaId Unique identifier of the created idea
 @param author Address of the idea creator
 @param title Title of the idea

### Event: `IdeaStatusUpdated`

```solidity
event IdeaStatusUpdated(uint256 indexed ideaId, IdeaStatus newStatus);
```

@notice Emitted when an idea's status is updated
 @param ideaId Unique identifier of the idea
 @param newStatus New status of the idea

### Event: `IdeaVoted`

```solidity
event IdeaVoted(uint256 indexed ideaId, address indexed voter, uint256 amount);
```

@notice Emitted when votes are added to an idea
 @param ideaId Unique identifier of the idea
 @param voter Address that added the votes
 @param amount Number of votes added

### Event: `IdeaMarkedLowQuality`

```solidity
event IdeaMarkedLowQuality(uint256 indexed ideaId, address indexed curator);
```

@notice Emitted when an idea is marked as low quality
 @param ideaId Unique identifier of the idea
 @param curator Address of the curator who marked the idea

### Event: `ReviewAdded`

```solidity
event ReviewAdded(uint256 indexed ideaId, address indexed reviewer);
```

@notice Emitted when a review is added to an idea
 @param ideaId Unique identifier of the idea
 @param reviewer Address of the reviewer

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

### Event: `FundingPoolUpdated`

```solidity
event FundingPoolUpdated(address newFundingPool);
```

@notice Emitted when FundingPool address is updated
 @param newFundingPool New FundingPool contract address

### Event: `AuthorMinStakeUpdated`

```solidity
event AuthorMinStakeUpdated(uint256 newAuthorMinStake);
```

@notice Emitted when the minimum author stake is updated
 @param newAuthorMinStake New minimum stake amount

### Event: `HumanVerifierUpdated`

```solidity
event HumanVerifierUpdated(address newHumanVerifier);
```

@notice Emitted when the proof-of-personhood verifier is updated.
 @param newHumanVerifier New verifier contract address.

### Event: `HumanOnlyIdeaCreationUpdated`

```solidity
event HumanOnlyIdeaCreationUpdated(bool enabled);
```

@notice Emitted when verified-human enforcement for idea creation changes.
 @param enabled Whether new ideas require a verified-human wallet.

### Event: `ConditionalPledgeMigrationInitialized`

```solidity
event ConditionalPledgeMigrationInitialized(uint256 indexed firstConditionalFundingIdeaId);
```

@notice Emitted once when a legacy proxy records its conditional-funding ID boundary.

### Event: `LegacyFundingProposalConfigured`

```solidity
event LegacyFundingProposalConfigured(
        uint256 indexed ideaId,
        address indexed author,
        uint256 minimumNetFunding
    );
```

@notice Emitted when an author opts a legacy pending idea into conditional funding.

### Event: `FundingMilestonePlanCommitted`

```solidity
event FundingMilestonePlanCommitted(
        uint256 indexed ideaId,
        address indexed author,
        string planURI,
        bytes32 planHash
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `LegacyFundingQueueRetired`

```solidity
event LegacyFundingQueueRetired(uint256 indexed firstIdeaId, uint256 indexed lastIdeaId);
```

@notice Emitted after the fixed pre-V2.3 proposal range is retired during migration.

### Function: `createFundingProposal`

```solidity
function createFundingProposal(
        string memory title,
        string memory description,
        string memory link,
        uint256 authorBond,
        uint256 minimumNetFunding
    ) external returns (uint256 ideaId);
```

@notice Creates a proposal that can enter a stake-backed funding round.
 @dev `minimumNetFunding` is the USDC amount the author must receive after the protocol fee.

### Function: `initializeConditionalPledgeMigration`

```solidity
function initializeConditionalPledgeMigration() external;
```

@notice One-time proxy-upgrade initializer that records the legacy proposal boundary.

### Function: `configureLegacyFundingProposal`

```solidity
function configureLegacyFundingProposal(uint256 ideaId, uint256 minimumNetFunding) external;
```

@notice Allows a legacy proposal author to set the proposal's minimum post-fee funding target.

### Function: `retireLegacyFundingQueue`

```solidity
function retireLegacyFundingQueue() external;
```

@notice Retires the fixed pre-V2.3 pending proposal range and returns its author bonds.

### Function: `commitFundingMilestonePlan`

```solidity
function commitFundingMilestonePlan(uint256 ideaId, string memory planURI, bytes32 planHash) external;
```

@notice Commits the immutable delivery plan required for a V2.3 funding round.

### Function: `firstConditionalFundingIdeaId`

```solidity
function firstConditionalFundingIdeaId() external view returns (uint256);
```

@notice Returns the first idea ID created after the V2.2 conditional-pledge migration.

### Function: `legacyFundingQueueRetired`

```solidity
function legacyFundingQueueRetired() external view returns (bool);
```

@notice Whether the fixed pre-V2.3 queue has been retired.

### Function: `updateStatus`

```solidity
function updateStatus(
        uint256 ideaId,
        IdeaStatus newStatus
    ) external;
```

@notice Updates the status of an existing idea
 @dev Only callable by authorized roles (Voting System or Grant Manager)
 @param ideaId ID of the idea to update
 @param newStatus New status for the idea

### Function: `addVote`

```solidity
function addVote(uint256 ideaId, uint256 amount) external;
```

@notice Manually adds votes to an idea
 @dev Primarily for administrative adjustments and testing. Only callable by VOTING_ROLE.
 @param ideaId ID of the idea receiving votes
 @param amount Number of votes to add

### Function: `markLowQuality`

```solidity
function markLowQuality(uint256 ideaId) external;
```

@notice Marks an idea as low quality
 @dev Only callable by CURATOR_ROLE. Idea must be in Voting status.
 @param ideaId ID of the idea to mark as low quality

### Function: `addReview`

```solidity
function addReview(uint256 ideaId, string memory comment) external;
```

@notice Adds a review to an idea
 @dev Only callable by REVIEWER_ROLE. Idea must be in Voting status.
 @param ideaId ID of the idea to review
 @param comment Review comment text

### Function: `markAsCompleted`

```solidity
function markAsCompleted(uint256 ideaId) external;
```

@notice Marks idea status as completed (when the author implements his idea)
 @dev Used by GrantManager after the final milestone payout is approved
 @param ideaId ID of the idea to mark

### Function: `getIdeasByAuthor`

```solidity
function getIdeasByAuthor(address _author) external view returns (uint256[] memory);
```

@notice Retrieves all idea IDs created by a specific author
 @param _author Address to query
 @return Array of idea IDs created by the author

### Function: `getIdeaAuthor`

```solidity
function getIdeaAuthor(uint256 ideaId) external view returns (address);
```

@notice Retrieves the author address for a specific idea
 @dev Optimized for external contracts needing only author information
 @param ideaId ID of the idea to query
 @return author Address of the idea creator

### Function: `getIdea`

```solidity
function getIdea(uint256 _ideaId) external view returns (
        uint256 id,
        address author,
        string memory title,
        string memory description,
        string memory link,
        uint256 createdAt,
        uint256 totalVotes,
        uint8 status
    );
```

@notice Retrieves comprehensive idea data as separate return values
 @param _ideaId ID of the idea to retrieve
 @return id Unique identifier
 @return author Creator address
 @return title Idea title
 @return description Detailed description
 @return link External reference
 @return createdAt Creation timestamp
 @return totalVotes Cumulative votes received
 @return status Current lifecycle status as uint8

### Function: `getStatus`

```solidity
function getStatus(uint256 _ideaId) external view returns (IdeaStatus);
```

@notice Retrieves the status of an idea
 @param _ideaId ID of the idea to query
 @return Current status of the idea

### Function: `minimumNetFundingByIdea`

```solidity
function minimumNetFundingByIdea(uint256 ideaId) external view returns (uint256);
```

@notice Returns the minimum post-fee funding amount required by a funding proposal.

### Function: `isFundingProposal`

```solidity
function isFundingProposal(uint256 ideaId) external view returns (bool);
```

@notice Returns whether an idea uses the stake-backed funding model.

### Function: `hasFundingMilestonePlan`

```solidity
function hasFundingMilestonePlan(uint256 ideaId) external view returns (bool);
```

@notice Returns whether an idea has committed a V2.3 milestone plan.

### Function: `totalIdeas`

```solidity
function totalIdeas() external view returns (uint256);
```

@notice Returns the total number of created ideas
 @return Count of all ideas

### Function: `getReviewCount`

```solidity
function getReviewCount(uint256 ideaId) external view returns (uint256);
```

@notice Retrieves the number of reviews for a specific idea
 @param ideaId ID of the idea
 @return Number of reviews for the idea

### Function: `setReputationSystem`

```solidity
function setReputationSystem(address _newReputationSystem) external;
```

@notice Updates the ReputationSystem contract address
 @dev Only callable by contract owner
 @param _newReputationSystem New ReputationSystem contract address

### Function: `setVoterProgression`

```solidity
function setVoterProgression(address _newVoterProgression) external;
```

@notice Updates the VoterProgression contract address
 @dev Only callable by contract owner
 @param _newVoterProgression New VoterProgression contract address

### Function: `setFundingPool`

```solidity
function setFundingPool(address _newFundingPool) external;
```

@notice Updates the FundingPool contract address
 @dev Only callable by contract admin
 @param _newFundingPool New FundingPool contract address

### Function: `setAuthorMinStake`

```solidity
function setAuthorMinStake(uint256 _newAuthorMinStake) external;
```

@notice Updates the minimum author stake amount
 @dev Only callable by contract admin
 @param _newAuthorMinStake New minimum stake amount

### Function: `setHumanVerifier`

```solidity
function setHumanVerifier(address _newHumanVerifier) external;
```

@notice Updates the proof-of-personhood verifier used for idea creation.
 @param _newHumanVerifier New verifier contract address.

### Function: `setHumanOnlyIdeaCreation`

```solidity
function setHumanOnlyIdeaCreation(bool enabled) external;
```

@notice Enables or disables verified-human enforcement for new ideas.
 @param enabled Whether new ideas require a verified-human wallet.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event AuthorMinStakeUpdated(uint256 newAuthorMinStake)`
- `event ConditionalPledgeMigrationInitialized(uint256 indexed firstConditionalFundingIdeaId)`
- `event FundingMilestonePlanCommitted(uint256 indexed ideaId, address indexed author, string planURI, bytes32 planHash)`
- `event FundingPoolUpdated(address newFundingPool)`
- `event HumanOnlyIdeaCreationUpdated(bool enabled)`
- `event HumanVerifierUpdated(address newHumanVerifier)`
- `event IdeaCreated(uint256 indexed ideaId, address indexed author, string title)`
- `event IdeaMarkedLowQuality(uint256 indexed ideaId, address indexed curator)`
- `event IdeaRegistryInitialized(address sender)`
- `event IdeaStatusUpdated(uint256 indexed ideaId, uint8 newStatus)`
- `event IdeaVoted(uint256 indexed ideaId, address indexed voter, uint256 amount)`
- `event LegacyFundingProposalConfigured(uint256 indexed ideaId, address indexed author, uint256 minimumNetFunding)`
- `event LegacyFundingQueueRetired(uint256 indexed firstIdeaId, uint256 indexed lastIdeaId)`
- `event ReputationSystemUpdated(address newReputationSystem)`
- `event ReviewAdded(uint256 indexed ideaId, address indexed reviewer)`
- `event VoterProgressionUpdated(address newVoterProgression)`
