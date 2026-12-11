# RolesRegistryUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../extensions/Roles/RolesRegistryUpgradeable.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `bff052099af09b6a12e9da7275342d7c9ad90f6eda41b4be1c81af5e5135b2db`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol` (external dependency; see the pinned lockfile).
- [interfaces/IRoles.sol](../../interfaces/IRoles.md)
- [utils/Errors.sol](../../utils/Errors.md)

## RolesRegistryUpgradeable

Kind: **contract**. Inherits: `AccessControlUpgradeable`, `OwnableUpgradeable`, `IRoles`.

@title Roles
 @notice Central role registry for protocol contracts
 @dev Manages role-based access control across the DAO ecosystem
 @dev Owner is responsible ONLY for assigning system roles to contracts
 @dev User roles are granted through progression systems (VoterProgression)
 @dev Upgradeable
 
 @custom:version 1.0.0

### State: `VOTING_ROLE`

```solidity
bytes32 public constant VOTING_ROLE = keccak256("VOTING_ROLE")
```

@notice Role for voting system contracts that manage voting rounds

### State: `GRANT_ROLE`

```solidity
bytes32 public constant GRANT_ROLE = keccak256("GRANT_ROLE")
```

@notice Role for grant manager contracts that handle fund distribution

### State: `DISTRIBUTOR_ROLE`

```solidity
bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR_ROLE")
```

@notice Role for distributor contracts that distribute tokens

### State: `IREGISTRY_ROLE`

```solidity
bytes32 public constant IREGISTRY_ROLE = keccak256("IREGISTRY_ROLE")
```

@notice Role for idea registry contracts that manage idea lifecycle

### State: `REPUTATION_MANAGER_ROLE`

```solidity
bytes32 public constant REPUTATION_MANAGER_ROLE = keccak256("REPUTATION_MANAGER_ROLE")
```

@notice Role for reputation system contracts that manage user reputation

### State: `AUTO_GRANT_ROLE`

```solidity
bytes32 public constant AUTO_GRANT_ROLE = keccak256("AUTO_GRANT_ROLE")
```

@notice Role for voter progression contracts that handle grant user role

### State: `CURATOR_ROLE`

```solidity
bytes32 public constant CURATOR_ROLE = keccak256("CURATOR_ROLE")
```

@notice Role for curators who can mark ideas as low quality

### State: `REVIEWER_ROLE`

```solidity
bytes32 public constant REVIEWER_ROLE = keccak256("REVIEWER_ROLE")
```

@notice Role for reviewers who can add reviews to ideas

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize() public initializer;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `grantSystemRole`

```solidity
function grantSystemRole(bytes32 role, address account)
        external
        onlyRole(DEFAULT_ADMIN_ROLE);
```

@notice Assign a system role to a contract address
 @dev ONLY for protocol setup and upgrades. Owner should only grant roles to contracts, not EOA.
 @param role System role to grant (VOTING_ROLE, GRANT_ROLE, etc.)
 @param account Contract address to grant the role to
 @custom:emits RoleGranted
 @custom:requires Caller must be contract owner
 @custom:requires role must be a valid system role
 @custom:requires account cannot be zero address

### Function: `revokeSystemRole`

```solidity
function revokeSystemRole(bytes32 role, address account)
        external
        onlyRole(DEFAULT_ADMIN_ROLE);
```

@notice Revoke a system role from a contract address
 @dev Used during protocol upgrades or contract replacements
 @param role System role to revoke
 @param account Contract address to revoke the role from
 @custom:emits RoleRevoked
 @custom:requires Caller must be contract owner
 @custom:requires role must be a valid system role
 @custom:requires account must currently have the role

### Function: `grantUserRole`

```solidity
function grantUserRole(bytes32 role, address account)
        external
        onlyRole(AUTO_GRANT_ROLE);
```

@notice Grant a user role (CURATOR_ROLE or REVIEWER_ROLE) to an address
 @dev Typically called by VoterProgression contract based on vote thresholds
 @param role User role to grant (CURATOR_ROLE or REVIEWER_ROLE)
 @param account User address to grant the role to
 @custom:emits RoleGranted
 @custom:requires Caller must have DEFAULT_ADMIN_ROLE
 @custom:requires role must be a valid user role
 @custom:requires account cannot be zero address

### Function: `revokeUserRole`

```solidity
function revokeUserRole(bytes32 role, address account)
        external
        onlyRole(DEFAULT_ADMIN_ROLE);
```

@notice Revoke a user role from an address
 @dev Can be used for disciplinary actions or corrections
 @param role User role to revoke
 @param account User address to revoke the role from
 @custom:emits RoleRevoked
 @custom:requires Caller must have DEFAULT_ADMIN_ROLE
 @custom:requires role must be a valid user role
 @custom:requires account must currently have the role

### Function: `isSystemRole`

```solidity
function isSystemRole(bytes32 role) external pure returns (bool);
```

@notice Check if a bytes32 value represents a valid system role
 @param role Role identifier to check
 @return bool True if role is a system role

### Function: `isUserRole`

```solidity
function isUserRole(bytes32 role) external pure returns (bool);
```

@notice Check if a bytes32 value represents a valid user role
 @param role Role identifier to check
 @return bool True if role is a user role

### Function: `getRoles`

```solidity
function getRoles(address account) 
        external 
        view 
        returns (bytes32[] memory roles);
```

@notice Get all roles assigned to an address
 @param account Address to query
 @return roles Array of role identifiers the address has

### Function: `hasAnyRole`

```solidity
function hasAnyRole(address account) external view returns (bool);
```

@notice Check if an address has any role in the system
 @param account Address to check
 @return bool True if address has any role (including DEFAULT_ADMIN_ROLE)

### Function: `_isSystemRole`

```solidity
function _isSystemRole(bytes32 role) internal pure returns (bool);
```

@notice Internal function to check if a role is a system role
 @param role Role identifier to check
 @return bool True if role is a system role

### Function: `_isUserRole`

```solidity
function _isUserRole(bytes32 role) internal pure returns (bool);
```

@notice Internal function to check if a role is a user role
 @param role Role identifier to check
 @return bool True if role is a user role

### Function: `_isValidRole`

```solidity
function _isValidRole(bytes32 role) internal pure returns (bool);
```

@notice Internal function to check if a role is a valid role in the system
 @param role Role identifier to check
 @return bool True if role is valid (system or user role)

### Function: `hasRole`

```solidity
function hasRole(bytes32 role, address account) 
    public 
    view 
    override(AccessControlUpgradeable, IRoles) 
    returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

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

- `error AccessControlBadConfirmation()`
- `error AccessControlUnauthorizedAccount(address account, bytes32 neededRole)`
- `error AlreadyHasRole(bytes32 role, address account)`
- `error InvalidInitialization()`
- `error InvalidSystemRole(bytes32 role)`
- `error InvalidUserRole(bytes32 role)`
- `error NotInitializing()`
- `error OwnableInvalidOwner(address owner)`
- `error OwnableUnauthorizedAccount(address account)`
- `error RoleNotFound(bytes32 role, address account)`
- `error ZeroAddress(string paramName)`
- `event Initialized(uint64 version)`
- `event OwnershipTransferred(address indexed previousOwner, address indexed newOwner)`
- `event RoleAdminChanged(bytes32 indexed role, bytes32 indexed previousAdminRole, bytes32 indexed newAdminRole)`
- `event RoleGranted(bytes32 indexed role, address indexed account, address indexed sender)`
- `event RoleRevoked(bytes32 indexed role, address indexed account, address indexed sender)`
- `event RolesInitialized(address sender)`
