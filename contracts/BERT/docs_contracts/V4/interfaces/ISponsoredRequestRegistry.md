# ISponsoredRequestRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredRequestRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `4fe0b9384c28ba764c25cc7539cfa3480fdaa070f0e2d8906a321add4c424d5b`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V4/interfaces/ISponsoredRequest.sol](ISponsoredRequest.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)

## ISponsoredRequestRegistry

Kind: **interface**.

@title ISponsoredRequestRegistry
 @notice Permissionless directory of isolated request instances, never a shared pool.

### Event: `RequestCreated`

```solidity
event RequestCreated(uint256 indexed requestId, address indexed request, address indexed organizer, bytes32 requestHash);
```

@notice Emitted for a newly constructed unfunded directory entry, not proof of funding or public canonical identity.
 @param requestId One-based ID in this exact directory, not an ID from another registry.
 @param request Underlying Organizer-mode request whose authority is this ownerless Community policy.
 @param organizer Original organizer address for this contract; a Community child stores its ownerless policy, not the human sponsor.
 @param requestHash Chain/instance-bound commitment to organizer, terms, roster and construction helpers.

### Function: `createRequest`

```solidity
function createRequest(V4Types.RequestTerms calldata terms, address[] calldata jurors, uint256 threshold) external returns (ISponsoredRequest);
```

@notice Constructs an isolated unfunded Organizer/Jury draft binding msg.sender as organizer; raw Community mode is rejected.
 @param terms Complete fixed order/request terms; validation applies before any funding.
 @param jurors Unique fixed Jury roster; Organizer helper/mode requires an empty list.
 @param threshold Fixed strict-majority count required for one decision, never a fraction of turnout.
 @return New unfunded request instance bound to the caller as organizer.

### Function: `requestCount`

```solidity
function requestCount() external view returns (uint256);
```

@notice Total directory entries, including unfunded drafts, not the count of live jobs.
 @return Total directory entries, including unfunded drafts, not the count of live jobs.

### Function: `requests`

```solidity
function requests(uint256 requestId) external view returns (ISponsoredRequest);
```

@notice One-based directory ID to created instance; zero address denotes an unknown ID.
 @param requestId One-based ID in this exact directory, not an ID from another registry.
 @return One-based directory ID to created instance; zero address denotes an unknown ID.

### Function: `reviewConflictCount`

```solidity
function reviewConflictCount() external view returns (uint256);
```

@notice Returns additional fixed review-conflict addresses enforced by this registry.
 @return Zero for the generic registry, full Treasury payee count for the revenue registry.

### Function: `reviewConflictAt`

```solidity
function reviewConflictAt(uint256 index) external view returns (address);
```

@notice Returns one additional fixed review-conflict address.
 @param index Zero-based roster index; the generic empty registry always reverts.
 @return Conflicted address, not a certificate of distinct human identity.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event RequestCreated(uint256 indexed requestId, address indexed request, address indexed organizer, bytes32 requestHash)`
