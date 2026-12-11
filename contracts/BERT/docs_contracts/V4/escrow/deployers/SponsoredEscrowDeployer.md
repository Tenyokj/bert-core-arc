# SponsoredEscrowDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../V4/escrow/deployers/SponsoredEscrowDeployer.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `96fc2c9ae648278094344fcad50ef1c4c5f024c0b70083007b2daf5853474d63`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V4/escrow/SponsoredMilestoneEscrow.sol](../SponsoredMilestoneEscrow.md)
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](../../interfaces/ISponsoredMilestoneEscrow.md)
- [V4/interfaces/ISponsoredOrderDeployer.sol](../../interfaces/ISponsoredOrderDeployer.md)
- [V4/libraries/V4Types.sol](../../libraries/V4Types.md)
- [V4/utils/V4Errors.sol](../../utils/V4Errors.md)

## SponsoredEscrowDeployer

Kind: **contract**. Inherits: `ISponsoredOrderDeployer`.

@title SponsoredEscrowDeployer
 @notice Deploys Organizer delivery kernels without retaining any authority.

### Function: `deployOrder`

```solidity
function deployOrder(
        IERC20 token,
        V4Types.EscrowTerms calldata terms,
        V4Types.Milestone[] calldata milestones,
        address[] calldata jurors,
        uint256 threshold
    ) external returns (ISponsoredMilestoneEscrow escrow, address policy);
```

@inheritdoc ISponsoredOrderDeployer

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error InvalidPolicy()`
- `error Unauthorized()`
- `event OrderDeployed(address indexed sponsor, address indexed escrow, address indexed policy)`
