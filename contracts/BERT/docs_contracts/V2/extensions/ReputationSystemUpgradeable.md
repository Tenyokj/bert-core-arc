# ReputationSystemUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../extensions/ReputationSystemUpgradeable.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `a7b36f5609a7dcedd9fc1444238cd7b52c4d89c633b4b337c01aa4572460c27d`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- [interfaces/IReputationSystem.sol](../interfaces/IReputationSystem.md)
- [extensions/Roles/RolesAwareUpgradeable.sol](Roles/RolesAwareUpgradeable.md)
- [utils/Errors.sol](../utils/Errors.md)

## ReputationSystemUpgradeable

Kind: **contract**. Inherits: `RolesAwareUpgradeable`, `IReputationSystem`.

@title ReputationSystem
 @notice Manages user reputation scores within the DAO ecosystem
 @dev Handles reputation initialization, increases for wins, and decreases for losses
 @dev Upgradeable
 
 @custom:version 1.0.0

### State: `MAX_REPUTATION`

```solidity
uint256 public constant MAX_REPUTATION = 20_000
```

@notice Maximum reputation score a user can achieve

### State: `START_REPUTATION`

```solidity
uint256 public constant START_REPUTATION = 10_000
```

@notice Starting reputation score for new users

### State: `REPUTATION_UPDATING_VALUE`

```solidity
uint256 public constant REPUTATION_UPDATING_VALUE = 500
```

@notice Reputation points awarded per winning vote

### State: `MAX_BATCH_SIZE`

```solidity
uint256 private constant MAX_BATCH_SIZE = 100
```

@notice Maximum number of addresses for batch operations

### State: `_reputation`

```solidity
mapping(address => uint256) private _reputation
```

@dev Mapping from user address to their current reputation score

### State: `_initialized`

```solidity
mapping(address => bool) private _initialized
```

@dev Mapping from user address to initialization status

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize(address _rolesRegistry) public initializer;
```

@notice Initializes the ReputationSystem contract
 @param _rolesRegistry Address of the RolesRegistry contract

### Function: `initializeReputation`

```solidity
function initializeReputation(address author)
        external
        onlyReputationManager;
```

@notice Initialize reputation for a new author
 @dev Called once when a user first participates in the system
 @param author Address of the author to initialize reputation for
 @custom:emits ReputationInitialized
 @custom:requires Caller must have REPUTATION_MANAGER_ROLE
 @custom:requires author cannot be zero address
 @custom:requires author must not already be initialized

### Function: `increaseReputation`

```solidity
function increaseReputation(address author)
        external
        onlyReputationManager;
```

@notice Increase reputation after winning a voting round
 @dev Caps reputation at MAX_REPUTATION
 @param author Address of the author whose reputation should increase
 @custom:emits ReputationIncreased
 @custom:requires Caller must have REPUTATION_MANAGER_ROLE
 @custom:requires author must be initialized

### Function: `decreaseReputation`

```solidity
function decreaseReputation(address author) 
        external 
        onlyReputationManager;
```

@notice Decrease reputation (e.g., for losing a voting round)
 @dev Prevents reputation from going below zero
 @param author Address of the author whose reputation should decrease
 @custom:emits ReputationDecreased
 @custom:requires Caller must have VOTING_ROLE
 @custom:requires author must be initialized

### Function: `getReputation`

```solidity
function getReputation(address author)
        external
        view
        returns (uint256);
```

@notice Get the current reputation score for an address
 @dev Returns START_REPUTATION for uninitialized users
 @param author Address to query reputation for
 @return uint256 Current reputation score

### Function: `isInitialized`

```solidity
function isInitialized(address author) 
        external
        view 
        returns (bool);
```

@notice Check if a user's reputation has been initialized
 @param author Address to check
 @return bool True if reputation has been initialized
 @custom:requires author cannot be zero address

### Function: `getAvailableReputationIncrease`

```solidity
function getAvailableReputationIncrease(address author) 
        external 
        view 
        returns (uint256);
```

@notice Get the maximum allowed reputation increase for a user
 @dev Calculates how much reputation can be added before hitting MAX_REPUTATION
 @param author Address to check
 @return uint256 Available reputation increase capacity (0 if at max)

### Function: `canReceiveReputation`

```solidity
function canReceiveReputation(address author) 
        external 
        view 
        returns (bool);
```

@notice Check if a user can receive more reputation (not at max)
 @param author Address to check
 @return bool True if user can receive more reputation

### Function: `getBatchReputation`

```solidity
function getBatchReputation(address[] calldata authors)
        external
        view
        returns (uint256[] memory reputations, bool[] memory initializedStatus);
```

@notice Get reputation statistics for multiple addresses
 @param authors Array of addresses to query
 @return reputations Array of reputation scores
 @return initializedStatus Array of initialization statuses

### Function: `batchInitializeReputation`

```solidity
function batchInitializeReputation(address[] calldata authors) 
        external 
        onlyAdmin;
```

@notice Force initialize reputation for multiple users (admin only)
 @param authors Array of addresses to initialize
 @custom:emits ReputationInitialized for each new initialization
 @custom:requires Caller must have DEFAULT_ADMIN_ROLE

### Function: `setReputation`

```solidity
function setReputation(address author, uint256 newReputation) 
        external 
        onlyAdmin;
```

@notice Emergency function to set reputation directly (admin only)
 @dev Only for extreme cases like recovery from bugs
 @param author Address to update
 @param newReputation New reputation value (0 to MAX_REPUTATION)

### Function: `deinitializeReputation`

```solidity
function deinitializeReputation(address author) 
        external 
        onlyAdmin;
```

@notice Emergency function to deinitialize reputation (admin only)
 @dev Only for extreme cases like account recovery
 @param author Address to deinitialize

### State: `__gap`

```solidity
uint256[50] private __gap
```

@notice Storage gap for future upgrades
 @dev Reserved storage space to allow for new variables in upgrades
 @dev Prevents storage collisions when adding new state variables
 
 @custom:upgrade-safety Always include 50 slots gap in upgradeable contracts
 @custom:warning Do not remove or reduce this gap in future versions

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AlreadyInitialized()`
- `error BatchContainsZeroAddress(uint256 index)`
- `error BatchSizeExceeded(uint256 size, uint256 max)`
- `error InvalidInitialization()`
- `error NotAdmin()`
- `error NotInitialized(address author)`
- `error NotInitializing()`
- `error NotReputationManager()`
- `error ReputationOverflow(address author, uint256 current, uint256 increase, uint256 max)`
- `error ZeroAddress(string paramName)`
- `event Initialized(uint64 version)`
- `event ReputationDecreased(address indexed author, uint256 newValue, uint256 amount)`
- `event ReputationDeinitialized(address indexed author)`
- `event ReputationIncreased(address indexed author, uint256 newValue)`
- `event ReputationInitialized(address indexed user)`
- `event ReputationPerWinUpdated(uint256 oldValue, uint256 newValue)`
- `event ReputationSet(address indexed author, uint256 oldReputation, uint256 newReputation)`
