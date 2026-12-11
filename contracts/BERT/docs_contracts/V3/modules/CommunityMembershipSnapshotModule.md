# CommunityMembershipSnapshotModule

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/modules/CommunityMembershipSnapshotModule.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `ca33bfef212883148bc16a21aa074f7b440a1680e84581b79c8cff197f626abe`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/utils/structs/Checkpoints.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/math/SafeCast.sol` (external dependency; see the pinned lockfile).
- [V3/modules/CommunityMembershipModule.sol](CommunityMembershipModule.md)
- [V3/interfaces/ICommunityMembershipSnapshot.sol](../interfaces/ICommunityMembershipSnapshot.md)
- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [interfaces/IHumanVerifier.sol](../../V2/interfaces/IHumanVerifier.md)
- [V3/utils/CommunitySnapshotErrors.sol](../utils/CommunitySnapshotErrors.md)

## CommunityMembershipSnapshotModule

Kind: **contract**. Inherits: `CommunityMembershipModule`, `ICommunityMembershipSnapshot`.

@title CommunityMembershipSnapshotModule
 @notice Membership extension recording complete historical external-vote eligibility.
 @dev Only newly deployed modules record this history. A legacy module cannot be
 backfilled, replaced, or upgraded through this extension. No new mutation
 authority, role rule, token transfer or exit lock is introduced.
 @custom:version 1.2.0

### State: `snapshotSchema`

```solidity
bytes32 public constant override snapshotSchema = keccak256(
        "BERT_ELIGIBILITY_ACTIVE_MEMBER_WITHOUT_PENDING_EXIT_V1"
    )
```

@notice Hash identifying active-Member-without-pending-exit eligibility semantics, not an external certification.

### State: `snapshotStartBlock`

```solidity
uint256 public immutable override snapshotStartBlock
```

@notice First block for which this newly deployed module records actual membership history.

### State: `_eligibilityHistory`

```solidity
mapping(address => Checkpoints.Trace208) private _eligibilityHistory
```

@dev Per-address end-of-block eligibility checkpoints; absent history reads as ineligible.

### State: `_eligibleCountHistory`

```solidity
Checkpoints.Trace208 private _eligibleCountHistory
```

@dev Complete end-of-block eligible count, not only registered voters or active applicants.

### Function: `constructor`

```solidity
constructor(
        address hub_,
        ICommunityTreasury treasury_,
        IHumanVerifier humanVerifier_,
        uint256 entryStakeUSDC_,
        uint256 membershipExitCooldown_,
        uint256 validatorProposalPointsThreshold_,
        address[] memory initialAdmins,
        address[] memory initialValidators
    ) CommunityMembershipModule(
        hub_,
        treasury_,
        humanVerifier_,
        entryStakeUSDC_,
        membershipExitCooldown_,
        validatorProposalPointsThreshold_,
        initialAdmins,
        initialValidators
    );
```

@notice Creates new stake-backed membership and starts complete eligibility history at its birth block.
 @param hub_ Sole lifecycle caller, unchanged from the original module.
 @param treasury_ Membership stake custodian.
 @param humanVerifier_ Verifier used by the original join path.
 @param entryStakeUSDC_ Required membership stake in token-native units.
 @param membershipExitCooldown_ Pause-adjusted cooldown used for exits.
 @param validatorProposalPointsThreshold_ Existing validator eligibility threshold.
 @param initialAdmins Initial admins, excluded from member eligibility.
 @param initialValidators Initial validators, excluded from member eligibility.

### Function: `eligibleMemberCount`

```solidity
function eligibleMemberCount() external view returns (uint256);
```

@inheritdoc ICommunityMembershipSnapshot

### Function: `isEligibleMember`

```solidity
function isEligibleMember(address account) external view returns (bool);
```

@inheritdoc ICommunityMembershipSnapshot

### Function: `getPastEligibleMember`

```solidity
function getPastEligibleMember(address account, uint256 blockNumber) external view returns (bool eligible);
```

@inheritdoc ICommunityMembershipSnapshot

### Function: `getPastEligibleMemberCount`

```solidity
function getPastEligibleMemberCount(uint256 blockNumber) external view returns (uint256 count);
```

@inheritdoc ICommunityMembershipSnapshot

### Function: `_afterMembershipUpdate`

```solidity
function _afterMembershipUpdate(address account) internal override;
```

@dev Observes successful base lifecycle changes and checkpoints both address eligibility and full count; same-block writes coalesce.
 @param account Address whose membership/role/roster status is queried.

### Function: `_pastBlockKey`

```solidity
function _pastBlockKey(uint256 blockNumber) private view returns (uint48);
```

@dev Rejects current/future history reads and casts a strictly past block into the checkpoint key width.
 @param blockNumber Strictly past end-of-block key; before module birth there is no recorded eligibility.
 @return Valid strictly past block number encoded as a uint48 checkpoint key.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AdminValidatorRoleConflict(address account)`
- `error AlreadyCommunityMember(address account)`
- `error CannotRemoveLastAdmin()`
- `error CheckpointUnorderedInsertion()`
- `error CommunityV31ModulesAlreadyConfigured()`
- `error ExitAlreadyRequested(address account)`
- `error ExitCooldownNotFinished(uint256 availableAt)`
- `error ExitNotRequested(address account)`
- `error HumanVerificationRequired(address voter)`
- `error InvalidCommunityConfig(string field)`
- `error MembershipExitBlocked(address account)`
- `error NotCommunityHub(address caller)`
- `error NotCommunityMember(address account)`
- `error RoleAlreadyAssigned(address account)`
- `error RoleNotAssigned(address account)`
- `error SafeCastOverflowedUintDowncast(uint8 bits, uint256 value)`
- `error SnapshotBlockNotPast(uint256 requestedBlock, uint256 currentBlock)`
- `error ZeroAddress(string paramName)`
- `event AdminAdded(address indexed account)`
- `event AdminRemoved(address indexed account)`
- `event EligibleMemberCheckpoint(address indexed account, bool eligible, uint256 eligibleCount, uint256 indexed blockNumber)`
- `event MemberJoined(address indexed member, uint256 stake)`
- `event MembershipExitRequested(address indexed member, uint256 availableAt)`
- `event MembershipExited(address indexed member, uint256 stake)`
- `event OperationalModulesConfigured(address indexed proposalModule, address indexed votingModule)`
- `event ProposalPointAwarded(uint256 indexed proposalId, address indexed member, uint256 totalPoints)`
- `event ValidatorAdded(address indexed account)`
- `event ValidatorEligibilityReached(address indexed member, uint256 totalPoints)`
- `event ValidatorRemoved(address indexed account)`
