# ISponsoredFeeRouter

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredFeeRouter.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `cb04761a71e921e6294e8991d3c3bc5733a4ad68fe15a01a534f4d4a375d48f6`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V4/interfaces/ISponsoredRequestRegistry.sol](ISponsoredRequestRegistry.md)

## ISponsoredFeeRouter

Kind: **interface**.

@title ISponsoredFeeRouter
 @notice Collects only earned fees of one fixed request registry, then forwards
 accounted receipts to one fixed Treasury. Not a source of investor yield.

### Event: `SponsoredRevenueConfigured`

```solidity
event SponsoredRevenueConfigured(address indexed registry, address indexed treasury, address indexed token, uint256 feeBps, bytes32 policyHash);
```

@notice Emitted with the immutable registry, Treasury, token and fee-policy binding.
 @param registry Fixed directory that created this instance; not an arbitrary caller-selected trust root.
 @param treasury Immutable destination of accounted V4 revenue; not a user-selected withdrawal address.
 @param token Exact-transfer settlement token, not a native gas balance.
 @param feeBps Commission in basis points of cumulative approved gross; 10000 equals 100 percent.
 @param policyHash Chain/instance-bound commitment to this policy and its fixed dependencies/terms.

### Event: `SponsoredFeeCollected`

```solidity
event SponsoredFeeCollected(uint256 indexed requestId, address indexed request, address indexed escrow, uint256 amount);
```

@notice Emitted for the next canonical escrow earned-fee delta recognized by the router, including pre-relayed withdrawals.
 @param requestId One-based ID in this exact directory, not an ID from another registry.
 @param request Underlying Organizer-mode request whose authority is this ownerless Community policy.
 @param escrow Bound delivery escrow address; unrelated escrow receipts are not canonical earned revenue.
 @param amount Settlement-token base units, not an extra payment on top of funded budget.

### Event: `SponsoredRevenueForwarded`

```solidity
event SponsoredRevenueForwarded(address indexed treasury, uint256 amount);
```

@notice Emitted after exact transfer of accounted collected revenue to the fixed Treasury.
 @param treasury Immutable destination of accounted V4 revenue; not a user-selected withdrawal address.
 @param amount Settlement-token base units, not an extra payment on top of funded budget.

### Function: `registry`

```solidity
function registry() external view returns (ISponsoredRequestRegistry);
```

@notice Returns the exact pinned request registry; it may be a future deployment address until reciprocal construction succeeds.
 @return Returns the exact pinned request registry; it may be a future deployment address until reciprocal construction succeeds.

### Function: `treasury`

```solidity
function treasury() external view returns (address);
```

@notice Immutable destination of accounted V4 revenue; not a user-selected withdrawal address.
 @return Immutable destination of accounted V4 revenue; not a user-selected withdrawal address.

### Function: `usdc`

```solidity
function usdc() external view returns (IERC20);
```

@notice Exact-transfer, non-rebasing settlement token; amounts use its base units.
 @return Exact-transfer, non-rebasing settlement token; amounts use its base units.

### Function: `feeBps`

```solidity
function feeBps() external view returns (uint256);
```

@notice Commission in basis points of cumulative approved gross; 10000 equals 100 percent.
 @return Commission in basis points of cumulative approved gross; 10000 equals 100 percent.

### Function: `policyHash`

```solidity
function policyHash() external view returns (bytes32);
```

@notice Chain/instance-bound commitment to this policy and its fixed dependencies/terms.
 @return Chain/instance-bound commitment to this policy and its fixed dependencies/terms.

### Function: `beneficiaryHash`

```solidity
function beneficiaryHash() external view returns (bytes32);
```

@notice Returns the commitment to the constructor-snapshotted Treasury payees and shares.
 @return Hash of the ordered beneficiary and share arrays.

### Function: `isRevenueBeneficiary`

```solidity
function isRevenueBeneficiary(address account) external view returns (bool);
```

@notice Reports whether an address receives any share of this route's Treasury revenue.
 @param account Address to inspect; this does not detect related wallets or contract owners.
 @return True for an immutable snapshotted payee, even before any fees are earned.

### Function: `beneficiaryCount`

```solidity
function beneficiaryCount() external view returns (uint256);
```

@notice Returns the complete fixed Treasury beneficiary count used for review conflicts.
 @return Number of snapshotted payees, between one and sixteen.

### Function: `beneficiaryAt`

```solidity
function beneficiaryAt(uint256 index) external view returns (address);
```

@notice Returns one snapshotted Treasury beneficiary by zero-based index.
 @param index Index in the fixed beneficiary array; out-of-range access reverts.
 @return Beneficiary address whose Jury/Member review is conflicted.

### Function: `collectedFromEscrow`

```solidity
function collectedFromEscrow(address escrow) external view returns (uint256);
```

@notice Escrow address to cumulative earned fee recognized once by this router.
 @param escrow Bound delivery escrow address; unrelated escrow receipts are not canonical earned revenue.
 @return Escrow address to cumulative earned fee recognized once by this router.

### Function: `totalCollected`

```solidity
function totalCollected() external view returns (uint256);
```

@notice Cumulative canonical earned fee recognized, excluding unsolicited receipts.
 @return Cumulative canonical earned fee recognized, excluding unsolicited receipts.

### Function: `totalForwarded`

```solidity
function totalForwarded() external view returns (uint256);
```

@notice Cumulative accounted fee transferred to the immutable Treasury.
 @return Cumulative accounted fee transferred to the immutable Treasury.

### Function: `collect`

```solidity
function collect(uint256 requestId) external;
```

@notice Recognizes only the next earned fee delta of a child from the fixed registry; a prior escrow withdrawal relay cannot double-collect.
 @param requestId Nonzero directory ID in the fixed registry.

### Function: `forward`

```solidity
function forward(uint256 amount) external;
```

@notice Anyone forwards a positive accounted amount to the fixed Treasury, bounded by pending revenue and complete custody coverage.
 @param amount Nonzero amount no greater than pendingRevenue().

### Function: `pendingRevenue`

```solidity
function pendingRevenue() external view returns (uint256);
```

@notice Returns totalCollected minus totalForwarded, not the raw token balance.
 @return Returns totalCollected minus totalForwarded, not the raw token balance.

### Function: `accounting`

```solidity
function accounting() external view returns (
        uint256 actual,
        uint256 pending,
        uint256 surplus,
        uint256 shortfall
    );
```

@notice Reports custody against pending collected revenue; unsolicited surplus is not a sweep allowance.
 @return actual Actual token balance held by this router.
 @return pending Collected fee awaiting forwarding.
 @return surplus Actual balance above pending liability; not a sweep allowance.
 @return shortfall Pending liability above actual token custody.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event SponsoredFeeCollected(uint256 indexed requestId, address indexed request, address indexed escrow, uint256 amount)`
- `event SponsoredRevenueConfigured(address indexed registry, address indexed treasury, address indexed token, uint256 feeBps, bytes32 policyHash)`
- `event SponsoredRevenueForwarded(address indexed treasury, uint256 amount)`
