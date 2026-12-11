# SponsoredFeeRouter

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/revenue/SponsoredFeeRouter.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `1e2e2482e4335dc4fa9bd82ac683757dec700dfc10eebf68679b1b9ae1814586`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/math/Math.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/ReentrancyGuard.sol` (external dependency; see the pinned lockfile).
- [interfaces/IProtocolRevenueTreasury.sol](../../V2/interfaces/IProtocolRevenueTreasury.md)
- [V4/interfaces/ISponsoredFeeRouter.sol](../interfaces/ISponsoredFeeRouter.md)
- [V4/interfaces/ISponsoredRequestRegistry.sol](../interfaces/ISponsoredRequestRegistry.md)
- [V4/interfaces/ISponsoredRequest.sol](../interfaces/ISponsoredRequest.md)
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](../interfaces/ISponsoredMilestoneEscrow.md)
- [V4/interfaces/IRevenueBeneficiarySource.sol](../interfaces/IRevenueBeneficiarySource.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/RevenueErrors.sol](../utils/RevenueErrors.md)

## SponsoredFeeRouter

Kind: **contract**. Inherits: `ISponsoredFeeRouter`, `ReentrancyGuard`.

@title SponsoredFeeRouter
 @notice Provenance-tagged V4 fee collection, separate from settlement and V2 revenue.
 @dev Ownerless and non-upgradeable. A fixed, reviewed registry deployment is the
 trust root, not arbitrary supplied escrow getters. Only fee credits are pulled;
 funding, refunds and executor credits are untouched. Donations remain surplus.
 Anyone can relay collection/forwarding, never choose another destination.

### State: `BPS`

```solidity
uint256 public constant BPS = 10_000
```

@notice Basis-point denominator; 10000 represents the entire gross amount.

### State: `MAX_BENEFICIARIES`

```solidity
uint256 public constant MAX_BENEFICIARIES = 16
```

@notice Maximum complete fixed Treasury beneficiary list captured at construction.

### State: `registry`

```solidity
ISponsoredRequestRegistry public immutable override registry
```

@inheritdoc ISponsoredFeeRouter

### State: `treasury`

```solidity
address public immutable override treasury
```

@inheritdoc ISponsoredFeeRouter

### State: `usdc`

```solidity
IERC20 public immutable override usdc
```

@inheritdoc ISponsoredFeeRouter

### State: `feeBps`

```solidity
uint256 public immutable override feeBps
```

@inheritdoc ISponsoredFeeRouter

### State: `policyHash`

```solidity
bytes32 public immutable override policyHash
```

@inheritdoc ISponsoredFeeRouter

### State: `beneficiaryHash`

```solidity
bytes32 public immutable override beneficiaryHash
```

@inheritdoc ISponsoredFeeRouter

### State: `_beneficiaries`

```solidity
address[] private _beneficiaries
```

@dev Complete ordered payees copied once from the reviewed immutable Treasury.

### State: `isRevenueBeneficiary`

```solidity
mapping(address => bool) public override isRevenueBeneficiary
```

@inheritdoc ISponsoredFeeRouter

### State: `collectedFromEscrow`

```solidity
mapping(address => uint256) public override collectedFromEscrow
```

@inheritdoc ISponsoredFeeRouter

### State: `totalCollected`

```solidity
uint256 public override totalCollected
```

@inheritdoc ISponsoredFeeRouter

### State: `totalForwarded`

```solidity
uint256 public override totalForwarded
```

@inheritdoc ISponsoredFeeRouter

### Function: `constructor`

```solidity
constructor(
        address registry_,
        address treasury_,
        IERC20 token,
        uint256 feeBps_
    );
```

@notice Pins exact future registry, settlement token, fee rate and existing Treasury; absent registry code leaves collection unavailable.
 @dev Registry may not yet have code: deploy this router immediately before the
       predicted registry, whose constructor checks the reciprocal binding.
       Until that deployment exists, collection fails closed. Public rollout must
       verify actual source/configuration at these exact addresses.
 @param registry_ Exact future revenue-registry address, verified by its constructor.
 @param treasury_ Fixed existing Treasury; receives ordinary USDC transfers, not V2 collect().
 @param token Exact-transfer, non-rebasing USDC shared by registry and Treasury.
 @param feeBps_ Immutable share of approved gross, never of deposits/refunds.

### Function: `collect`

```solidity
function collect(uint256 requestId) external nonReentrant;
```

@inheritdoc ISponsoredFeeRouter

### Function: `forward`

```solidity
function forward(uint256 amount) external nonReentrant;
```

@inheritdoc ISponsoredFeeRouter

### Function: `beneficiaryCount`

```solidity
function beneficiaryCount() external view returns (uint256);
```

@inheritdoc ISponsoredFeeRouter

### Function: `beneficiaryAt`

```solidity
function beneficiaryAt(uint256 index) external view returns (address);
```

@inheritdoc ISponsoredFeeRouter

### Function: `pendingRevenue`

```solidity
function pendingRevenue() public view returns (uint256);
```

@inheritdoc ISponsoredFeeRouter

### Function: `accounting`

```solidity
function accounting() external view returns (
        uint256 actual,
        uint256 pending,
        uint256 surplus,
        uint256 shortfall
    );
```

@inheritdoc ISponsoredFeeRouter

### Function: `_captureBeneficiaries`

```solidity
function _captureBeneficiaries(address treasury_) private returns (bytes32);
```

@dev Constructor-only snapshot of every positive-share Treasury payee. Missing,
      duplicate or malformed rosters fail closed rather than omit conflicts.
 @param treasury_ Reviewed immutable Treasury whose entire split is captured.
 @return Commitment to ordered addresses and their positive shares summing to BPS.

### Function: `_source`

```solidity
function _source(uint256 requestId) private view returns (
        ISponsoredRequest request,
        ISponsoredMilestoneEscrow escrow
    );
```

@dev Resolves only the fixed registry ID and checks request/escrow pairing, sponsor, token and exact immutable fee terms.
 @param requestId One-based ID in this exact directory, not an ID from another registry.
 @return request Canonical registered request.
 @return escrow Its bound matching delivery escrow.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AddressEmptyCode(address target)`
- `error AddressInsufficientBalance(address account)`
- `error FailedInnerCall()`
- `error InvalidSponsoredRevenueAmount()`
- `error InvalidSponsoredRevenueConfiguration()`
- `error InvalidSponsoredRevenueSource()`
- `error MathOverflowedMulDiv()`
- `error NothingToCollect()`
- `error ReentrancyGuardReentrantCall()`
- `error SafeERC20FailedOperation(address token)`
- `error SponsoredRevenueCustodyShortfall()`
- `error SponsoredRevenueSourceUnavailable()`
- `error UnsupportedSponsoredRevenueTransfer()`
- `event SponsoredFeeCollected(uint256 indexed requestId, address indexed request, address indexed escrow, uint256 amount)`
- `event SponsoredRevenueConfigured(address indexed registry, address indexed treasury, address indexed token, uint256 feeBps, bytes32 policyHash)`
- `event SponsoredRevenueForwarded(address indexed treasury, uint256 amount)`
