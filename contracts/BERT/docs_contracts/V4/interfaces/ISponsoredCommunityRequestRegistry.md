# ISponsoredCommunityRequestRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredCommunityRequestRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `6233b67de00ad1e44982d29fa5a741271c3e0fb55cf78db6bc9490c9d4553239`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V4/libraries/V4Types.sol](../libraries/V4Types.md)

## ISponsoredCommunityRequestRegistry

Kind: **interface**.

@title ISponsoredCommunityRequestRegistry
 @notice Fixed-root directory API for new unfunded Community-sponsored policies.

### Event: `CommunityRequestRegistered`

```solidity
event CommunityRequestRegistered(uint256 indexed requestId, address indexed policy, address indexed organizer);
```

@notice Emitted for a new unfunded Community policy; its directory ID is not the underlying request ID.
 @param requestId One-based ID in this exact directory, not an ID from another registry.
 @param policy Constructed Jury/Community authority, or zero for a direct Organizer order where documented.
 @param organizer Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.

### Function: `createRequest`

```solidity
function createRequest(address community, uint256 snapshotBlock, uint256 consentExpiresAt, V4Types.RequestTerms calldata terms)
        external returns (address policy);
```

@notice Creates an unfunded Community policy and its separate underlying request using fixed origin/registry roots; does not reserve Community funds.
 @param community Fixed Community Hub whose current status/roles are consulted; identity needs an authenticated origin.
 @param snapshotBlock Strictly past end-of-block electorate cutoff, fixed before intake.
 @param consentExpiresAt Exclusive wall-clock Admin consent expiry, no later than intake close.
 @param terms Complete fixed order/request terms; validation applies before any funding.
 @return policy New unfunded ownerless Community policy address, not the underlying request address.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event CommunityRequestRegistered(uint256 indexed requestId, address indexed policy, address indexed organizer)`
