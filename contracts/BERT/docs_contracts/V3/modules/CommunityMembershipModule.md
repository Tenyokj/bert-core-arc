# CommunityMembershipModule

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/modules/CommunityMembershipModule.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `9f380725b0202724c269d1c5552ec11b6d65c3a2871a1b06a4ce586852290cdd`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [interfaces/IHumanVerifier.sol](../../V2/interfaces/IHumanVerifier.md)
- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityMembershipModule.sol](../interfaces/ICommunityMembershipModule.md)
- [V3/interfaces/ICommunityVotingModule.sol](../interfaces/ICommunityVotingModule.md)
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)
- [utils/Errors.sol](../../V2/utils/Errors.md)
- [V3/utils/CommunityErrors.sol](../utils/CommunityErrors.md)

## CommunityMembershipModule

Kind: **contract**. Inherits: `ICommunityMembershipModule`.

@title CommunityMembershipModule
 @notice Owns one Community's roles, stake-backed membership and exit locks.
 @dev Calls are routed by the CommunityHub so lifecycle checks remain in one
      orchestration point, while this module enforces all local invariants.
      A wallet can hold only one active Community role: Admin, validator, or
      stake-backed member. Exit is blocked until every proposal and vote duty
      recorded against that member has been resolved.
 @custom:version 1.1.0

### State: `MAX_ACTIVE_VALIDATORS`

```solidity
uint256 public constant MAX_ACTIVE_VALIDATORS = 50
```

@notice Maximum local validator roster size, keeping epoch settlement bounded.

### State: `hub`

```solidity
address public immutable hub
```

@notice Hub allowed to forward member-controlled Community operations.

### State: `treasury`

```solidity
ICommunityTreasury public immutable treasury
```

@notice Sole USDC custodian used for membership stake lock and release.

### State: `humanVerifier`

```solidity
IHumanVerifier public immutable humanVerifier
```

@notice Shared verifier used to gate new membership to verified humans.

### State: `entryStakeUSDC`

```solidity
uint256 public immutable entryStakeUSDC
```

@notice USDC stake required for joining this Community.

### State: `membershipExitCooldown`

```solidity
uint256 public immutable membershipExitCooldown
```

@notice Pause-adjusted seconds a requested exit must wait while active.

### State: `validatorProposalPointsThreshold`

```solidity
uint256 public immutable validatorProposalPointsThreshold
```

@notice Proposal points needed before an inactive account can become validator-eligible.

### State: `admins`

```solidity
mapping(address account => bool) private admins
```

@dev Local Admin role by account. Admins never overlap with members or validators.

### State: `adminRoleNonce`

```solidity
mapping(address account => uint256 nonce) public override adminRoleNonce
```

@notice Incarnation of an Admin role; removal/reappointment invalidates old tranche approvals.

### State: `validators`

```solidity
mapping(address account => bool) private validators
```

@dev Local validator role by account. Validators never overlap with members or Admins.

### State: `members`

```solidity
mapping(address account => CommunityTypes.MemberInfo) private members
```

@dev Membership record including refundable stake, exit state, and historical proposal points.

### State: `obligations`

```solidity
mapping(address account => uint256 count) private obligations
```

@dev Count of unresolved Member-proposal duties; prevents a strategic exit.

### State: `adminCount`

```solidity
uint256 public override adminCount
```

@notice Current number of active Admins; never permitted to fall below one.

### State: `validatorCount`

```solidity
uint256 public override validatorCount
```

@notice Current number of active validators.

### State: `proposalModule`

```solidity
address public proposalModule
```

@notice Proposal module permitted to create/clear a proposal-author obligation.

### State: `votingModule`

```solidity
address public votingModule
```

@notice Voting module permitted to create/clear vote-related exit obligations.

### Event: `MemberJoined`

```solidity
event MemberJoined(address indexed member, uint256 stake);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `MembershipExitRequested`

```solidity
event MembershipExitRequested(address indexed member, uint256 availableAt);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `MembershipExited`

```solidity
event MembershipExited(address indexed member, uint256 stake);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `AdminAdded`

```solidity
event AdminAdded(address indexed account);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `AdminRemoved`

```solidity
event AdminRemoved(address indexed account);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ValidatorAdded`

