# CommunityProposalModule

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/modules/CommunityProposalModule.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `3a69327b8bb41b065569c3c2bdbf45441a9cd4b4cb51d8358f8143ab1ea328e2`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityTreasury.sol](../interfaces/ICommunityTreasury.md)
- [V3/interfaces/ICommunityMembershipModule.sol](../interfaces/ICommunityMembershipModule.md)
- [V3/interfaces/ICommunityProposalModule.sol](../interfaces/ICommunityProposalModule.md)
- [V3/libraries/CommunityTypes.sol](../libraries/CommunityTypes.md)
- [utils/Errors.sol](../../V2/utils/Errors.md)
- [V3/utils/CommunityErrors.sol](../utils/CommunityErrors.md)

## CommunityProposalModule

Kind: **contract**. Inherits: `ICommunityProposalModule`.

@title CommunityProposalModule
 @notice Owns V3.1 proposal creation and validator-review state for all four lanes.
 @dev CommunityHub forwards the original caller and Community clock; voting
      state stays in CommunityVotingModule, keeping this module focused on
      proposal and bond lifecycles.
 @custom:version 1.0.1

### State: `hub`

```solidity
address public immutable hub
```

@notice Hub that exclusively forwards proposal lifecycle calls.

### State: `treasury`

```solidity
ICommunityTreasury public immutable treasury
```

@notice Sole USDC custodian for Member proposal bonds and validator rewards.

### State: `membership`

```solidity
ICommunityMembershipModule public immutable membership
```

@notice Membership/role registry used for authorship, validator, and exit checks.

### State: `proposalBondUSDC`

```solidity
uint256 public immutable proposalBondUSDC
```

@notice USDC anti-spam bond required for every Member-origin proposal.

### State: `validatorApprovalThreshold`

```solidity
uint256 public immutable validatorApprovalThreshold
```

@notice Number of validator approvals required to admit a Member proposal.

### State: `validationWindow`

```solidity
uint256 public immutable validationWindow
```

@notice Pause-adjusted duration of a Member proposal validation window.

### State: `validatorRewardEpoch`

```solidity
uint256 public immutable validatorRewardEpoch
```

@notice Pause-adjusted duration of one validator reward epoch.

### State: `validatorActiveThresholdBps`

```solidity
uint256 public immutable validatorActiveThresholdBps
```

@notice Basis-point share of validation cases a validator must complete to earn epoch rewards.

### State: `votingModule`

```solidity
address public votingModule
```

@notice Voting module authorized to mutate voting-related proposal fields.

### State: `proposalCount`

```solidity
uint256 public override proposalCount
```

@notice Monotonic identifier of the latest created proposal.

### State: `pendingValidationProposalCount`

```solidity
uint256 public override pendingValidationProposalCount
```

@notice Number of Member proposals still awaiting validator review.

### State: `currentValidatorRewardEpochId`

```solidity
uint256 public currentValidatorRewardEpochId
```

@notice Identifier of the validator epoch receiving new Member review cases.

### State: `proposals`

```solidity
mapping(uint256 proposalId => CommunityTypes.Proposal proposal) private proposals
```

@dev Full proposal state by monotonic proposal ID.

### State: `validatorDecisionCast`

```solidity
mapping(uint256 proposalId => mapping(address validator => bool cast)) public validatorDecisionCast
```

@dev Prevents a validator from deciding the same proposal twice.

### State: `validatorApprovedProposal`

```solidity
mapping(uint256 proposalId => mapping(address validator => bool approved)) public validatorApprovedProposal
```

@dev Records the direction of each validator's one permitted decision.

### State: `validationEpochIdByProposal`

```solidity
mapping(uint256 proposalId => uint256 epochId) private validationEpochIdByProposal
```

@dev Epoch to which each Member proposal's validator work belongs.

### State: `validatorRewardEpochs`

```solidity
mapping(uint256 epochId => CommunityTypes.ValidatorRewardEpoch epoch) private validatorRewardEpochs
```

@dev Validator reward epoch accounting records.

### State: `validatorValidationCount`

```solidity
mapping(uint256 epochId => mapping(address validator => uint256 count)) public validatorValidationCount
```

@dev Number of review cases completed by each validator during an epoch.

### State: `validatorsByEpoch`

```solidity
mapping(uint256 epochId => address[] validators) private validatorsByEpoch
```

