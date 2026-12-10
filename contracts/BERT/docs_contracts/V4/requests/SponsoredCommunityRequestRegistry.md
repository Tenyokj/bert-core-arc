# SponsoredCommunityRequestRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/requests/SponsoredCommunityRequestRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `4ae1284c917f7bebf979095c780a54cac6947af8e0b1c205014adb3d7a798530`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [V4/requests/SponsoredCommunityRequest.sol](SponsoredCommunityRequest.md)
- [V4/interfaces/ISponsoredCommunityRequestRegistry.sol](../interfaces/ISponsoredCommunityRequestRegistry.md)
- [V4/interfaces/ISponsoredRequestRegistry.sol](../interfaces/ISponsoredRequestRegistry.md)
- [V3/interfaces/ICommunitySnapshotHubDeployer.sol](../../V3/interfaces/ICommunitySnapshotHubDeployer.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/CommunityPolicyErrors.sol](../utils/CommunityPolicyErrors.md)

## SponsoredCommunityRequestRegistry

Kind: **contract**. Inherits: `ISponsoredCommunityRequestRegistry`, `ReentrancyGuard`.

@title SponsoredCommunityRequestRegistry
 @notice Fixed-root directory for Community-controlled sponsored requests.
 @dev The public rollout must verify the exact origin/underlying-registry addresses
 and their construction/library dependencies. Users cannot choose alternate
 roots per request; arbitrary lookalike registries are not endorsed by this one.

### State: `requestsRegistry`

```solidity
ISponsoredRequestRegistry public immutable requestsRegistry
```

@notice Fixed underlying request directory; Community IDs need not equal underlying request IDs.

### State: `origin`

```solidity
ICommunitySnapshotHubDeployer public immutable origin
```

@notice Fixed reviewed Hub-construction provenance root, not an arbitrary getter-compatible contract.

### State: `requestCount`

```solidity
uint256 public requestCount
```

@notice Total directory entries, including unfunded drafts, not the count of live jobs.

### State: `requests`

```solidity
mapping(uint256 => address) public requests
```

@notice One-based directory ID to created instance; zero address denotes an unknown ID.

### Function: `constructor`

```solidity
constructor(ISponsoredRequestRegistry requests_, ICommunitySnapshotHubDeployer origin_);
```

@notice Pins the specific reviewed request registry and Hub origin; no later root replacement exists.
 @param requests_ Fixed reviewed underlying request registry used by this Community path.
 @param origin_ Exact trusted Hub-construction origin; not a per-request user-selected root.

### Function: `createRequest`

```solidity
function createRequest(
        address community,
        uint256 snapshotBlock,
        uint256 consentExpiresAt,
        V4Types.RequestTerms calldata terms
    ) external nonReentrant returns (address policy);
```

@inheritdoc ISponsoredCommunityRequestRegistry

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error InvalidCommunityPolicy()`
- `error ReentrancyGuardReentrantCall()`
- `event CommunityRequestRegistered(uint256 indexed requestId, address indexed policy, address indexed organizer)`