```solidity
event ValidatorAdded(address indexed account);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ValidatorRemoved`

```solidity
event ValidatorRemoved(address indexed account);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ProposalPointAwarded`

```solidity
event ProposalPointAwarded(uint256 indexed proposalId, address indexed member, uint256 totalPoints);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ValidatorEligibilityReached`

```solidity
event ValidatorEligibilityReached(address indexed member, uint256 totalPoints);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `OperationalModulesConfigured`

```solidity
event OperationalModulesConfigured(address indexed proposalModule, address indexed votingModule);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Modifier: `onlyHub`

```solidity
modifier onlyHub();
```

@notice Restricts a call to the immutable CommunityHub facade.

### Modifier: `onlyObligationAuthority`

```solidity
modifier onlyObligationAuthority();
```

@notice Restricts obligation updates to the Hub, Proposal module, or Voting module.
 @dev The module addresses are configured exactly once after all modules deploy.

### Function: `constructor`

```solidity
constructor(
        address hub_,
        ICommunityTreasury treasury_,
        IHumanVerifier humanVerifier_,
        uint256 entryStakeUSDC_,
        uint256 membershipExitCooldown_,
        uint256 validatorProposalPointsThreshold_,
        address[] memory initialAdmins,
        address[] memory initialValidators
    );
```

@notice Creates one Community's isolated membership and local-role registry.
 @param hub_ CommunityHub that exclusively routes mutating calls.
 @param treasury_ Treasury that custody-holds entry stakes.
 @param humanVerifier_ Proof-of-personhood verifier required for joining.
 @param entryStakeUSDC_ Immutable USDC stake required from each member.
 @param membershipExitCooldown_ Community-clock delay before an active exit may finalize.
 @param validatorProposalPointsThreshold_ Points needed for future validator nomination eligibility.
 @param initialAdmins Initial local Admin roster; must include the Community creator upstream.
 @param initialValidators Initial local validator roster, capped by MAX_ACTIVE_VALIDATORS.

### Function: `isAdmin`

```solidity
function isAdmin(address account) external view returns (bool);
```

@notice Reports whether an account has the local Admin role. @param account Address to inspect.

### Function: `isValidator`

```solidity
function isValidator(address account) external view returns (bool);
```

@notice Reports whether an account has the local validator role. @param account Address to inspect.

### Function: `isActiveMember`

```solidity
function isActiveMember(address account) external view returns (bool);
```

@notice Reports whether an account has active stake-backed membership. @param account Address to inspect.

### Function: `hasPendingExit`

```solidity
function hasPendingExit(address account) external view returns (bool);
```

@notice Reports whether a member requested exit and therefore cannot begin new governance duties. @param account Address to inspect.

### Function: `getMember`

```solidity
function getMember(address account) external view returns (CommunityTypes.MemberInfo memory);
```

@notice Returns the complete local membership record. @param account Address to inspect. @return Member stake, lifecycle, and proposal-point data.

### Function: `unresolvedObligationCount`

```solidity
function unresolvedObligationCount(address account) external view returns (uint256);
```

@notice Returns outstanding proposal-author obligations. @param account Address to inspect. @return Count that blocks exit.

### Function: `isValidatorEligible`

```solidity
function isValidatorEligible(address account) external view returns (bool);
```

@notice Reports whether an inactive account earned enough proposal points for validator nomination. @param account Address to inspect.

### Function: `setOperationalModules`

```solidity
function setOperationalModules(address proposalModule_, address votingModule_) external onlyHub;
```

@notice Binds the only modules that may create or clear exit obligations.
 @dev One-time binding prevents a later Hub/Admin action from granting a
      replacement contract power to trap or release member exits.
 @param proposalModule_ Deployed CommunityProposalModule address.
 @param votingModule_ Deployed CommunityVotingModule address.

### Function: `join`

```solidity
function join(address account, uint64 communityTime) external onlyHub;
```

@notice Activates membership after a verified-human wallet provides entry stake.
 @param account Wallet joining the Community; supplied by the Hub as msg.sender.
 @param communityTime Pause-adjusted timestamp stored as join time.

### Function: `requestExit`

```solidity
function requestExit(address account, uint64 communityTime) external onlyHub;
```

