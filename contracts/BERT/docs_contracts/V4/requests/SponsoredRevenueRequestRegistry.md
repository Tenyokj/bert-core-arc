# SponsoredRevenueRequestRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/requests/SponsoredRevenueRequestRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `b956955b5ce3ef09b2c791bc2d4ee73ba1cf1b6c7fc14e9d939ec1c1e35bf69c`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V4/requests/SponsoredRequestRegistry.sol](SponsoredRequestRegistry.md)
- [V4/interfaces/ISponsoredRequest.sol](../interfaces/ISponsoredRequest.md)
- [V4/interfaces/ISponsoredRequestRegistry.sol](../interfaces/ISponsoredRequestRegistry.md)
- [V4/interfaces/ISponsoredOrderDeployer.sol](../interfaces/ISponsoredOrderDeployer.md)
- [V4/interfaces/ISponsoredFeeRouter.sol](../interfaces/ISponsoredFeeRouter.md)
- [V4/interfaces/ISponsoredRevenueRequestRegistry.sol](../interfaces/ISponsoredRevenueRequestRegistry.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/RevenueErrors.sol](../utils/RevenueErrors.md)
- [V4/utils/V4Errors.sol](../utils/V4Errors.md)

## SponsoredRevenueRequestRegistry

Kind: **contract**. Inherits: `SponsoredRequestRegistry`, `ISponsoredRevenueRequestRegistry`.

@title SponsoredRevenueRequestRegistry
 @notice Fixed token/rate/router for new requests, including Community-owned children.
 @dev No mutable fee setter, override or silent term replacement. Changing policy
 requires a new reviewed deployment and never rewrites an existing request.
 Every fixed Treasury beneficiary is barred from the selection/delivery Jury.
 Community policies consume the same complete conflict roster through this root.
 Old generic registries/direct deployments are not automatically fee-enforced.

### State: `usdc`

```solidity
IERC20 public immutable override usdc
```

@inheritdoc ISponsoredRevenueRequestRegistry

### State: `feeRouter`

```solidity
ISponsoredFeeRouter public immutable override feeRouter
```

@inheritdoc ISponsoredRevenueRequestRegistry

### State: `protocolFeeBps`

```solidity
uint256 public immutable override protocolFeeBps
```

@inheritdoc ISponsoredRevenueRequestRegistry

### Function: `constructor`

```solidity
constructor(
        ISponsoredOrderDeployer escrowDeployer_,
        ISponsoredOrderDeployer juryDeployer_,
        ISponsoredFeeRouter router
    ) SponsoredRequestRegistry(escrowDeployer_, juryDeployer_);
```

@notice Pins reciprocal router binding and token/rate for every subsequently constructed request.
 @param escrowDeployer_ Reviewed stateless Organizer order helper; generic registry pins exact runtime code.
 @param juryDeployer_ Reviewed stateless Jury order helper; generic registry pins exact runtime code.
 @param router Already deployed immutable fee router bound to this future revenue registry.

### Function: `createRequest`

```solidity
function createRequest(
        V4Types.RequestTerms calldata terms,
        address[] calldata jurors,
        uint256 threshold
    ) public override returns (ISponsoredRequest request);
```

@notice Enforces fixed fee terms and rejects Treasury beneficiaries in the Jury before constructing a draft.
 @param terms Complete fixed order/request terms; validation applies before any funding.
 @param jurors Unique fixed Jury roster; Organizer helper/mode requires an empty list.
 @param threshold Fixed strict-majority count required for one decision, never a fraction of turnout.
 @return request New unfunded request with the enforced immutable token/router/rate.

### Function: `reviewConflictCount`

```solidity
function reviewConflictCount() external view override returns (uint256);
```

@inheritdoc ISponsoredRequestRegistry

### Function: `reviewConflictAt`

```solidity
function reviewConflictAt(uint256 index) external view override returns (address);
```

@inheritdoc ISponsoredRequestRegistry

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error InvalidPolicy()`
- `error InvalidSponsoredRevenueConfiguration()`
- `error SponsoredRevenueReviewerConflict(address account)`
- `error SponsoredRevenueTermsMismatch()`
- `event RequestCreated(uint256 indexed requestId, address indexed request, address indexed organizer, bytes32 requestHash)`
- `event SponsoredRequestRevenuePolicy(address indexed token, address indexed router, uint256 feeBps, bytes32 policyHash)`
