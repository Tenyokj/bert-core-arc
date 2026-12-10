# CommunitySnapshotHubDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/community/CommunitySnapshotHubDeployer.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `0752eef1c1ac2a28e430f52ebe188a136d458e03d8d2e363c7c362aad1bd1135`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V3/community/CommunityFactory.sol](CommunityFactory.md)
- [V3/community/CommunityHub.sol](CommunityHub.md)
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)
- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunitySnapshotHubDeployer.sol](../interfaces/ICommunitySnapshotHubDeployer.md)
- [V3/modules/deployers/CommunityMembershipSnapshotModuleDeployer.sol](../modules/deployers/CommunityMembershipSnapshotModuleDeployer.md)
- [V3/utils/CommunityOriginErrors.sol](../utils/CommunityOriginErrors.md)

## CommunityHubCreationCode

Kind: **contract**.

@title CommunityHubCreationCode
 @notice Stores the linked Hub creation bytecode behind a STOP prefix.
 @dev Immutable bytecode storage, not a delegatecall target or executable Hub.

### Function: `constructor`

```solidity
constructor(bytes memory code);
```

@notice Returns immutable STOP-prefixed bytecode storage; this container is not a delegatecall target.
 @param code Linked Hub creation bytecode stored after a STOP prefix, not executable delegatecall logic.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error InvalidCommunityOrigin()`

## CommunitySnapshotHubDeployer

Kind: **contract**. Inherits: `ICommunitySnapshotHubDeployer`, `ReentrancyGuard`.

@title CommunitySnapshotHubDeployer
 @notice Constructs real Hubs for one reviewed Factory, without changing old Hubs.
 @dev Consumers must pin THIS trusted deployment address, not accept an arbitrary
 lookalike's getters/codehash. Factory governance and the linked AdminActions
 library remain deployment-review trust roots. No import or owner override.

### State: `MAX_CODE_CHUNK`

```solidity
uint256 private constant MAX_CODE_CHUNK = 24_575
```

@dev EIP-170 runtime limit minus the non-executable STOP prefix of each container.

### State: `factory`

```solidity
CommunityFactory public immutable factory
```

@notice Fixed reviewed Factory; its governance and configured modules remain explicit trust assumptions.

### State: `snapshotDeployer`

```solidity
address public immutable snapshotDeployer
```

@notice Exact snapshot-membership constructor helper captured from the Factory.

### State: `_creationCode`

```solidity
address private immutable _creationCode
```

@dev Immutable STOP-prefixed code container holding the linked Hub creation bytecode.

### State: `_creationCodeTail`

```solidity
address private immutable _creationCodeTail
```

@dev Optional second STOP-prefixed container; zero when the entire code fits the first.

### State: `creationCodeLength`

```solidity
uint256 public immutable creationCodeLength
```

@notice Hub creation-code byte count, excluding the storage container STOP prefix.

### State: `infrastructureHash`

```solidity
bytes32 public immutable infrastructureHash
```

@notice Commitment to the Factory membership/proposal/voting/milestone helpers and verifier.

### State: `communityIdOf`

```solidity
mapping(address => uint256) public override communityIdOf
```

@inheritdoc ICommunitySnapshotHubDeployer

### State: `_memberships`

```solidity
mapping(address => address) private _memberships
```

@dev Recorded Hub to its constructed membership module; activation is checked on reads.

### Function: `constructor`

```solidity
constructor(CommunityFactory factory_);
```

@notice Pins reviewed Factory infrastructure and linked Hub construction bytecode; old Hubs are never imported.
 @param factory_ Reviewed Factory with the exact snapshot Membership helper and frozen module/verifier dependencies.

### Function: `deployHub`

```solidity
function deployHub(
        uint256 communityId,
        CommunityTypes.CommunityConfig calldata config
    ) external nonReentrant returns (address hub);
```

@inheritdoc ICommunitySnapshotHubDeployer

### Function: `membershipOf`

```solidity
function membershipOf(address hub) external view returns (address membership);
```

@inheritdoc ICommunitySnapshotHubDeployer

### Function: `_storeCodeChunk`

```solidity
function _storeCodeChunk(bytes memory code, uint256 offset, uint256 length) private returns (address);
```

@dev Copies an internally bounded slice into a non-executable immutable container.
      Neither the source bytecode nor the offsets can be selected by an external caller.
 @param code Compiler-linked Hub creation code captured by the constructor.
 @param offset Start of this chunk in the original byte array.
 @param length Positive slice length, at most MAX_CODE_CHUNK.
 @return Immutable container address storing STOP followed by the exact slice.

### Function: `_infrastructureHash`

```solidity
function _infrastructureHash(CommunityFactory factory_) private view returns (bytes32);
```

@dev Commits to configured lifecycle deployers and human verifier; Factory governance/library identity still requires separate deployment review.
 @param factory_ Reviewed Factory with the exact snapshot Membership helper and frozen module/verifier dependencies.
 @return Hash of the current lifecycle constructor helpers and human verifier addresses.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error CommunityHubDeploymentFailed()`
- `error CommunityOriginRequired()`
- `error CommunitySnapshotDeployerMismatch(bytes32 actualHash, bytes32 expectedHash)`
- `error InvalidCommunityOrigin()`
- `error ReentrancyGuardReentrantCall()`
- `event SnapshotHubDeployed(uint256 indexed communityId, address indexed hub, address indexed creator, address membership, bytes32 configurationHash)`
