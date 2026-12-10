# ICommunityMembershipModule

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityMembershipModule.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `a577637e911cf0397bd6a40ad4932f87e1f0d09eab8c8ad0117c0fe973d00f46`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## ICommunityMembershipModule

Kind: **interface**.

No declaration-level NatSpec is present; inspect the linked implementation and integration documentation.

### Function: `isAdmin`

```solidity
function isAdmin(address account) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `adminRoleNonce`

```solidity
function adminRoleNonce(address account) external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `isValidator`

```solidity
function isValidator(address account) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `isActiveMember`

```solidity
function isActiveMember(address account) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `hasPendingExit`

```solidity
function hasPendingExit(address account) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `getMember`

```solidity
function getMember(address account) external view returns (CommunityTypes.MemberInfo memory);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `adminCount`

```solidity
function adminCount() external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `validatorCount`

```solidity
function validatorCount() external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `unresolvedObligationCount`

```solidity
function unresolvedObligationCount(address account) external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `addObligation`

```solidity
function addObligation(address account) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `clearObligation`

```solidity
function clearObligation(address account) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `awardProposalPoint`

```solidity
function awardProposalPoint(uint256 proposalId, address account) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