@dev Bounded list of validators that performed at least one review in an epoch.

### State: `validatorRecordedForEpoch`

```solidity
mapping(uint256 epochId => mapping(address validator => bool recorded)) private validatorRecordedForEpoch
```

@dev Prevents duplicate entries in validatorsByEpoch.

### Event: `ProposalCreated`

```solidity
event ProposalCreated(uint256 indexed proposalId, address indexed creator, CommunityTypes.ProposalOrigin origin, CommunityTypes.ProposalMode mode);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ValidatorDecisionCast`

```solidity
event ValidatorDecisionCast(uint256 indexed proposalId, address indexed validator, bool approved);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ProposalValidationFinalized`

```solidity
event ProposalValidationFinalized(uint256 indexed proposalId, bool approved);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ValidatorRewardEpochRolled`

```solidity
event ValidatorRewardEpochRolled(uint256 indexed epochId, uint64 startTime, uint64 endTime);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `VotingModuleConfigured`

```solidity
event VotingModuleConfigured(address indexed votingModule);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Modifier: `onlyHub`

```solidity
modifier onlyHub();
```

@notice Restricts user-facing lifecycle calls to the immutable Hub.

### Modifier: `onlyVotingModule`

```solidity
modifier onlyVotingModule();
```

@notice Restricts vote totals and settlement state to the configured Voting module.

### Function: `constructor`

```solidity
constructor(
        address hub_,
        ICommunityTreasury treasury_,
        ICommunityMembershipModule membership_,
        uint256 proposalBondUSDC_,
        uint256 validatorApprovalThreshold_,
        uint256 validationWindow_,
        uint256 validatorRewardEpoch_,
        uint256 validatorActiveThresholdBps_,
        uint64 initialCommunityTime_
    );
```

@notice Creates the isolated proposal and validator-review state for one Community.
 @param hub_ Hub that routes all external proposal actions.
 @param treasury_ Treasury that locks, returns, or slashes Member proposal bonds.
 @param membership_ Membership module used for author and validator checks.
 @param proposalBondUSDC_ Fixed USDC anti-spam bond for Member proposals.
 @param validatorApprovalThreshold_ Approvals needed before a Member proposal can proceed.
 @param validationWindow_ Community-clock deadline for one validator review.
 @param validatorRewardEpoch_ Community-clock duration of a validator activity epoch.
 @param validatorActiveThresholdBps_ Minimum share of available cases needed for epoch rewards.
 @param initialCommunityTime_ Hub Community clock at module creation; opens epoch one.

### Function: `setVotingModule`

```solidity
function setVotingModule(address votingModule_) external onlyHub;
```

@notice Binds the Voting module exactly once after module deployment.
 @param votingModule_ Deployed CommunityVotingModule address.

### Function: `getProposal`

```solidity
function getProposal(uint256 proposalId) external view returns (CommunityTypes.Proposal memory);
```

@notice Returns one proposal. @param proposalId Proposal identifier. @return Full proposal state.

### Function: `getValidationEpoch`

```solidity
function getValidationEpoch(uint256 proposalId) external view returns (uint256);
```

@notice Returns the validator epoch assigned to a Member proposal. @param proposalId Proposal identifier. @return Epoch identifier, or zero for Admin proposals.

### Function: `getValidatorRewardEpoch`

```solidity
function getValidatorRewardEpoch(uint256 epochId) external view returns (CommunityTypes.ValidatorRewardEpoch memory);
```

@notice Returns validator reward epoch data. @param epochId Epoch identifier. @return Epoch activity and finalization record.

### Function: `isValidatorActiveForEpoch`

```solidity
function isValidatorActiveForEpoch(uint256 epochId, address validator) external view returns (bool);
```

@notice Reports whether a validator completed the required share of epoch review cases.
 @param epochId Finalized validator reward epoch.
 @param validator Validator address to inspect.
 @return True only when the epoch is finalized and activity meets the ceiling-rounded threshold.

### Function: `createAdminBinary`

```solidity
function createAdminBinary(address creator, string calldata title, string calldata description, string calldata metadataURI, uint64 communityTime)
        external onlyHub returns (uint256);
```

@notice Creates an Admin binary proposal ready for voting. @param creator Admin author. @param title Proposal title. @param description Proposal body. @param metadataURI Off-chain metadata. @param communityTime Hub Community timestamp. @return New proposal identifier.

