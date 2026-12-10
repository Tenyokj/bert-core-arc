# CommunityFactory

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/community/CommunityFactory.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `fc821f7cb1317bf8821a0700c90eb771219132aa9b9386dc1dda2239c3c754e7`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- [V3/interfaces/ICommunityFactory.sol](../interfaces/ICommunityFactory.md)
- [V3/interfaces/ICommunityHub.sol](../interfaces/ICommunityHub.md)
- [V3/interfaces/ICommunityHubV31.sol](../interfaces/ICommunityHubV31.md)
- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityTreasuryDeployer.sol](../interfaces/ICommunityTreasuryDeployer.md)
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)
- [interfaces/IHumanVerifier.sol](../../V2/interfaces/IHumanVerifier.md)
- [utils/Errors.sol](../../V2/utils/Errors.md)
- [V3/utils/CommunityErrors.sol](../utils/CommunityErrors.md)

## CommunityFactory

Kind: **contract**. Inherits: `Initializable`, `ICommunityFactory`.

@title CommunityFactory
 @notice Reserves treasuries, verifies direct Hub deployments, and indexes independent BERT V3 communities.
 @dev Direct Hub deployment avoids storing CommunityHub creation bytecode in a contract exceeding EVM size limits.
 This contract never owns a community after deployment and has no withdrawal or governance authority.
 
 @custom:version 2.0.0

### State: `communityTreasuryDeployer`

```solidity
ICommunityTreasuryDeployer public communityTreasuryDeployer
```

@notice Deployer that creates isolated CommunityTreasury contracts for this Factory proxy.
 @dev Stored rather than immutable because a Transparent proxy executes this implementation by delegatecall.

### State: `humanVerifier`

```solidity
address public humanVerifier
```

@notice Protocol-wide PoP verifier that every community created through this Factory must use.

### State: `membershipModuleDeployer`

```solidity
address public membershipModuleDeployer
```

@notice Stateless V3.1 module deployment boundaries fixed for all Factory communities.

### State: `proposalModuleDeployer`

```solidity
address public proposalModuleDeployer
```

Visibility: public. No field-level NatSpec is present.

### State: `votingModuleDeployer`

```solidity
address public votingModuleDeployer
```

Visibility: public. No field-level NatSpec is present.

### State: `milestoneModuleDeployer`

```solidity
address public milestoneModuleDeployer
```

Visibility: public. No field-level NatSpec is present.

### State: `communityCount`

```solidity
uint256 public communityCount
```

@notice Last assigned monotonic community identifier.

### State: `communities`

```solidity
mapping(uint256 communityId => CommunityTypes.CommunityDeployment deployment) private communities
```

@notice Deployment record by Factory-assigned community identifier.

### State: `communityIdsByCreator`

```solidity
mapping(address creator => uint256[] communityIds) private communityIdsByCreator
```

@notice All community identifiers created by each creator address.

### State: `communityIdByHub`

```solidity
mapping(address hub => uint256 communityId) public communityIdByHub
```

@notice Reverse lookup from an activated CommunityHub to its community identifier.

### State: `communityIdByTreasury`

```solidity
mapping(address treasury => uint256 communityId) public communityIdByTreasury
```

@notice Reverse lookup from a reserved CommunityTreasury to its community identifier.

### State: `configHashByCommunityId`

```solidity
mapping(uint256 communityId => bytes32 configHash) public configHashByCommunityId
```

@notice Immutable configuration hash expected from the Hub for each reserved community.

### Function: `constructor`

```solidity
constructor();
```

@notice Locks the implementation contract so only the proxy may be initialized.

### Function: `initialize`

```solidity
function initialize(
        ICommunityTreasuryDeployer communityTreasuryDeployer_,
        address humanVerifier_,
        address membershipModuleDeployer_,
        address proposalModuleDeployer_,
        address votingModuleDeployer_,
        address milestoneModuleDeployer_
    ) external initializer;
```

@notice Initializes the CommunityFactory Transparent proxy.
 @param communityTreasuryDeployer_ Contract that deploys CommunityTreasury instances.
 @param humanVerifier_ Shared BERT proof-of-personhood verifier for all Factory communities.

### Function: `createCommunity`

```solidity
function createCommunity(CommunityTypes.CommunityConfig calldata config_)
        external
        override
        returns (uint256 communityId, address treasury);
```

@notice Deploys and reserves a Treasury for a creator's CommunityHub deployment.
 @dev The caller must later deploy a Hub with the exact config hash and activate it themselves.
 @param config_ Immutable configuration selected by the community creator.
 @return communityId Factory-assigned community identifier.
 @return treasury Newly deployed, pending CommunityTreasury address.

### Function: `activateCommunity`

```solidity
function activateCommunity(uint256 communityId, address hub) external override;
```

@notice Verifies and activates the creator's directly deployed CommunityHub.
 @dev Matching creator, reserved Treasury, and full configuration hash prevent attaching an
 arbitrary Hub or changing immutable community parameters between both deployment steps.
 @param communityId Factory-assigned pending community identifier.
 @param hub Directly deployed CommunityHub address.

### Function: `getCommunity`

```solidity
function getCommunity(uint256 communityId)
        external
        view
        override
        returns (CommunityTypes.CommunityDeployment memory);
```

@notice Returns a Factory deployment record.
 @param communityId Existing Factory-assigned community identifier.
 @return Deployment record with creator, Hub, Treasury, and creation time.

### Function: `getCreatorCommunityIds`

```solidity
function getCreatorCommunityIds(address creator)
        external
        view
        override
        returns (uint256[] memory);
```

@notice Returns all communities created by one address.
 @param creator Community creator address to inspect.
 @return Factory-assigned community identifiers in creation order.

### Function: `isActiveCommunityTreasury`

```solidity
function isActiveCommunityTreasury(address treasury) external view override returns (bool);
```

@notice Returns whether a Treasury belongs to a fully activated community.
 @dev FundingPoolUpgradeable uses this view before accepting V3 protocol-reserve inflows.
 @param treasury Treasury address to verify.
 @return True when Factory has linked the Treasury to its validated CommunityHub.

### Function: `_requireContract`

```solidity
function _requireContract(address candidate, string memory name) private view;
```

@notice Reserved storage slots for future CommunityFactory proxy upgrades.
 @dev Do not reorder existing storage variables; consume slots only by appending new state.

### State: `__gap`

```solidity
uint256[45] private __gap
```

Visibility: private. No field-level NatSpec is present.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error CommunityAlreadyActivated(uint256 communityId)`
- `error HumanVerificationRequired(address voter)`
- `error InvalidCommunityHub(address hub)`
- `error InvalidId(string idType)`
- `error InvalidInitialization()`
- `error InvalidParameter(string paramName, string reason)`
- `error NotCommunityCreator(uint256 communityId, address caller)`
- `error NotInitializing()`
- `error ZeroAddress(string paramName)`
- `event CommunityCreated(uint256 indexed communityId, address indexed creator, address indexed hub, address treasury)`
- `event CommunityTreasuryCreated(uint256 indexed communityId, address indexed creator, address treasury, bytes32 configHash, string name, string metadataURI)`
- `event Initialized(uint64 version)`
