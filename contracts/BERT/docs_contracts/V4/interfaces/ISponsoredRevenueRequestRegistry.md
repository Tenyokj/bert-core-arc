# ISponsoredRevenueRequestRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredRevenueRequestRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `d854867ddcee7f3543975872cf68b467c68f2e578bc3f2890ac9cb272d6abbe7`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V4/interfaces/ISponsoredFeeRouter.sol](ISponsoredFeeRouter.md)

## ISponsoredRevenueRequestRegistry

Kind: **interface**.

@title ISponsoredRevenueRequestRegistry
 @notice Immutable economic terms of the specifically deployed revenue-aware registry.

### Event: `SponsoredRequestRevenuePolicy`

```solidity
event SponsoredRequestRevenuePolicy(address indexed token, address indexed router, uint256 feeBps, bytes32 policyHash);
```

@notice Emitted when the registry fixes the token, fee router and rate for its entire lifetime.
 @param token Exact-transfer settlement token, not a native gas balance.
 @param router Already deployed immutable fee router bound to this future revenue registry.
 @param feeBps Commission in basis points of cumulative approved gross; 10000 equals 100 percent.
 @param policyHash Chain/instance-bound commitment to this policy and its fixed dependencies/terms.

### Function: `usdc`

```solidity
function usdc() external view returns (IERC20);
```

@notice Exact-transfer, non-rebasing settlement token; amounts use its base units.
 @return Exact-transfer, non-rebasing settlement token; amounts use its base units.

### Function: `feeRouter`

```solidity
function feeRouter() external view returns (ISponsoredFeeRouter);
```

@notice Immutable fee-credit receiver used by every request from this revenue registry.
 @return Immutable fee-credit receiver used by every request from this revenue registry.

### Function: `protocolFeeBps`

```solidity
function protocolFeeBps() external view returns (uint256);
```

@notice Immutable fee rate enforced for every new request from this deployment.
 @return Immutable fee rate enforced for every new request from this deployment.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event SponsoredRequestRevenuePolicy(address indexed token, address indexed router, uint256 feeBps, bytes32 policyHash)`