### Function: `createAdminSlate`

```solidity
function createAdminSlate(address creator, string calldata title, string calldata description, string calldata metadataURI, uint64 communityTime)
        external onlyHub returns (uint256);
```

@notice Creates an Admin slate proposal ready for round assignment. @param creator Admin author. @param title Proposal title. @param description Proposal body. @param metadataURI Off-chain metadata. @param communityTime Hub Community timestamp. @return New proposal identifier.

### Function: `createMemberBinary`

```solidity
function createMemberBinary(address creator, string calldata title, string calldata description, string calldata metadataURI, uint64 communityTime)
        external onlyHub returns (uint256);
```

@notice Creates a bonded Member binary proposal awaiting validators. @param creator Active Member author. @param title Proposal title. @param description Proposal body. @param metadataURI Off-chain metadata. @param communityTime Hub Community timestamp. @return New proposal identifier.

### Function: `createMemberSlate`

```solidity
function createMemberSlate(address creator, string calldata title, string calldata description, string calldata metadataURI, uint64 communityTime)
        external onlyHub returns (uint256);
```

@notice Creates a bonded Member slate proposal awaiting validators. @param creator Active Member author. @param title Proposal title. @param description Proposal body. @param metadataURI Off-chain metadata. @param communityTime Hub Community timestamp. @return New proposal identifier.

### Function: `castValidationDecision`

```solidity
function castValidationDecision(address validator, uint256 proposalId, bool approved, uint64 communityTime) external onlyHub;
```

@notice Records one validator's approval or rejection and finalizes early when possible.
 @param validator Validator whose Hub-routed decision is recorded.
 @param proposalId Pending Member proposal.
 @param approved True for approval, false for rejection.
 @param communityTime Current pause-adjusted Community timestamp.

### Function: `finalizeExpiredValidation`

```solidity
function finalizeExpiredValidation(uint256 proposalId, uint64 communityTime) external onlyHub;
```

@notice Finalizes a validation window after its deadline. @param proposalId Pending Member proposal. @param communityTime Current Community timestamp.

### Function: `rollValidatorRewardEpoch`

```solidity
function rollValidatorRewardEpoch(uint64 communityTime) external onlyHub returns (uint256 epochId);
```

@notice Rolls an elapsed validator epoch if necessary. @param communityTime Current Community timestamp. @return epochId Current/open epoch identifier.

### Function: `finalizeValidatorRewardEpoch`

```solidity
function finalizeValidatorRewardEpoch(uint256 epochId, uint64 communityTime) external onlyHub;
```

@notice Finalizes a closed validator activity epoch and opens its Treasury reward claims.
 @dev The bounded validator roster is recorded only for validators that reviewed a case,
      so finalization never scans the member set.
 @param epochId Elapsed epoch identifier.
 @param communityTime Current Community timestamp.

### Function: `markBinaryVotingOpened`

```solidity
function markBinaryVotingOpened(uint256 proposalId, uint64 communityTime, uint256 duration) external onlyVotingModule;
```

@notice Marks an approved binary proposal as open. @param proposalId Binary proposal. @param communityTime Opening Community timestamp. @param duration Immutable voting duration in seconds.

### Function: `markRoundAssigned`

```solidity
function markRoundAssigned(uint256 proposalId, uint256 roundId) external onlyVotingModule;
```

@notice Assigns an approved slate proposal to one round. @param proposalId Slate proposal. @param roundId New round identifier.

### Function: `recordBinaryVote`

```solidity
function recordBinaryVote(uint256 proposalId, CommunityTypes.VoteChoice choice, uint256 amount) external onlyVotingModule;
```

@notice Adds settled-escrow weight to a binary proposal total. @param proposalId Binary proposal. @param choice YES or NO. @param amount USDC vote weight.

### Function: `recordSlateVote`

```solidity
function recordSlateVote(uint256 proposalId, uint256 amount) external onlyVotingModule;
```

@notice Adds settled-escrow weight to a slate proposal total. @param proposalId Slate proposal. @param amount USDC vote weight.

### Function: `settleBinaryProposal`

```solidity
function settleBinaryProposal(uint256 proposalId, bool accepted) external onlyVotingModule;
```

@notice Marks a binary proposal settled and resolves a Member bond/obligation. @param proposalId Binary proposal. @param accepted True when YES weight exceeded NO weight.

