# IRoles

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IRoles.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `4406be310febd2ead5ec43db425d04f3282d66c8073befeddb16b0dbc671c2a1`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## IRoles

Kind: **interface**.

@title IRoles
 @notice Interface for Roles contract - central role registry for protocol contracts
 @dev Manages role-based access control across the DAO ecosystem
 @dev Owner is responsible ONLY for assigning system roles to contracts
 @dev User roles are granted through progression systems (VoterProgression)

### Function: `hasRole`

```solidity
function hasRole(bytes32 role, address account) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `VOTING_ROLE`

```solidity
function VOTING_ROLE() external view returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `GRANT_ROLE`

```solidity
function GRANT_ROLE() external view returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `DISTRIBUTOR_ROLE`

```solidity
function DISTRIBUTOR_ROLE() external view returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `IREGISTRY_ROLE`

```solidity
function IREGISTRY_ROLE() external view returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `REPUTATION_MANAGER_ROLE`

```solidity
function REPUTATION_MANAGER_ROLE() external view returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `CURATOR_ROLE`

```solidity
function CURATOR_ROLE() external view returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `REVIEWER_ROLE`

```solidity
function REVIEWER_ROLE() external view returns (bytes32);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `RolesInitialized`

```solidity
event RolesInitialized(address sender);
```

@notice Emmited when contract was initialized
 @param sender Address who initialized the contract

### Function: `grantSystemRole`

```solidity
function grantSystemRole(bytes32 role, address account) external;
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
function revokeSystemRole(bytes32 role, address account) external;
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
function grantUserRole(bytes32 role, address account) external;
```

@notice Grant a user role (CURATOR_ROLE or REVIEWER_ROLE) to an address
 @dev Typically called by VoterProgression contract based on vote thresholds
 @param role User role to grant (CURATOR_ROLE or REVIEWER_ROLE)
 @param account User address to grant the role to
 @custom:emits RoleGranted
 @custom:requires Caller must have AUTO_GRANT_ROLE
 @custom:requires role must be a valid user role
 @custom:requires account cannot be zero address

### Function: `revokeUserRole`

```solidity
function revokeUserRole(bytes32 role, address account) external;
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
function getRoles(address account) external view returns (bytes32[] memory roles);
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

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event RolesInitialized(address sender)`
