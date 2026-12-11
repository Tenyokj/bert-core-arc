# ProtocolRevenueTreasury

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../DAO/ProtocolRevenueTreasury.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `83189e9e1d7a060a0760705d0026659a5fff6a7715fdff114aea8992d4bd2807`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/math/Math.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [interfaces/IProtocolRevenuePool.sol](../interfaces/IProtocolRevenuePool.md)

## ProtocolRevenueTreasury

Kind: **contract**. Inherits: `ReentrancyGuard`.

@title ProtocolRevenueTreasury
 @notice Receives earned protocol fees and distributes them to fixed beneficiaries.
 @dev Non-upgradeable and ownerless. Anyone may relay collection or a beneficiary's
      payout, but cannot choose its destination. No arbitrary calls, approvals,
      emergency sweep or mutable split exists. Direct USDC donations are distributed
      by the same split; unrelated tokens cannot be recovered. Supports only the
      pool's exact-transfer, non-rebasing USDC. Rounding dust remains in the Treasury.
 @custom:version 1.0.0

### State: `BPS`

```solidity
uint256 public constant BPS = 10_000
```

@notice Denominator used for beneficiary shares.

### State: `MAX_PAYEES`

```solidity
uint256 public constant MAX_PAYEES = 16
```

@notice Maximum number of immutable beneficiaries.

### State: `fundingPool`

```solidity
address public immutable fundingPool
```

@notice FundingPool proxy from which this Treasury can collect its entitlement.

### State: `usdc`

```solidity
IERC20 public immutable usdc
```

@notice Token received and distributed; permanently fixed at deployment.

### State: `totalReleased`

```solidity
uint256 public totalReleased
```

@notice Cumulative USDC paid to all beneficiaries.

### State: `shares`

```solidity
mapping(address => uint256) public shares
```

@notice Immutable share in basis points for each beneficiary.

### State: `released`

```solidity
mapping(address => uint256) public released
```

@notice Cumulative USDC paid to a beneficiary.

### State: `payees`

```solidity
address[] private payees
```

@dev Enumerable fixed beneficiary list; shares sum to BPS.

### Error: `InvalidRevenueTreasury`

```solidity
error InvalidRevenueTreasury();
```

@notice Source pool, token or beneficiary split is invalid.

### Error: `NothingToRelease`

```solidity
error NothingToRelease();
```

@notice The specified beneficiary has no payable entitlement.

### Error: `UnsupportedRevenueTransfer`

```solidity
error UnsupportedRevenueTransfer();
```

@notice A transfer did not credit its destination with the exact requested amount.

### Event: `PayeeAdded`

```solidity
event PayeeAdded(address indexed payee, uint256 shareBps);
```

@notice Records an immutable beneficiary and its share.
 @param payee Address receiving its own entitlement.
 @param shareBps Share of Treasury receipts in basis points.

### Event: `RevenueCollected`

```solidity
event RevenueCollected(uint256 amount);
```

@notice Records revenue collected from FundingPool.
 @param amount Earned USDC received.

### Event: `RevenueReleased`

```solidity
event RevenueReleased(address indexed payee, uint256 amount);
```

@notice Records an actual beneficiary payment.
 @param payee Immutable destination of the payment.
 @param amount USDC paid.

### Function: `constructor`

```solidity
constructor(address pool, IERC20 token, address[] memory beneficiaries, uint256[] memory shareBps);
```

@notice Fixes the pool, token, beneficiaries and their complete split.
 @param pool FundingPool proxy, not its implementation.
 @param token Exact-transfer USDC matching the source pool.
 @param beneficiaries Unique nonzero recipients, at most MAX_PAYEES.
 @param shareBps Nonzero shares summing to exactly BPS.
 @dev Recipient rotation requires deploying a new Treasury. Existing round
      entitlements remain payable under the original Treasury's fixed split.

### Function: `collect`

```solidity
function collect(uint256 amount) external nonReentrant;
```

@notice Collects this Treasury's earned fees without affecting grant execution.
 @param amount Amount to collect from the source pool.
 @dev Permissionless relay; FundingPool pays only this contract's entitlement.
      A collection failure cannot revert a previously completed grant tranche.

### Function: `release`

```solidity
function release(address payee) external nonReentrant;
```

@notice Pays all currently releasable USDC to an immutable beneficiary.
 @param payee Beneficiary to pay, never the relayer's alternative destination.
 @dev A failed token transfer rolls back entitlement consumption. One payee's
      transfer failure does not prevent separate calls for other beneficiaries.

### Function: `payeeCount`

```solidity
function payeeCount() external view returns (uint256 count);
```

@notice Returns the number of immutable beneficiaries.
 @return count Number of beneficiary addresses.

### Function: `payeeAt`

```solidity
function payeeAt(uint256 index) external view returns (address payee);
```

@notice Returns one beneficiary; an invalid index reverts.
 @param index Zero-based beneficiary index.
 @return payee Immutable beneficiary address.

### Function: `releasable`

```solidity
function releasable(address payee) public view returns (uint256 amount);
```

@notice Previews a beneficiary's unpaid share of all Treasury USDC receipts.
 @param payee Beneficiary whose entitlement is queried.
 @return amount Unpaid USDC; zero for an unknown beneficiary.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AddressEmptyCode(address target)`
- `error AddressInsufficientBalance(address account)`
- `error FailedInnerCall()`
- `error InvalidRevenueTreasury()`
- `error MathOverflowedMulDiv()`
- `error NothingToRelease()`
- `error ReentrancyGuardReentrantCall()`
- `error SafeERC20FailedOperation(address token)`
- `error UnsupportedRevenueTransfer()`
- `event PayeeAdded(address indexed payee, uint256 shareBps)`
- `event RevenueCollected(uint256 amount)`
- `event RevenueReleased(address indexed payee, uint256 amount)`