### Function: `settleSlateProposal`

```solidity
function settleSlateProposal(uint256 proposalId, bool won) external onlyVotingModule;
```

@notice Marks a slate proposal settled and resolves a Member bond/obligation. @param proposalId Slate proposal. @param won True for the round winner.

### Function: `_settleMemberProposal`

```solidity
function _settleMemberProposal(uint256 proposalId, CommunityTypes.Proposal storage proposal, bool accepted) private;
```

@dev Returns a Member bond, clears exit obligation, and awards one point only for an accepted outcome.

### Function: `_createAdmin`

```solidity
function _createAdmin(address creator, CommunityTypes.ProposalMode mode, string calldata title, string calldata description, string calldata metadataURI, uint64 communityTime)
        private returns (uint256 proposalId);
```

@dev Creates an Admin proposal without validator review or bond custody.

### Function: `_createMember`

```solidity
function _createMember(address creator, CommunityTypes.ProposalMode mode, string calldata title, string calldata description, string calldata metadataURI, uint64 communityTime)
        private returns (uint256 proposalId);
```

@dev Creates a Member proposal, rolls an epoch if needed, locks its bond, and blocks author exit.

### Function: `_finalizeValidation`

```solidity
function _finalizeValidation(uint256 proposalId, bool approved) private;
```

@dev Resolves review outcome: admit the proposal, or slash its bond and clear author obligation.

### Function: `_proposalForValidation`

```solidity
function _proposalForValidation(uint256 proposalId, uint64 communityTime) private view returns (CommunityTypes.Proposal storage proposal);
```

@dev Loads a still-open Member validation record; a zero clock intentionally skips deadline checking for expiry finalization.

### Function: `_proposal`

```solidity
function _proposal(uint256 proposalId) private view returns (CommunityTypes.Proposal storage proposal);
```

@dev Loads existing proposal storage.

### Function: `_requireProposal`

```solidity
function _requireProposal(uint256 proposalId) private view;
```

@dev Reverts unless `proposalId` is inside the monotonic proposal range.

### Function: `_rollEpoch`

```solidity
function _rollEpoch(uint64 communityTime) private;
```

@dev Opens a new validator epoch only after the current Community-clock epoch ends.

### Function: `_openEpoch`

```solidity
function _openEpoch(uint256 epochId, uint64 startTime) private;
```

@dev Initializes one empty validator activity epoch.

### Function: `_requiredValidationCases`

```solidity
function _requiredValidationCases(uint256 availableCases) private view returns (uint256);
```

@dev Ceiling-rounds the configured validator activity percentage so partial work cannot round down to zero.

### Function: `_requireText`

```solidity
function _requireText(string calldata title, string calldata description) private pure;
```

@dev Rejects proposals without a meaningful title and description.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error CommunityProposalNotFound(uint256 proposalId)`
- `error CommunityV31ModulesAlreadyConfigured()`
- `error InvalidCommunityConfig(string field)`
- `error InvalidProposalState(uint256 proposalId)`
- `error InvalidRoundProposal(uint256 proposalId)`
- `error NotCommunityAdmin(address account)`
- `error NotCommunityHub(address caller)`
- `error NotCommunityMember(address account)`
- `error NotCommunityValidator(address account)`
- `error ProposalAlreadySettled(uint256 proposalId)`
- `error ValidationStillOpen(uint256 proposalId, uint256 availableAt)`
- `error ValidationWindowClosed(uint256 proposalId)`
- `error ValidatorDecisionAlreadyCast(uint256 proposalId, address validator)`
- `error ValidatorRewardEpochAlreadyFinalized(uint256 epochId)`
- `error ValidatorRewardEpochNotFound(uint256 epochId)`
- `error ZeroAddress(string paramName)`
- `error ZeroLength(string field)`
- `event ProposalCreated(uint256 indexed proposalId, address indexed creator, uint8 origin, uint8 mode)`
- `event ProposalValidationFinalized(uint256 indexed proposalId, bool approved)`
- `event ValidatorDecisionCast(uint256 indexed proposalId, address indexed validator, bool approved)`
- `event ValidatorRewardEpochRolled(uint256 indexed epochId, uint64 startTime, uint64 endTime)`
- `event VotingModuleConfigured(address indexed votingModule)`
