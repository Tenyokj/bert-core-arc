# IReputationSystem

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IReputationSystem.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `e42d52fd989b5e1a10db3670bdecda6035c29834ebc199a70339609a799c5893`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [extensions/Roles/RolesRegistryUpgradeable.sol](../extensions/Roles/RolesRegistryUpgradeable.md)

## IReputationSystem

Kind: **interface**.

@title IReputationSystem
 @notice Interface for ReputationSystem contract that manages user reputation scores
 @dev Handles reputation initialization, increases for wins, and decreases for losses

### Event: `ReputationSet`

```solidity
event ReputationSet(address indexed author, uint256 oldReputation, uint256 newReputation);
```

@notice Emitted when an admin sets a user's reputation directly

### Event: `ReputationDeinitialized`

```solidity
event ReputationDeinitialized(address indexed author);
```

@notice Emitted when an admin deinitializes a user's reputation

### Event: `ReputationInitialized`

```solidity
event ReputationInitialized(address indexed user);
```

@notice Emitted when reputation is initialized for a new user
 @param user Address of the user whose reputation was initialized

### Event: `ReputationIncreased`

```solidity
event ReputationIncreased(address indexed author, uint256 newValue);
```

@notice Emitted when a user's reputation increases
 @param author Address of the user whose reputation increased
 @param newValue New reputation value after increase

### Event: `ReputationDecreased`

```solidity
event ReputationDecreased(address indexed author, uint256 newValue, uint256 amount);
```

@notice Emitted when a user's reputation decreases
 @param author Address of the user whose reputation decreased
 @param newValue New reputation value after decrease
 @param amount Amount of reputation points decreased

### Event: `ReputationPerWinUpdated`

```solidity
event ReputationPerWinUpdated(uint256 oldValue, uint256 newValue);
```

@notice Emitted when reputation per win value is updated (admin only)
 @param oldValue Previous reputation per win value
 @param newValue New reputation per win value

### Function: `initializeReputation`

```solidity
function initializeReputation(address author) external;
```

@notice Initialize reputation for a new author
 @dev Called once when a user first participates in the system (e.g., creates first idea)
 @param author Address of the author to initialize reputation for

### Function: `increaseReputation`

```solidity
function increaseReputation(address author) external;
```

@notice Increase reputation after winning a voting round
 @dev Caps reputation at MAX_REPUTATION if increase would exceed limit
 @param author Address of the author whose reputation should increase

### Function: `decreaseReputation`

```solidity
function decreaseReputation(address author) external;
```

@notice Decrease reputation (e.g., for losing a voting round)
 @dev Prevents reputation from going below zero
 @param author Address of the author whose reputation should decrease

### Function: `getReputation`

```solidity
function getReputation(address author) external view returns (uint256);
```

@notice Get the current reputation score for an address
 @dev Returns START_REPUTATION for uninitialized users
 @param author Address to query reputation for
 @return uint256 Current reputation score (START_REPUTATION if not initialized)

### Function: `isInitialized`

```solidity
function isInitialized(address author) external view returns (bool);
```

@notice Check if a user's reputation has been initialized
 @param author Address to check
 @return bool True if reputation has been initialized

### Function: `getAvailableReputationIncrease`

```solidity
function getAvailableReputationIncrease(address author) external view returns (uint256);
```

@notice Get the maximum allowed reputation increase for a user
 @dev Calculates how much reputation can be added before hitting MAX_REPUTATION
 @param author Address to check
 @return uint256 Available reputation increase capacity (0 if at max)

### Function: `canReceiveReputation`

```solidity
function canReceiveReputation(address author) external view returns (bool);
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
function batchInitializeReputation(address[] calldata authors) external;
```

@notice Force initialize reputation for multiple users (admin only)
 @dev Useful for bulk initialization during migrations
 @param authors Array of addresses to initialize

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event ReputationDecreased(address indexed author, uint256 newValue, uint256 amount)`
- `event ReputationDeinitialized(address indexed author)`
- `event ReputationIncreased(address indexed author, uint256 newValue)`
- `event ReputationInitialized(address indexed user)`
- `event ReputationPerWinUpdated(uint256 oldValue, uint256 newValue)`
- `event ReputationSet(address indexed author, uint256 oldReputation, uint256 newReputation)`
