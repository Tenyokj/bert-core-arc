# ICommunitySnapshotHubDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunitySnapshotHubDeployer.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `dca930223afcf29324046474ad08a332c3c68800a889a664fe729b768c5915fb`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## ICommunitySnapshotHubDeployer

Kind: **interface**.

@title ICommunitySnapshotHubDeployer
 @notice Construction records from one explicitly trusted, fixed Hub deployer.

### Event: `SnapshotHubDeployed`

```solidity
event SnapshotHubDeployed(
        uint256 indexed communityId,
        address indexed hub,
        address indexed creator,
        address membership,
        bytes32 configurationHash
    );
```

@notice Emitted only for a genuine Hub constructed here with its recorded membership and exact reserved configuration.
 @param communityId Nonzero Factory reservation ID; distinct from Community request directory IDs.
 @param hub Hub address recorded by this exact provenance deployment.
 @param creator Actual Factory reservation creator authorized to construct its Hub.
 @param membership Snapshot membership module constructed and recorded with this Hub.
 @param configurationHash Chain/instance-bound hash of token, fixed terms and every milestone.

### Function: `deployHub`

```solidity
function deployHub(uint256 communityId, CommunityTypes.CommunityConfig calldata config) external returns (address hub);
```

@notice Recorded reservation creator constructs a genuine linked Hub with the exact reserved configuration and frozen infrastructure; Factory activation remains separate.
 @param communityId Nonzero Factory reservation ID; distinct from Community request directory IDs.
 @param config Exact previously reserved Community configuration, including initial roles and timings.
 @return hub Recorded reservation creator constructs a genuine linked Hub with the exact reserved configuration and frozen infrastructure; Factory activation remains separate.

### Function: `membershipOf`

```solidity
function membershipOf(address hub) external view returns (address membership);
```

@notice Returns recorded membership only after the actual Factory binds that Hub and marks its Treasury active; unknown/unactivated records revert.
 @param hub Hub address recorded by this exact provenance deployment.
 @return membership Recorded snapshot-capable membership of the authenticated Community.

### Function: `communityIdOf`

```solidity
function communityIdOf(address hub) external view returns (uint256);
```

@notice Recorded Hub to its Factory reservation ID; zero means this origin did not construct it.
 @param hub Hub address recorded by this exact provenance deployment.
 @return Recorded Hub to its Factory reservation ID; zero means this origin did not construct it.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event SnapshotHubDeployed(uint256 indexed communityId, address indexed hub, address indexed creator, address membership, bytes32 configurationHash)`
