# VoterProgressionUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../extensions/VoterProgressionUpgradeable.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `a0e50af619c1bbc26ae9b105fbdd7d5d5b9c7113cd8909850c6d26ccd29129aa`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- [interfaces/IVoterProgression.sol](../interfaces/IVoterProgression.md)
- [extensions/Roles/RolesAwareUpgradeable.sol](Roles/RolesAwareUpgradeable.md)
- [utils/Errors.sol](../utils/Errors.md)

## VoterProgressionUpgradeable

Kind: **contract**. Inherits: `Initializable`, `RolesAwareUpgradeable`, `IVoterProgression`.

@title VoterProgression
 @notice Tracks voter progression and grants roles based on winning vote count
 @dev Manages role progression system where voters earn CURATOR_ROLE and REVIEWER_ROLE based on successful votes
 @dev Upgradeable
 
 @custom:version 1.0.0

### State: `CURATOR_THRESHOLD`

```solidity
uint256 public constant CURATOR_THRESHOLD = 20
```

@notice Number of winning votes required to earn CURATOR_ROLE

### State: `REVIEWER_THRESHOLD`

```solidity
uint256 public constant REVIEWER_THRESHOLD = 60
```

@notice Number of winning votes required to earn REVIEWER_ROLE

### State: `_winningVotes`

```solidity
mapping(address => uint256) private _winningVotes
```

@dev Mapping from voter address to their total winning vote count

### State: `_curatorGranted`

```solidity
mapping(address => bool) private _curatorGranted
```

@dev Mapping from voter address to CURATOR_ROLE grant status

### State: `_reviewerGranted`

```solidity
mapping(address => bool) private _reviewerGranted
```

@dev Mapping from voter address to REVIEWER_ROLE grant status

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize(address _rolesRegistry) public initializer;
```

@notice Initializes the VoterProgression contract
 @param _rolesRegistry Address of the RolesRegistry contract

### Function: `registerWinningVote`

```solidity
function registerWinningVote(address voter) external onlyVotingSystem;
```

@notice Register a winning vote for a voter
 @dev Can only be called by contracts with VOTING_ROLE (typically VotingSystem)
 @param voter Address of the voter to register the winning vote for
 @custom:emits WinningVoteRegistered
 @custom:emits RoleGranted (if thresholds reached)
 @custom:requires Caller must have VOTING_ROLE
 @custom:requires voter cannot be zero address

### Function: `_checkAndGrantRoles`

```solidity
function _checkAndGrantRoles(address voter) internal;
```

@notice Internal function to check and grant roles based on vote thresholds
 @dev Grants CURATOR_ROLE at 120 winning votes and REVIEWER_ROLE at 350 winning votes
 @param voter Address of the voter to check and potentially grant roles to
 @custom:emits RoleGranted (if roles are granted)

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
function grantCuratorRole(address voter) external onlyAdmin;
```

@notice Force grant CURATOR_ROLE to an address (admin override)
 @param voter Address to grant CURATOR_ROLE to
 @custom:emits RoleGranted
 @custom:requires Caller must have DEFAULT_ADMIN_ROLE

### Function: `grantReviewerRole`

```solidity
function grantReviewerRole(address voter) external onlyAdmin;
```

@notice Force grant REVIEWER_ROLE to an address (admin override)
 @param voter Address to grant REVIEWER_ROLE to
 @custom:emits RoleGranted
 @custom:requires Caller must have DEFAULT_ADMIN_ROLE

### Function: `resetProgression`

```solidity
function resetProgression(address voter) external onlyAdmin;
```

@notice Reset a voter's progression (emergency/admin function)
 @param voter Address of the voter to reset
 @custom:emits ProgressionReset
 @custom:requires Caller must have DEFAULT_ADMIN_ROLE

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

- `error AlreadyCurator(address voter)`
- `error AlreadyReviewer(address voter)`
- `error InvalidInitialization()`
- `error NoProgressionToReset(address voter)`
- `error NotAdmin()`
- `error NotInitializing()`
- `error NotVotingSystem()`
- `error ZeroAddress(string paramName)`
- `event Initialized(uint64 version)`
- `event ProgressionReset(address indexed voter)`
- `event RoleGranted(address indexed voter, bytes32 role)`
- `event WinningVoteRegistered(address indexed voter, uint256 totalWinningVotes)`
