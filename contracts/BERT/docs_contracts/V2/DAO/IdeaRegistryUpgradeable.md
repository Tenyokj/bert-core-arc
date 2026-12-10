# IdeaRegistryUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../DAO/IdeaRegistryUpgradeable.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `94bd06d107120e1d0f56b9d63f106defc7144469e5b5135679b54d997d82d198`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [extensions/Roles/RolesAwareUpgradeable.sol](../extensions/Roles/RolesAwareUpgradeable.md)
- [interfaces/IIdeaRegistry.sol](../interfaces/IIdeaRegistry.md)
- [interfaces/IReputationSystem.sol](../interfaces/IReputationSystem.md)
- [interfaces/IVoterProgression.sol](../interfaces/IVoterProgression.md)
- [interfaces/IFundingPool.sol](../interfaces/IFundingPool.md)
- [interfaces/IHumanVerifier.sol](../interfaces/IHumanVerifier.md)
- [utils/IdeaStatus.sol](../utils/IdeaStatus.md)
- [utils/Errors.sol](../utils/Errors.md)

## IdeaRegistryUpgradeable

Kind: **contract**. Inherits: `Initializable`, `ReentrancyGuardUpgradeable`, `RolesAwareUpgradeable`, `IIdeaRegistry`.

@title IdeaRegistry
 @notice Central registry for storing and managing ideas within the funding ecosystem
 @dev Manages idea lifecycle, metadata, status transitions, and voting data
 @dev Upgradeable
 
 @custom:version 1.3.1

### State: `reputationSystem`

```solidity
IReputationSystem public reputationSystem
```

@notice ReputationSystem contract interface
 @dev Used for reputation checks and initialization

### State: `voterProgression`

```solidity
IVoterProgression public voterProgression
```

@notice VoterProgression contract interface
 @dev Used to track voter progression for winning votes

### State: `_ideaIdCounter`

```solidity
uint256 private _ideaIdCounter
```

@notice Counter for generating unique idea IDs
 @dev Starts at 1, increments for each new idea

### Struct: `Idea`

```solidity
struct Idea {
        uint256 id;
        address author;
        string title;
        string description;
        string link;
        uint256 createdAt;
        uint256 totalVotes;
        bool isLowQuality;
        IdeaStatus status;
    }
```

@notice Structure representing a single idea
 @param id Unique identifier of the idea
 @param author Address of the idea creator
 @param title Title of the idea
 @param description Detailed description of the idea
 @param link Optional external link (can be empty string)
 @param createdAt Timestamp when the idea was created
 @param totalVotes Cumulative votes received by the idea
 @param isLowQuality Flag indicating if idea was marked as low quality
 @param status Current lifecycle status of the idea

### Struct: `Review`

```solidity
struct Review {
        address reviewer;
        string comment;
    }
```

@notice Structure representing a review for an idea
 @param reviewer Address of the reviewer
 @param comment Review comment text

### State: `ideas`

```solidity
mapping(uint256 => Idea) public ideas
```

@notice Canonical storage for every registered idea
 @dev ideaId => Idea

### State: `ideaReviews`

```solidity
mapping(uint256 => Review[]) public ideaReviews
```

@notice Mapping from idea ID to array of reviews
 @dev ideaId => Review[]

### State: `authorIdeas`

```solidity
mapping(address => uint256[]) public authorIdeas
```

@notice Reverse index of idea IDs authored by each address
 @dev author => ideaIds[]

### State: `fundingPool`

```solidity
IFundingPool public fundingPool
```

@notice FundingPool contract interface
 @dev Wired after deployment to avoid cyclic initialization with FundingPool.

### State: `authorMinStake`

```solidity
uint256 public authorMinStake
```

@notice Minimum amount authors must stake to create an idea
 @dev Expressed in 6-decimal USDC base units.

### State: `humanVerifier`

```solidity
IHumanVerifier public humanVerifier
```

@notice Shared proof-of-personhood verifier used to protect idea creation from sybil spam.
 @dev Configured after deployment so this proxy keeps its established initializer and storage layout.

### State: `humanOnlyIdeaCreation`

```solidity
bool public humanOnlyIdeaCreation
```

@notice Whether new ideas require a verified-human wallet.
 @dev Disabled by default after upgrade until an administrator configures the verifier and enables this gate.

### State: `minimumNetFundingByIdea`

```solidity
mapping(uint256 => uint256) public minimumNetFundingByIdea
```

