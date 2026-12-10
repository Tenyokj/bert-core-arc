# IVoterProgression

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IVoterProgression.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `b1a9b8474334b83217c0071b1106ab3c3a44bd32a2f12a9a9c2cac0ba8efe931`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [extensions/Roles/RolesRegistryUpgradeable.sol](../extensions/Roles/RolesRegistryUpgradeable.md)

## IVoterProgression

Kind: **interface**.

@title IVoterProgression
 @notice Interface for VoterProgression contract that tracks voter progression and grants roles
 @dev Manages role progression system where voters earn CURATOR_ROLE and REVIEWER_ROLE based on successful votes

### Event: `ProgressionReset`

```solidity
event ProgressionReset(address indexed voter);
```

@notice Emitted when a voter's progression is reset by admin

### Event: `WinningVoteRegistered`

```solidity
event WinningVoteRegistered(address indexed voter, uint256 totalWinningVotes);
```

@notice Emitted when a winning vote is registered for a voter
 @param voter Address of the voter
 @param totalWinningVotes New total count of winning votes for the voter

### Event: `RoleGranted`

```solidity
event RoleGranted(address indexed voter, bytes32 role);
```

@notice Emitted when a role is granted to a voter
 @param voter Address of the voter receiving the role
 @param role Role that was granted (CURATOR_ROLE or REVIEWER_ROLE)

### Function: `registerWinningVote`

```solidity
function registerWinningVote(address voter) external;
```

@notice Register a winning vote for a voter
 @dev Can only be called by contracts with VOTING_ROLE (typically VotingSystem)
 @param voter Address of the voter to register the winning vote for

### Function: `getWinningVotes`

```solidity
function getWinningVotes(address voter) external view returns (uint256);
```

@notice Gets the total number of winning votes for a specific voter
 @param voter Address of the voter to query
 @return uint256 Total number of winning votes for the voter

### Function: `hasRoleCurator`

```solidity
function hasRoleCurator(address voter) external view returns (bool);
```

@notice Checks if a voter has been granted CURATOR_ROLE through progression
 @param voter Address of the voter to check
 @return bool True if voter has been granted CURATOR_ROLE via progression system

### Function: `hasRoleReviewer`

```solidity
function hasRoleReviewer(address voter) external view returns (bool);
```

@notice Checks if a voter has been granted REVIEWER_ROLE through progression
 @param voter Address of the voter to check
 @return bool True if voter has been granted REVIEWER_ROLE via progression system

### Function: `getProgressionStatus`

```solidity
function getProgressionStatus(address voter) 
        external 
        view 
        returns (
            uint256 winningVotes,
            bool isCurator,
            bool isReviewer,
            uint256 votesToCurator,
            uint256 votesToReviewer
        );
```

@notice Gets the current progression status for a voter
 @param voter Address of the voter to query
 @return winningVotes Current number of winning votes
 @return isCurator True if voter has CURATOR_ROLE from progression
 @return isReviewer True if voter has REVIEWER_ROLE from progression
 @return votesToCurator Votes needed to reach CURATOR_THRESHOLD (0 if already curator)
 @return votesToReviewer Votes needed to reach REVIEWER_THRESHOLD (0 if already reviewer)

### Function: `qualifiesForCurator`

```solidity
function qualifiesForCurator(address voter) external view returns (bool);
```

@notice Checks if a voter qualifies for CURATOR_ROLE based on current vote count
 @param voter Address of the voter to check
 @return bool True if voter qualifies for CURATOR_ROLE (has enough votes and not already granted)

### Function: `qualifiesForReviewer`

```solidity
function qualifiesForReviewer(address voter) external view returns (bool);
```

@notice Checks if a voter qualifies for REVIEWER_ROLE based on current vote count
 @param voter Address of the voter to check
 @return bool True if voter qualifies for REVIEWER_ROLE (has enough votes and not already granted)

### Function: `grantCuratorRole`

```solidity
function grantCuratorRole(address voter) external;
```

@notice Force grant CURATOR_ROLE to an address (admin override)
 @dev Can only be called by contract owner or admin with appropriate role
 @param voter Address to grant CURATOR_ROLE to

### Function: `grantReviewerRole`

```solidity
function grantReviewerRole(address voter) external;
```

@notice Force grant REVIEWER_ROLE to an address (admin override)
 @dev Can only be called by contract owner or admin with appropriate role
 @param voter Address to grant REVIEWER_ROLE to

### Function: `resetProgression`

```solidity
function resetProgression(address voter) external;
```

@notice Reset a voter's progression (emergency/admin function)
 @dev Removes all progression data and revokes granted roles
 @param voter Address of the voter to reset

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event ProgressionReset(address indexed voter)`
- `event RoleGranted(address indexed voter, bytes32 role)`
- `event WinningVoteRegistered(address indexed voter, uint256 totalWinningVotes)`
