# CommunitySnapshotErrors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/utils/CommunitySnapshotErrors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `5ea3aa0168277664bf3ae247ea11fcf119a121708ea70791656f36324e06b022`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## SnapshotBlockNotPast

@notice End-of-block history requires a block strictly earlier than the current block.
 @param requestedBlock Supplied historical block that was not strictly past.
 @param currentBlock Block number observed while rejecting the query.

```solidity
error SnapshotBlockNotPast(uint256 requestedBlock, uint256 currentBlock);
```