@notice Minimum post-fee USDC funding required for each funding proposal.

### State: `firstConditionalFundingIdeaId`

```solidity
uint256 public firstConditionalFundingIdeaId
```

@notice First idea ID created after the conditional-pledge upgrade.
 @dev IDs below this boundary are legacy proposals whose authors may opt in by setting a target.

### State: `fundingMilestonePlanURIByIdea`

```solidity
mapping(uint256 => string) public fundingMilestonePlanURIByIdea
```

@notice Immutable delivery-plan commitments required for V2.3 backer-governed grants.

### State: `fundingMilestonePlanHashByIdea`

```solidity
mapping(uint256 => bytes32) public fundingMilestonePlanHashByIdea
```

Visibility: public. No field-level NatSpec is present.

### State: `legacyFundingQueueRetired`

```solidity
bool public legacyFundingQueueRetired
```

@notice Marks completion of the one-time retirement for proposals created before V2.3 plans existed.

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize(
        address _reputationSystem, 
        address _voterProgression,
        address _rolesRegistry
    ) public initializer;
```

@notice Initializes the IdeaRegistry contract
 @dev Sets the contract deployer as the initial owner
 @param _reputationSystem Address of the ReputationSystem contract
 @param _voterProgression Address of the VoterProgression contract
 @param _rolesRegistry Address of the RolesRegistry contract
 @custom:emits IdeaRegistryInitialized
 @custom:requires All addresses must be non-zero

### Function: `initializeConditionalPledgeMigration`

```solidity
function initializeConditionalPledgeMigration() external reinitializer(2) onlyAdmin;
```

@notice Establishes the legacy proposal boundary during the BERT V2.2 proxy upgrade.
 @dev Existing metadata, author bonds, and statuses are preserved. This function only records
      which IDs require an explicit target before they can enter a conditional funding round.

### Function: `createFundingProposal`

```solidity
function createFundingProposal(
        string memory _title,
        string memory _description,
        string memory _link,
        uint256 _authorBond,
        uint256 _minimumNetFunding
    ) external nonReentrant returns (uint256 ideaId);
```

@notice Creates a proposal for BERT V2 stake-backed funding.
 @dev The minimum is checked against funding remaining after the round's fixed protocol fee.

### Function: `configureLegacyFundingProposal`

```solidity
function configureLegacyFundingProposal(uint256 ideaId, uint256 minimumNetFunding) external nonReentrant;
```

@notice Lets the author opt a pre-upgrade pending idea into conditional funding.
 @dev Its already locked author stake remains the author bond; no USDC is transferred here.

### Function: `retireLegacyFundingQueue`

```solidity
function retireLegacyFundingQueue() external onlyAdmin nonReentrant;
```

@notice Retires the fixed pre-V2.3 proposal queue and returns each legacy author's bond.
 @dev This migration is constrained to IDs below the immutable V2.2 boundary. It cannot
      skip, cancel, or refund any proposal created after that boundary.

### Function: `commitFundingMilestonePlan`

```solidity
function commitFundingMilestonePlan(
        uint256 ideaId,
        string memory planURI,
        bytes32 planHash
    ) external;
```

@notice Commits a proposal's V2.3 delivery plan while it is still pending.
 @dev The URI may point to an IPFS package containing both milestone criteria;
      the hash makes the referenced package immutable from the protocol's view.

### Function: `_createFundingProposal`

```solidity
function _createFundingProposal(
        string memory _title,
        string memory _description,
        string memory _link,
        uint256 _amount
    ) internal returns (uint256 newId);
```

@notice Internal idea creation flow shared by the external entrypoint
 @dev Flow:
      1. validate metadata and stake amount
      2. ensure the funding pool is configured
      3. lazily initialize author reputation if needed
      4. lock the author's USDC stake inside the funding pool
      5. store the new idea in `Pending` status
 @param _title Title of the idea
 @param _description Detailed description of the idea
 @param _link Optional external link
 @param _amount Amount to stake on idea creation

### Function: `updateStatus`

```solidity
function updateStatus(
        uint256 ideaId,
        IdeaStatus newStatus
    ) external onlyVotingSystemOrGrantManager;
