# ICommunityWinnerSnapshot

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityWinnerSnapshot.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `66b1e28483873fe15e116cd23e2261654e4be0fd29491d838faf106a733859ae`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityMilestoneVoting.sol](ICommunityMilestoneVoting.md)

## ICommunityWinnerSnapshot

Kind: **interface**. Inherits: `ICommunityMilestoneVoting`.

@notice Write surface for immutable winner-supporter snapshots.

### Function: `recordWinnerSupport`

```solidity
function recordWinnerSupport(uint256 planId, address supporter, uint256 weight) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `sealWinnerSnapshot`

```solidity
function sealWinnerSnapshot(uint256 planId, uint256 expectedTotalWeight) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `milestoneTotalWeight`

```solidity
function milestoneTotalWeight(uint256 planId) external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `snapshotSealed`

```solidity
function snapshotSealed(uint256 planId) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
