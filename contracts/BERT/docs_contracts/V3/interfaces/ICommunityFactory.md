# ICommunityFactory

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityFactory.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `b23815cca4401576bdb743a4beee27b2259847f13d1b7a940c80b32a8a9b7417`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## ICommunityFactory

Kind: **interface**.

@title ICommunityFactory
 @notice Registry and deployment entrypoint for BERT V3 communities.

### Function: `humanVerifier`

```solidity
function humanVerifier() external view returns (address);
```

@notice Returns the protocol-wide proof-of-personhood verifier required by new communities.
 @return Verifier contract address fixed when the Factory proxy is initialized.

### Function: `membershipModuleDeployer`

```solidity
function membershipModuleDeployer() external view returns (address);
```

@notice Fixed V3.1 module deployer boundaries used by every new CommunityHub.

### Function: `proposalModuleDeployer`

```solidity
function proposalModuleDeployer() external view returns (address);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `votingModuleDeployer`

```solidity
function votingModuleDeployer() external view returns (address);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `milestoneModuleDeployer`

```solidity
function milestoneModuleDeployer() external view returns (address);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `CommunityTreasuryCreated`

```solidity
event CommunityTreasuryCreated(
        uint256 indexed communityId,
        address indexed creator,
        address treasury,
        bytes32 configHash,
        string name,
        string metadataURI
    );
```

@notice Emitted when Factory deploys and reserves a Treasury for a new community.
 @param communityId Monotonic Factory-assigned community identifier.
 @param creator Account that created the community.
 @param configHash Hash of the immutable configuration that a later Hub must match.
 @param treasury Deployed CommunityTreasury address.
 @param name Community display name.
 @param metadataURI Offchain community metadata.

### Event: `CommunityCreated`

```solidity
event CommunityCreated(uint256 indexed communityId, address indexed creator, address indexed hub, address treasury);
```

@notice Emitted when the community creator links their validated Hub to its reserved Treasury.
 @param communityId Factory-assigned community identifier.
 @param creator Community creator that completed activation.
 @param hub Validated CommunityHub address.
 @param treasury Previously reserved CommunityTreasury address.

### Function: `createCommunity`

```solidity
function createCommunity(CommunityTypes.CommunityConfig calldata config_)
        external
        returns (uint256 communityId, address treasury);
```

@notice Deploys and reserves a Treasury for an independently governed BERT V3 community.
 @dev The creator then deploys CommunityHub directly and calls activateCommunity. This avoids
 embedding the large CommunityHub creation bytecode in a deployer contract.
 @param config_ Immutable configuration selected by the community creator.
 @return communityId Factory-assigned community identifier.
 @return treasury Deployed CommunityTreasury address.

### Function: `activateCommunity`

```solidity
function activateCommunity(uint256 communityId, address hub) external;
```

@notice Verifies and links a directly deployed CommunityHub to a pending community Treasury.
 @param communityId Factory-assigned pending community identifier.
 @param hub CommunityHub deployed by the recorded creator with the reserved Treasury address.

### Function: `getCommunity`

```solidity
function getCommunity(uint256 communityId)
        external
        view
        returns (CommunityTypes.CommunityDeployment memory);
```

@notice Returns the deployment record for a community.
 @param communityId Factory-assigned community identifier.

### Function: `getCreatorCommunityIds`

```solidity
function getCreatorCommunityIds(address creator) external view returns (uint256[] memory);
```

@notice Returns the Factory IDs created by one account.
 @param creator Community creator address.

### Function: `isActiveCommunityTreasury`

```solidity
function isActiveCommunityTreasury(address treasury) external view returns (bool);
```

@notice Returns whether a Treasury belongs to a fully activated BERT V3 community.
 @param treasury Treasury address being checked.
 @return True when the Treasury has been linked to its validated CommunityHub.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event CommunityCreated(uint256 indexed communityId, address indexed creator, address indexed hub, address treasury)`
- `event CommunityTreasuryCreated(uint256 indexed communityId, address indexed creator, address treasury, bytes32 configHash, string name, string metadataURI)`
