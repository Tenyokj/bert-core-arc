# RolesAwareUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../extensions/Roles/RolesAwareUpgradeable.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `7f62673f042f6e7e3d98783d519b44beb994c23646a02dab38b585472c896b51`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- [extensions/Roles/RolesRegistryUpgradeable.sol](RolesRegistryUpgradeable.md)

## RolesAwareUpgradeable

Kind: **abstract contract**. Inherits: `Initializable`.

@title RolesAwareUpgradeable
 @notice Abstract base contract providing role-based access control modifiers
 @dev Inherited by all DAO contracts to enforce role-based permissions
 @dev Provides modifiers that check permissions against the central RolesRegistry
 @dev Upgradeable contract with gap storage for future upgrades
 @custom:version 1.0.0

### State: `roles`

```solidity
RolesRegistryUpgradeable public roles
```

@notice Reference to the central RolesRegistry contract
 @dev All role checks are delegated to this contract

### Function: `__RolesAware_init`

```solidity
function __RolesAware_init(address _rolesRegistry) internal onlyInitializing;
```

@notice Internal initialization function
 @dev Sets up the RolesRegistry reference for the contract
 @dev Should be called in derived contract's initialize() function
 @param _rolesRegistry Address of the RolesRegistry contract
 
 @custom:requirements _rolesRegistry cannot be zero address
 @custom:emits No events

### Modifier: `onlyDistributor`

```solidity
modifier onlyDistributor();
```

@notice Restricts function to addresses with DISTRIBUTOR_ROLE
 @dev Used by FundingPool.distributeFunds()
 
 @custom:reverts NotDistributor If caller doesn't have DISTRIBUTOR_ROLE
 @custom:role DISTRIBUTOR_ROLE Token distribution rights

### Modifier: `onlyVotingSystemOrGrantManager`

```solidity
modifier onlyVotingSystemOrGrantManager();
```

@notice Restricts function to addresses with VOTING_ROLE or GRANT_ROLE
 @dev Used by IdeaRegistry.updateStatus() for voting results and grant processing
 
 @custom:reverts NotVotingOrGrant If caller doesn't have VOTING_ROLE or GRANT_ROLE
 @custom:role VOTING_ROLE Voting system contract
 @custom:role GRANT_ROLE Grant manager contract

### Modifier: `onlyVotingSystem`

```solidity
modifier onlyVotingSystem();
```

@notice Restricts function to addresses with VOTING_ROLE
 @dev Used by VotingSystem functions and IdeaRegistry.addVote()
 
 @custom:reverts NotVotingSystem If caller doesn't have VOTING_ROLE
 @custom:role VOTING_ROLE Voting system contract

### Modifier: `onlyGrantManager`

```solidity
modifier onlyGrantManager();
```

@notice Restricts function to addresses with GRANT_ROLE
 @dev Used by GrantManager functions
 
 @custom:reverts NotGrantManager If caller doesn't have GRANT_ROLE
 @custom:role GRANT_ROLE Grant manager contract

### Modifier: `onlyIdeaRegistry`

```solidity
modifier onlyIdeaRegistry();
```

@notice Restricts function to addresses with IREGISTRY_ROLE
 @dev Used for cross-contract IdeaRegistry calls
 
 @custom:reverts NotIdeaRegistry If caller doesn't have IREGISTRY_ROLE
 @custom:role IREGISTRY_ROLE Idea registry contract

### Modifier: `onlyReputationManager`

```solidity
modifier onlyReputationManager();
```

@notice Restricts function to addresses with REPUTATION_MANAGER_ROLE
 @dev Used by ReputationSystem functions
 
 @custom:reverts NotReputationManager If caller doesn't have REPUTATION_MANAGER_ROLE
 @custom:role REPUTATION_MANAGER_ROLE Reputation system contract

### Modifier: `onlyCurator`

```solidity
modifier onlyCurator();
```

@notice Restricts function to addresses with CURATOR_ROLE
 @dev Used by IdeaRegistry.markLowQuality() for content curation
 
 @custom:reverts NotCurator If caller doesn't have CURATOR_ROLE
 @custom:role CURATOR_ROLE Content curator (earned through voting progression)
 @custom:progression Requires 20 winning votes to earn this role

### Modifier: `onlyReviewer`

```solidity
modifier onlyReviewer();
```

@notice Restricts function to addresses with REVIEWER_ROLE
 @dev Used by IdeaRegistry.addReview() for idea reviews
 
 @custom:reverts NotReviewer If caller doesn't have REVIEWER_ROLE
 @custom:role REVIEWER_ROLE Idea reviewer (earned through voting progression)
 @custom:progression Requires 60 winning votes to earn this role

### Modifier: `onlyAdmin`

```solidity
modifier onlyAdmin();
```

@notice Restricts function to addresses with DEFAULT_ADMIN_ROLE
 @dev Used for administrative functions across all contracts
 
 @custom:reverts NotAdmin If caller doesn't have DEFAULT_ADMIN_ROLE
 @custom:role DEFAULT_ADMIN_ROLE System administrator
 @custom:warning Admin has full control over contract parameters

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

- `error InvalidInitialization()`
- `error NotInitializing()`
- `event Initialized(uint64 version)`
