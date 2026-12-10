# ICommunityTrancheGovernance

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityTrancheGovernance.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `337766867001c4d0ff0669abd2986eb90ee97ce0ca3ce885263052b36377fc8a`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityTrancheGovernance

Kind: **interface**.

@notice Narrow Hub authority used to validate execution-tranche approvals.

### Function: `adminApprovalThreshold`

```solidity
function adminApprovalThreshold() external view returns (uint256);
```

@notice Immutable number of distinct current Admin approvals required.

### Function: `isAdminAccount`

```solidity
function isAdminAccount(address account) external view returns (bool);
```

@notice Whether the wallet currently holds the Community Admin role.

### Function: `adminRoleNonce`

```solidity
function adminRoleNonce(address account) external view returns (uint256);
```

@notice Role-incarnation nonce; changes on both removal and reappointment.
