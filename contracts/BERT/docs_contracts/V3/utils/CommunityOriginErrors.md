# CommunityOriginErrors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/utils/CommunityOriginErrors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `fe46c2f796936909c494befc7c7d398fa2507083273669e6d6defe5a5c9115b4`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## InvalidCommunityOrigin

@notice Factory reservation, creator/configuration, frozen construction dependencies or resulting module record is invalid.

```solidity
error InvalidCommunityOrigin();
```

## CommunityOriginRequired

@notice Hub was not constructed here or is not activated with the recorded Factory Treasury.

```solidity
error CommunityOriginRequired();
```

## CommunityHubDeploymentFailed

@notice EVM CREATE did not return a newly deployed Hub address.

```solidity
error CommunityHubDeploymentFailed();
```

## CommunitySnapshotDeployerMismatch

@notice Factory membership helper bytecode differs from the compiled snapshot helper.
 @param actualHash Runtime bytecode hash of the supplied membership helper.
 @param expectedHash Runtime bytecode hash of the compiled reviewed snapshot helper.

```solidity
error CommunitySnapshotDeployerMismatch(bytes32 actualHash, bytes32 expectedHash);
```