@notice Starts an active member's cooldown without releasing their stake yet.
 @param account Member requesting exit.
 @param communityTime Pause-adjusted timestamp used to calculate availability.

### Function: `finalizeExit`

```solidity
function finalizeExit(address account, uint64 communityTime, bool archived) external onlyHub;
```

@notice Releases an exit-requested member's stake after all duties clear.
 @param account Member whose exit is finalized.
 @param communityTime Pause-adjusted current timestamp.
 @param archived True when archive waives the remaining cooldown only.

### Function: `addAdmin`

```solidity
function addAdmin(address account) external onlyHub;
```

@notice Adds an Admin after Hub quorum authorization. @param account Inactive non-validator account to promote.

### Function: `removeAdmin`

```solidity
function removeAdmin(address account) external onlyHub;
```

@notice Removes an Admin without permitting removal of the final Admin. @param account Active Admin to remove.

### Function: `addValidator`

```solidity
function addValidator(address account) external onlyHub;
```

@notice Adds a validator after Hub eligibility and quorum checks. @param account Inactive non-Admin account to promote.

### Function: `removeValidator`

```solidity
function removeValidator(address account) external onlyHub;
```

@notice Removes a validator after Hub verifies the validator roster is unlocked. @param account Active validator to remove.

### Function: `addObligation`

```solidity
function addObligation(address account) external onlyObligationAuthority;
```

@notice Adds an unresolved Member-proposal duty that blocks exit. @param account Active member whose obligation count increases.

### Function: `clearObligation`

```solidity
function clearObligation(address account) external onlyObligationAuthority;
```

@notice Clears one resolved Member-proposal duty. @param account Member whose obligation count decreases.

### Function: `awardProposalPoint`

```solidity
function awardProposalPoint(uint256 proposalId, address account) external onlyObligationAuthority;
```

@notice Awards a point when a Member proposal reaches a successful outcome.
 @param proposalId Proposal that earned the point.
 @param account Member proposal author receiving the point.

### Function: `_afterMembershipUpdate`

```solidity
function _afterMembershipUpdate(address) internal virtual;
```

@dev Optional observation hook for separately deployed membership extensions.
      The original module intentionally does nothing; no external authority is added.

### Function: `_isEligibleForExternalVote`

```solidity
function _isEligibleForExternalVote(address account) internal view returns (bool);
```

@dev Active membership without a pending exit may begin new external duties.

### Function: `_activeMember`

```solidity
function _activeMember(address account) private view returns (CommunityTypes.MemberInfo storage member);
```

@dev Returns active member storage or reverts before any lifecycle mutation.

### Function: `_addAdmin`

```solidity
function _addAdmin(address account) private;
```

@dev Grants the Admin role while enforcing role exclusivity.

### Function: `_addValidator`

```solidity
function _addValidator(address account) private;
```

@dev Grants the validator role while enforcing exclusivity and roster cap.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AdminValidatorRoleConflict(address account)`
- `error AlreadyCommunityMember(address account)`
- `error CannotRemoveLastAdmin()`
- `error CommunityV31ModulesAlreadyConfigured()`
- `error ExitAlreadyRequested(address account)`
- `error ExitCooldownNotFinished(uint256 availableAt)`
- `error ExitNotRequested(address account)`
- `error HumanVerificationRequired(address voter)`
- `error InvalidCommunityConfig(string field)`
- `error MembershipExitBlocked(address account)`
- `error NotCommunityHub(address caller)`
- `error NotCommunityMember(address account)`
- `error RoleAlreadyAssigned(address account)`
- `error RoleNotAssigned(address account)`
- `error ZeroAddress(string paramName)`
- `event AdminAdded(address indexed account)`
- `event AdminRemoved(address indexed account)`
- `event MemberJoined(address indexed member, uint256 stake)`
- `event MembershipExitRequested(address indexed member, uint256 availableAt)`
- `event MembershipExited(address indexed member, uint256 stake)`
- `event OperationalModulesConfigured(address indexed proposalModule, address indexed votingModule)`
- `event ProposalPointAwarded(uint256 indexed proposalId, address indexed member, uint256 totalPoints)`
- `event ValidatorAdded(address indexed account)`
- `event ValidatorEligibilityReached(address indexed member, uint256 totalPoints)`
- `event ValidatorRemoved(address indexed account)`
