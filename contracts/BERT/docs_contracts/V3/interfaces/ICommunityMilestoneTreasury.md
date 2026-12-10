# ICommunityMilestoneTreasury

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityMilestoneTreasury.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `c3f7ab5be06f0c867f7b8f3e69a48ea934cc184493b043f33555ec93f8d252d6`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityMilestoneTreasury

Kind: **interface**.

@notice Narrow V3.1 execution-plan custody surface.

### Function: `reserveExecutionPlan`

```solidity
function reserveExecutionPlan(uint256 planId, uint256 amount) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `releaseExecutionTranche`

```solidity
function releaseExecutionTranche(uint256 planId, address recipient, uint256 amount) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `seedExecutionPlanRefund`

```solidity
function seedExecutionPlanRefund(uint256 planId, uint256 amount) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `claimExecutionPlanRefund`

```solidity
function claimExecutionPlanRefund(uint256 planId, address recipient, uint256 amount) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
