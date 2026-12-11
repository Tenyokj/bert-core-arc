# ICommunityMembershipSnapshot

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/interfaces/ICommunityMembershipSnapshot.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current source includes snapshot/origin infrastructure for V4. Existing deployed Communities do not gain historical membership or new code retroactively.

Source SHA-256: `9545b5ad1817cbc22a78b0fcc58fc715ad97d929704a2f33418dd457acd17405`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityMembershipModule.sol](ICommunityMembershipModule.md)

## ICommunityMembershipSnapshot

Kind: **interface**. Inherits: `ICommunityMembershipModule`.

@title ICommunityMembershipSnapshot
 @notice Complete, block-checkpointed external-vote eligibility for a new Community.
 @dev This is not supported by legacy membership deployments. Historical counts
 cover all eligible addresses, including those that never voted or opted in.

### Event: `EligibleMemberCheckpoint`

```solidity
event EligibleMemberCheckpoint(
        address indexed account,
        bool eligible,
        uint256 eligibleCount,
        uint256 indexed blockNumber
    );
```

@notice Emitted when an address's current eligibility changes.
 @param account Address whose eligibility changed.
 @param eligible New eligibility under the fixed snapshot schema.
 @param eligibleCount Complete eligible population after this transition.
 @param blockNumber Block checkpoint key, not pause-adjusted community time.

### Function: `snapshotSchema`

```solidity
function snapshotSchema() external view returns (bytes32);
```

@notice Hash identifying active-Member-without-pending-exit eligibility semantics, not an external certification.
 @return Hash identifying active-Member-without-pending-exit eligibility semantics, not an external certification.

### Function: `snapshotStartBlock`

```solidity
function snapshotStartBlock() external view returns (uint256);
```

@notice First block for which this newly deployed module records actual membership history.
 @return First block for which this newly deployed module records actual membership history.

### Function: `eligibleMemberCount`

```solidity
function eligibleMemberCount() external view returns (uint256);
```

@notice Returns current complete eligible Member count, before V4 conflict exclusions.
 @return Returns current complete eligible Member count, before V4 conflict exclusions.

### Function: `isEligibleMember`

```solidity
function isEligibleMember(address account) external view returns (bool);
```

@notice Reports current active-Member-without-pending-exit eligibility; not a unique-person proof.
 @param account Address whose membership/role/roster status is queried.
 @return Reports current active-Member-without-pending-exit eligibility; not a unique-person proof.

### Function: `getPastEligibleMember`

```solidity
function getPastEligibleMember(address account, uint256 blockNumber) external view returns (bool eligible);
```

@notice Reads strictly past end-of-block eligibility; pre-deployment history is false and current/future blocks revert.
 @param account Community address to inspect.
 @param blockNumber Strictly past block; a pre-deployment block returns false.
 @return eligible Eligibility at the end of that historical block.

### Function: `getPastEligibleMemberCount`

```solidity
function getPastEligibleMemberCount(uint256 blockNumber) external view returns (uint256 count);
```

@notice Reads strictly past complete eligible count; pre-deployment history is zero and current/future blocks revert.
 @param blockNumber Strictly past block; a pre-deployment block returns zero.
 @return count All eligible addresses, not a supplied shortlist or registration subset.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event EligibleMemberCheckpoint(address indexed account, bool eligible, uint256 eligibleCount, uint256 indexed blockNumber)`
