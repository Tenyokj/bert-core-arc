# SponsoredJuryDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../V4/policies/deployers/SponsoredJuryDeployer.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `ea5301bd9db712f9d1e3eb98c28a8c9235de97bab807ad4cf1b7d8fc795a2d2e`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V4/policies/SponsoredJuryPolicy.sol](../SponsoredJuryPolicy.md)
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](../../interfaces/ISponsoredMilestoneEscrow.md)
- [V4/interfaces/ISponsoredOrderDeployer.sol](../../interfaces/ISponsoredOrderDeployer.md)
- [V4/libraries/V4Types.sol](../../libraries/V4Types.md)
- [V4/utils/V4Errors.sol](../../utils/V4Errors.md)

## SponsoredJuryDeployer

Kind: **contract**. Inherits: `ISponsoredOrderDeployer`.

@title SponsoredJuryDeployer
 @notice Deploys a fixed Jury and its paired delivery escrow; retains no authority.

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

- `error Unauthorized()`
- `event OrderDeployed(address indexed sponsor, address indexed escrow, address indexed policy)`
