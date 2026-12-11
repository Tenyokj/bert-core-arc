# ICommunityAdminNonce

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ICommunityAdminNonce.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `c2700505c353b193de5936069c1155ed75e4f5379f9b195f954c6b1e353a560a`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ICommunityAdminNonce

Kind: **interface**.

@title ICommunityAdminNonce
 @notice Genuine V3 Hub role incarnation; removing/readding an Admin changes it.

### Function: `adminRoleNonce`

```solidity
function adminRoleNonce(address account) external view returns (uint256);
```

@notice Returns Admin role incarnation; removing and readding an Admin invalidates its old approval nonce.
 @param account Address whose membership/role/roster status is queried.
 @return Returns Admin role incarnation; removing and readding an Admin invalidates its old approval nonce.
