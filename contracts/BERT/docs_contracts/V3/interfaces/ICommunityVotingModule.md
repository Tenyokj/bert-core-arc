# ICommunityVotingModule

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityVotingModule.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `8e8e31116046874675a888fa71af22527c716a9d7d998fec436827b1c06da542`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)

## ICommunityVotingModule

Kind: **interface**.

@notice Read surface used by Treasury and membership exit checks.

### Function: `getBinaryVote`

```solidity
function getBinaryVote(uint256 proposalId, address voter)
        external
        view
        returns (CommunityTypes.VoteChoice choice, uint256 stake);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `hasExitBlockingObligation`

```solidity
function hasExitBlockingObligation(address member) external view returns (bool);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.
