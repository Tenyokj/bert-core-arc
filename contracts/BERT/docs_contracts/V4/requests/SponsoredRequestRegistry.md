# SponsoredRequestRegistry

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/requests/SponsoredRequestRegistry.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `c858ec6542abe50aca007b32c225505659e095a4c0a37130e5b8edb5b1c1580d`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V4/requests/SponsoredRequest.sol](SponsoredRequest.md)
- [V4/escrow/deployers/SponsoredEscrowDeployer.sol](../escrow/deployers/SponsoredEscrowDeployer.md)
- [V4/policies/deployers/SponsoredJuryDeployer.sol](../policies/deployers/SponsoredJuryDeployer.md)
- [V4/interfaces/ISponsoredRequest.sol](../interfaces/ISponsoredRequest.md)
- [V4/interfaces/ISponsoredRequestRegistry.sol](../interfaces/ISponsoredRequestRegistry.md)
- [V4/interfaces/ISponsoredOrderDeployer.sol](../interfaces/ISponsoredOrderDeployer.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)
- [V4/utils/V4Errors.sol](../utils/V4Errors.md)

## SponsoredRequestRegistry

Kind: **contract**. Inherits: `ISponsoredRequestRegistry`.

@title SponsoredRequestRegistry
 @notice Creates isolated immutable requests with the actual caller as organizer.
 @dev Constructor helpers are pinned to this build's exact runtime code. No owner,
 upgrade, fund custody, selection override or global fee-setting authority.
 @custom:version 1.0.0

### State: `escrowDeployer`

```solidity
ISponsoredOrderDeployer public immutable escrowDeployer
```

@notice Fixed stateless Organizer escrow constructor helper; receives no allowance.

### State: `juryDeployer`

```solidity
ISponsoredOrderDeployer public immutable juryDeployer
```

@notice Fixed stateless Jury/escrow constructor helper; receives no allowance.

### State: `requestCount`

```solidity
uint256 public override requestCount
```

@inheritdoc ISponsoredRequestRegistry

### State: `requests`

```solidity
mapping(uint256 => ISponsoredRequest) public override requests
```

@inheritdoc ISponsoredRequestRegistry

### Function: `constructor`

```solidity
constructor(ISponsoredOrderDeployer escrowDeployer_, ISponsoredOrderDeployer juryDeployer_);
```

@notice Pins exact stateless helper runtimes before accepting draft construction.
 @param escrowDeployer_ Reviewed stateless Organizer order helper; generic registry pins exact runtime code.
 @param juryDeployer_ Reviewed stateless Jury order helper; generic registry pins exact runtime code.

### Function: `reviewConflictCount`

```solidity
function reviewConflictCount() external view virtual returns (uint256);
```

@inheritdoc ISponsoredRequestRegistry

### Function: `reviewConflictAt`

```solidity
function reviewConflictAt(uint256) external view virtual returns (address);
```

@inheritdoc ISponsoredRequestRegistry

### Function: `createRequest`

```solidity
function createRequest(
        V4Types.RequestTerms calldata terms,
        address[] calldata jurors,
        uint256 threshold
    ) public virtual returns (ISponsoredRequest request);
```

@inheritdoc ISponsoredRequestRegistry

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error InvalidPolicy()`
- `event RequestCreated(uint256 indexed requestId, address indexed request, address indexed organizer, bytes32 requestHash)`
