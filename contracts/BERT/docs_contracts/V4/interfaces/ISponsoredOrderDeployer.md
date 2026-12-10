# ISponsoredOrderDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredOrderDeployer.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `0034954f250efada23eedac1c7b13c864c85eb46be019fa605714022fad78fda`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- [V4/interfaces/ISponsoredMilestoneEscrow.sol](ISponsoredMilestoneEscrow.md)
- [V4/libraries/V4Types.sol](../libraries/V4Types.md)

## ISponsoredOrderDeployer

Kind: **interface**.

@title ISponsoredOrderDeployer
 @notice Stateless constructor helpers; never receive custody or token allowances.

### Event: `OrderDeployed`

```solidity
event OrderDeployed(address indexed sponsor, address indexed escrow, address indexed policy);
```

@notice Emitted by the stateless constructor helper for its new unfunded escrow/policy pair.
 @param sponsor Fixed escrow funder and unapproved-budget refund beneficiary; may be a request contract.
 @param escrow Bound delivery escrow address; unrelated escrow receipts are not canonical earned revenue.
 @param policy Constructed Jury/Community authority, or zero for a direct Organizer order where documented.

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

@notice Constructs a new unfunded delivery escrow with sponsor equal to caller; Organizer helper requires no Jury, Jury helper creates its fixed policy.
 @param token Exact-transfer settlement token, not a native gas balance.
 @param terms Complete fixed order/request terms; validation applies before any funding.
 @param milestones Ordered fixed stage requirements, gross amounts and delivery windows; one to eight entries.
 @param jurors Unique fixed Jury roster; Organizer helper/mode requires an empty list.
 @param threshold Fixed strict-majority count required for one decision, never a fraction of turnout.
 @return escrow New unfunded delivery escrow.
 @return policy New fixed Jury policy, or zero for Organizer helper.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event OrderDeployed(address indexed sponsor, address indexed escrow, address indexed policy)`
