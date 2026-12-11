# CommunityMembershipSnapshotModuleDeployer

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../../V3/modules/deployers/CommunityMembershipSnapshotModuleDeployer.sol) · [Reference index](../../../README.md) · [Release status](../../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `cfb21b1bbc58a252bec417b5fd37ea7b92b302f6f4e73fa89b853397d77e9afb`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/modules/CommunityMembershipSnapshotModule.sol](../CommunityMembershipSnapshotModule.md)
- [V3/interfaces/ICommunityTreasury.sol](../../interfaces/ICommunityTreasury.md)
- [interfaces/IHumanVerifier.sol](../../../V2/interfaces/IHumanVerifier.md)
- [V3/interfaces/ICommunityMembershipSnapshotProvenance.sol](../../interfaces/ICommunityMembershipSnapshotProvenance.md)

## CommunityMembershipSnapshotModuleDeployer

Kind: **contract**. Inherits: `ICommunityMembershipSnapshotProvenance`.

@title CommunityMembershipSnapshotModuleDeployer
 @notice Optional constructor helper for new checkpoint-capable Communities.
 @dev Same deploy selector/return encoding as the legacy helper; not automatically
 configured in any Factory. Permissionless construction records provenance,
 not Community approval. It has no authority over existing memberships.
 @custom:version 1.0.0

### State: `deploymentHash`

```solidity
mapping(address => bytes32) public override deploymentHash
```

@notice Module address to constructor-input commitment recorded only by this constructor helper.

### Function: `deploy`

```solidity
function deploy(
        address hub,
        ICommunityTreasury treasury,
        IHumanVerifier verifier,
        uint256 entryStake,
        uint256 exitCooldown,
        uint256 proposalPointsThreshold,
        address[] calldata initialAdmins,
        address[] calldata initialValidators
    ) external returns (CommunityMembershipSnapshotModule module);
```

@notice Constructs a fresh snapshot module and records its full constructor commitment; construction does not authorize or activate a Community.
 @param hub Sole membership lifecycle caller.
 @param treasury Stake custodian bound to the new Community.
 @param verifier Human verifier for the normal V3 join checks.
 @param entryStake Membership stake in token-native units.
 @param exitCooldown Existing pause-adjusted membership cooldown.
 @param proposalPointsThreshold Existing validator eligibility threshold.
 @param initialAdmins Initial non-member Admin roster.
 @param initialValidators Initial non-member Validator roster.
 @return module Fresh membership module; this does not register or activate a Community.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event SnapshotMembershipDeployed(address indexed module, address indexed hub, address indexed caller, bytes32 constructionHash)`
