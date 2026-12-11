# IHumanVerifier

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IHumanVerifier.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `319719f7297bd2c0cf9a3230bc1b9bdaa4bd2061e8f7d6df3998a88c8a016604`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## IHumanVerifier

Kind: **interface**.

@title IHumanVerifier
 @notice Minimal interface for proof-of-personhood / identity gating integrations
 @dev The verifier can be backed by any provider as long as it returns whether
      a wallet satisfies the protocol's "verified human" requirement.

### Function: `isVerifiedHuman`

```solidity
function isVerifiedHuman(address account) external view returns (bool);
```

@notice Returns whether a wallet is allowed to participate as a verified human
 @param account Wallet to check
 @return bool True if the wallet passes the configured human verification policy