```

@notice Updates the status of an existing idea
 @dev Only callable by authorized roles (Voting System or Grant Manager).
      The state machine is intentionally strict:
      `Pending -> Voting -> WonVoting/Rejected -> Funded -> InProcess -> Completed`
      `Cancelled` is the terminal expiry path for an unclaimed or incomplete grant.
 @param ideaId ID of the idea to update
 @param newStatus New status for the idea
 @custom:emits IdeaStatusUpdated
 @custom:requires ideaId must exist (1 <= ideaId < _ideaIdCounter)
 @custom:requires newStatus must be different from current status
 @custom:requires status transition must follow valid state machine rules

### Function: `addVote`

```solidity
function addVote(uint256 ideaId, uint256 amount) external onlyVotingSystem;
```

@notice Manually adds votes to an idea
 @dev Primarily for administrative adjustments and testing. Only callable by VOTING_ROLE.
 @param ideaId ID of the idea receiving votes
 @param amount Number of votes to add
 @custom:emits IdeaVoted
 @custom:requires ideaId must exist
 @custom:requires amount must be greater than zero
 @custom:requires idea must be in Voting status

### Function: `markLowQuality`

```solidity
function markLowQuality(uint256 ideaId) external onlyCurator;
```

@notice Marks an idea as low quality
 @dev Only callable by CURATOR_ROLE. Idea must be in Voting status.
 @param ideaId ID of the idea to mark as low quality
 @custom:emits IdeaMarkedLowQuality
 @custom:requires ideaId must exist
 @custom:requires Msg.sender is not the author of the idea
 @custom:requires idea must be in Voting status

### Function: `addReview`

```solidity
function addReview(uint256 ideaId, string memory comment) external onlyReviewer;
```

@notice Adds a review to an idea
 @dev Only callable by REVIEWER_ROLE. Idea must be in Voting status.
 @param ideaId ID of the idea to review
 @param comment Review comment text
 @custom:emits ReviewAdded
 @custom:requires ideaId must exist
 @custom:requires Msg.sender is not the author of the idea
 @custom:requires idea must be in Voting status

### Function: `markAsCompleted`

```solidity
function markAsCompleted(uint256 ideaId) external onlyGrantManager;
```

@notice Marks idea status as completed after grant milestone approval
 @param ideaId ID of the idea to mark
 @custom:emits IdeaStatusUpdated
 @custom:requires Caller has GRANT_ROLE
 @custom:requires Idea status is marked as InProcess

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
 @custom:requires ideaId must exist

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
 @custom:requires _ideaId must exist

### Function: `getIdeaStruct`

```solidity
function getIdeaStruct(uint256 _ideaId) external view returns (Idea memory);
```

@notice Retrieves complete idea structure
 @param _ideaId ID of the idea to retrieve
 @return Idea struct containing all idea data
 @custom:requires _ideaId must exist

### Function: `getStatus`

```solidity
function getStatus(uint256 _ideaId) public view returns (IdeaStatus);
```

@notice Retrieves the status of an idea
 @param _ideaId ID of the idea to query
 @return Current status of the idea
 @custom:requires _ideaId must exist

### Function: `isFundingProposal`

```solidity
function isFundingProposal(uint256 ideaId) external view returns (bool);
```

@notice Returns whether an idea was created for the stake-backed funding flow.

### Function: `hasFundingMilestonePlan`

```solidity
function hasFundingMilestonePlan(uint256 ideaId) external view returns (bool);
```

@notice Returns whether an idea has an immutable V2.3 milestone-plan commitment.

### Function: `totalIdeas`

```solidity
function totalIdeas() external view returns (uint256);
```

@notice Returns the total number of created ideas
 @return Count of all ideas (counter - 1 since counter starts at 1)

### Function: `getIdeaReviews`

```solidity
function getIdeaReviews(uint256 ideaId) external view returns (Review[] memory);
```

@notice Retrieves reviews for a specific idea
 @param ideaId ID of the idea
 @return Array of Review structs for the idea

### Function: `getReviewCount`

```solidity
function getReviewCount(uint256 ideaId) external view returns (uint256);
```

@notice Retrieves the number of reviews for a specific idea
 @param ideaId ID of the idea
 @return Number of reviews for the idea

### Function: `setReputationSystem`

```solidity
function setReputationSystem(address _newReputationSystem) external onlyAdmin;
```

@notice Updates the ReputationSystem contract address
 @dev Only callable by contract admin
 @param _newReputationSystem New ReputationSystem contract address
 @custom:requires _newReputationSystem cannot be zero address

### Function: `setVoterProgression`

```solidity
function setVoterProgression(address _newVoterProgression) external onlyAdmin;
```

@notice Updates the VoterProgression contract address
 @dev Only callable by contract admin
 @param _newVoterProgression New VoterProgression contract address
 @custom:requires _newVoterProgression cannot be zero address

### Function: `setFundingPool`

```solidity
function setFundingPool(address _newFundingPool) external onlyAdmin;
```

@notice Updates the FundingPool contract address
 @dev Only callable by contract admin
 @dev Required for author stake locking and rejection slashing flow
 @param _newFundingPool New FundingPool contract address

### Function: `setAuthorMinStake`

```solidity
function setAuthorMinStake(uint256 _newAuthorMinStake) external onlyAdmin;
```

@notice Updates the minimum author stake amount
 @dev Only callable by contract admin.
      All future idea submissions must stake at least this amount.
 @param _newAuthorMinStake New minimum stake amount

### Function: `setHumanVerifier`

```solidity
function setHumanVerifier(address _newHumanVerifier) external onlyAdmin;
```

@notice Updates the proof-of-personhood verifier used by the idea-creation gate.
 @dev Only an administrator may change the verifier. The gate is enabled separately so deployments
 can be wired atomically without blocking users on a zero address.
 @param _newHumanVerifier New verifier contract address.

### Function: `setHumanOnlyIdeaCreation`

```solidity
function setHumanOnlyIdeaCreation(bool enabled) external onlyAdmin;
```

@notice Enables or disables verified-human enforcement for new idea creation.
 @dev Only an administrator may update this anti-spam policy.
 @param enabled True to require a verified-human wallet for createIdea.

### State: `__gap`

```solidity
uint256[44] private __gap
```

@notice Storage gap for future upgrades
 @dev Reserved storage space to allow for new variables in upgrades
 @dev Prevents storage collisions when adding new state variables
 
 @custom:upgrade-safety Always include 50 slots gap in upgradeable contracts
 @custom:warning Do not remove or reduce this gap in future versions

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error CannotReviewOwnIdea(address author)`
- `error ExternalCallFailed(string contractName, string functionName)`
- `error FundingPoolNotConfigured()`
- `error HumanVerificationRequired(address voter)`
- `error HumanVerifierNotConfigured()`
- `error IdeaAlreadyLowQuality(uint256 ideaId)`
- `error IdeaDoesNotExist(uint256 ideaId)`
- `error IdeaNotPending(uint256 ideaId, uint8 actualStatus)`
- `error InsufficientAllowance(uint256 available, uint256 required)`
- `error InsufficientStake(uint256 amount, uint256 minStake)`
- `error InsufficientTokenBalance(uint256 available, uint256 required)`
- `error InvalidInitialization()`
- `error InvalidMinimumFunding(uint256 ideaId, uint256 minimumNetFunding)`
- `error InvalidTransition(uint8 fromStatus, uint8 toStatus)`
- `error LegacyQueueAlreadyProcessed()`
- `error LegacyQueueMigrationUnavailable()`
- `error MilestonePlanMissing(uint256 ideaId)`
- `error NotAdmin()`
- `error NotAuthor(address caller, address expectedAuthor)`
- `error NotCurator()`
- `error NotGrantManager()`
- `error NotInCorrectStatus(uint8 requiredStatus, uint8 currentStatus)`
- `error NotInVotingStatus(uint256 ideaId, uint8 currentStatus)`
- `error NotInitializing()`
- `error NotReviewer()`
- `error NotVotingOrGrant()`
- `error NotVotingSystem()`
- `error ReentrancyGuardReentrantCall()`
- `error StatusUnchanged(uint8 currentStatus)`
- `error TerminalStatus(uint8 currentStatus)`
- `error ZeroAddress(string paramName)`
- `error ZeroAmount()`
- `error ZeroLength(string field)`
- `error ZeroVoteAmount()`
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
- `event Initialized(uint64 version)`
- `event LegacyFundingProposalConfigured(uint256 indexed ideaId, address indexed author, uint256 minimumNetFunding)`
- `event LegacyFundingQueueRetired(uint256 indexed firstIdeaId, uint256 indexed lastIdeaId)`
- `event ReputationSystemUpdated(address newReputationSystem)`
- `event ReviewAdded(uint256 indexed ideaId, address indexed reviewer)`
- `event VoterProgressionUpdated(address newVoterProgression)`
