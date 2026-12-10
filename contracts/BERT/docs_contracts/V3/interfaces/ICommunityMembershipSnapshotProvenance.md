# ICommunityMembershipSnapshotProvenance

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityMembershipSnapshotProvenance.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `edbd4edd3161722deb685ea81debf6b632f1b517930e3c12480e56e76be85e89`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityMembershipSnapshotProvenance

Kind: **interface**.

@title ICommunityMembershipSnapshotProvenance
 @notice Birth records for modules actually constructed by one snapshot deployer.
 @dev Not a certificate of Community identity, Hub authenticity or spend authority.

### Event: `SnapshotMembershipDeployed`

```solidity
event SnapshotMembershipDeployed(
        address indexed module,
        address indexed hub,
        address indexed caller,
        bytes32 constructionHash
    );
```

@notice Records the exact constructor input after successful module creation.
 @param module Newly deployed snapshot module.
 @param hub Immutable lifecycle caller supplied to its constructor.
 @param caller Actual deployer caller; this is not an authorization endorsement.
 @param constructionHash keccak256(abi.encode(all eight constructor arguments)).

### Function: `deploymentHash`

```solidity
function deploymentHash(address module) external view returns (bytes32);
```

@notice Module address to constructor-input commitment recorded only by this constructor helper.
 @dev There is no import, overwrite, deletion or retroactive registration path.
 @param module Snapshot membership module address whose construction record is queried.
 @return Module address to constructor-input commitment recorded only by this constructor helper.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event SnapshotMembershipDeployed(address indexed module, address indexed hub, address indexed caller, bytes32 constructionHash)`
