# FundingPoolUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../DAO/FundingPoolUpgradeable.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `ac608c985799ec380ddb1a7953c2c745bc0faff24f376da94d8cfb183390ada1`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/utils/PausableUpgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/math/Math.sol` (external dependency; see the pinned lockfile).
- [extensions/Roles/RolesAwareUpgradeable.sol](../extensions/Roles/RolesAwareUpgradeable.md)
- [interfaces/IFundingPool.sol](../interfaces/IFundingPool.md)
- [interfaces/IIdeaRegistry.sol](../interfaces/IIdeaRegistry.md)
- [interfaces/ICommunityFactoryRegistry.sol](../interfaces/ICommunityFactoryRegistry.md)
- [interfaces/IProtocolRevenueTreasury.sol](../interfaces/IProtocolRevenueTreasury.md)
- [utils/Errors.sol](../utils/Errors.md)

## FundingPoolUpgradeable

Kind: **contract**. Inherits: `Initializable`, `ReentrancyGuardUpgradeable`, `PausableUpgradeable`, `RolesAwareUpgradeable`, `IFundingPool`.

@title FundingPool
 @notice Manages USDC deposits and distributes grants to winning ideas
 @dev Handles donor balances, fund safekeeping, and controlled distribution
 @dev Pausable, Upgradeable. Revenue is disabled by default and snapshotted only
      for newly opened rounds; old reserves and Community inflows are not revenue.
 
 @custom:version 2.0.0

### State: `usdc`

```solidity
IERC20 public usdc
```

@notice USDC contract used for all treasury flows

### State: `ideaRegistry`

```solidity
IIdeaRegistry public ideaRegistry
```

@notice IdeaRegistry contract address for author verification

### State: `totalPoolBalance`

```solidity
uint256 public totalPoolBalance
```

@notice Total tokens held in the pool

### State: `protocolReserve`

```solidity
uint256 public protocolReserve
```

@notice Protocol reserve retained after distributions

### Struct: `Distribution`

```solidity
struct Distribution {
        uint256 roundId;
        uint256 ideaId;
        uint256 amount;
        uint256 distributedAt;
    }
```

@notice Structure representing a fund distribution record
 @param roundId Identifier of the funding round
 @param ideaId Identifier of the winning idea
 @param amount Amount of tokens distributed
 @param distributedAt Timestamp when distribution occurred

### State: `donorBalances`

```solidity
mapping(address => uint256) public donorBalances
```

@notice Mapping from donor address to their deposited amount

### State: `_poolByRoundAndIdea`

```solidity
mapping(uint256 => mapping(uint256 => uint256)) public _poolByRoundAndIdea
```

@notice Mapping of pool history for Round & ideas: roundId => ideaId => amount

### State: `distributionHistory`

```solidity
Distribution[] public distributionHistory
```

@dev Array of all historical distributions

### State: `distributed`

```solidity
mapping(uint256 => bool) public distributed
```

@dev Mapping from round ID to distribution status

### State: `authorStakeByIdea`

```solidity
mapping(uint256 => uint256) public authorStakeByIdea
```

@notice Mapping from idea ID to locked author stake amount
 @dev Tracks per-idea author deposits in 6-decimal USDC units.

### State: `communityFactory`

```solidity
address public communityFactory
```

@notice BERT V3 Factory authorized to authenticate CommunityTreasury reserve inflows

### Struct: `Pledge`

```solidity
struct Pledge {
        uint256 ideaId;
        uint256 amount;
        bool refundClaimed;
    }
```

@dev Individual pledge data is deliberately separate from donor balances.

### State: `pledgeFeeBps`

```solidity
uint256 public pledgeFeeBps
```

@notice Pledge fee in basis points, charged only when a round funds a winner.

### State: `fundingRoundOpened`

```solidity
mapping(uint256 => bool) public fundingRoundOpened
```

@notice Funding-round lifecycle and selected winner.

### State: `fundingRoundSettled`

```solidity
mapping(uint256 => bool) public fundingRoundSettled
```

Visibility: public. No field-level NatSpec is present.

### State: `fundingRoundWinner`

```solidity
mapping(uint256 => uint256) public fundingRoundWinner
```

Visibility: public. No field-level NatSpec is present.

### State: `fundingRoundFeeBps`

```solidity
mapping(uint256 => uint256) public fundingRoundFeeBps
```

@notice Immutable fee snapshots, one per opened funding round.

### State: `pledges`

```solidity
mapping(uint256 => mapping(address => Pledge)) private pledges
```

@notice One wallet may have exactly one refundable pledge in one funding round.

### State: `pendingProtocolFeeByRound`

```solidity
mapping(uint256 => uint256) public pendingProtocolFeeByRound
```

@notice Fee held in escrow until the winning author actually starts the grant.

### State: `fundingRoundFeeFinalized`

```solidity
mapping(uint256 => bool) public fundingRoundFeeFinalized
```

Visibility: public. No field-level NatSpec is present.

### State: `fundingRoundCancelled`

```solidity
mapping(uint256 => bool) public fundingRoundCancelled
```

Visibility: public. No field-level NatSpec is present.

### State: `grantRefundActive`

```solidity
mapping(uint256 => bool) public grantRefundActive
```

Visibility: public. No field-level NatSpec is present.

### State: `winningGrossPledgeByRound`

```solidity
mapping(uint256 => uint256) public winningGrossPledgeByRound
```

Visibility: public. No field-level NatSpec is present.

### State: `winningPledgeCountByRound`

```solidity
mapping(uint256 => uint256) public winningPledgeCountByRound
```

Visibility: public. No field-level NatSpec is present.

### State: `grantRefundTotalByRound`

```solidity
mapping(uint256 => uint256) public grantRefundTotalByRound
```

Visibility: public. No field-level NatSpec is present.

### State: `grantRefundPaidByRound`

```solidity
mapping(uint256 => uint256) public grantRefundPaidByRound
```

Visibility: public. No field-level NatSpec is present.

### State: `grantRefundClaimCountByRound`

```solidity
mapping(uint256 => uint256) public grantRefundClaimCountByRound
```

Visibility: public. No field-level NatSpec is present.

### State: `_pledgeCountByRoundAndIdea`

```solidity
mapping(uint256 => mapping(uint256 => uint256)) private _pledgeCountByRoundAndIdea
```

Visibility: private. No field-level NatSpec is present.

### State: `progressiveFundingRoundFeeStarted`

```solidity
mapping(uint256 => bool) public progressiveFundingRoundFeeStarted
```

@notice V2.3 fee accounting. Fees vest only as the matching grant tranches are released.

### State: `progressiveFeeReleasedByRound`

```solidity
mapping(uint256 => uint256) public progressiveFeeReleasedByRound
```

Visibility: public. No field-level NatSpec is present.

### State: `progressiveFeeTrancheBpsByRound`

```solidity
mapping(uint256 => uint256) public progressiveFeeTrancheBpsByRound
```

Visibility: public. No field-level NatSpec is present.

### State: `progressiveFeeRestoredForRefund`

```solidity
mapping(uint256 => bool) public progressiveFeeRestoredForRefund
```

Visibility: public. No field-level NatSpec is present.

### State: `approvedCommunityFactories`

```solidity
mapping(address => bool) public approvedCommunityFactories
```

@notice Factories explicitly allowed to authenticate active CommunityTreasury reserve callers.
 @dev Appended for the V3.1 release. It preserves legacy proxy storage and allows V3.0
      and V3.1 Factories to coexist without replacing each other's reserve-routing access.

### State: `approvedCommunityFactoryList`

```solidity
address[] private approvedCommunityFactoryList
```

@dev Enumerable allowlist required to authenticate a Treasury against each approved Factory.
      The list is deliberately capped because `receiveCommunityReserve` checks it onchain.

### State: `MAX_COMMUNITY_FACTORIES`

```solidity
uint256 public constant MAX_COMMUNITY_FACTORIES = 16
```

@notice Maximum Factory count permitted for CommunityTreasury reserve authentication.

### State: `REVENUE_POLICY_DELAY`

```solidity
uint256 public constant REVENUE_POLICY_DELAY = 48 hours
```

@notice Minimum public notice before a revenue policy affects future rounds.

### State: `revenueAsset`

```solidity
address public revenueAsset
```

@notice Token permanently pinned when a valid revenue policy is first scheduled.

### State: `revenueTreasury`

```solidity
address public revenueTreasury
```

@notice Current receiver used only when snapshotting a newly opened round.

### State: `revenueShareBps`

```solidity
uint256 public revenueShareBps
```

@notice Share of earned success fees assigned to that receiver, not a new pledge fee.

### State: `scheduledRevenueTreasury`

```solidity
address public scheduledRevenueTreasury
```

@notice Receiver proposed for the next policy; zero is allowed only with zero share.

### State: `scheduledRevenueShareBps`

```solidity
uint256 public scheduledRevenueShareBps
```

@notice Proposed share of earned fees in basis points.

### State: `revenuePolicyReadyAt`

```solidity
uint256 public revenuePolicyReadyAt
```

@notice Earliest execution timestamp; zero means no scheduled policy exists.

### Struct: `RoundRevenue`

```solidity
struct RoundRevenue {
        address treasury;
        uint256 shareBps;
        uint256 accrued;
        uint256 eligibleFee;
        uint256 totalFee;
    }
```

@notice Immutable round policy and cumulative earned Treasury entitlement.
 @param treasury Receiver fixed when the round opens.
 @param shareBps Share of earned fees, using a 10,000 denominator.
 @param accrued Cumulative entitlement including amounts already collected.
 @param eligibleFee Fee attributable to recorded winning pledges, excluding reserve top-ups.
 @param totalFee Total fee fixed by the existing settlement logic.

### State: `fundingRoundRevenue`

```solidity
mapping(uint256 => RoundRevenue) public fundingRoundRevenue
```

@notice Policy snapshots; pre-upgrade rounds have zero share and remain unchanged.

### State: `pendingRevenueByTreasury`

```solidity
mapping(address => uint256) public pendingRevenueByTreasury
```

@notice Earned, unpaid entitlement payable exclusively to each receiver.

### State: `totalPendingProtocolRevenue`

```solidity
uint256 public totalPendingProtocolRevenue
```

@notice Total earned revenue earmarked outside protocolReserve but still held here.

### State: `revenueEligiblePledges`

```solidity
mapping(uint256 => mapping(uint256 => uint256)) public revenueEligiblePledges
```

@notice Actual pledge principal recorded for revenue-enabled round/idea pairs.
 @dev Reserve allocation never increases this source-specific counter.

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize(
        address _usdc,
        address _ideaRegistry,
        address _rolesRegistry
    ) public initializer;
```

@notice Initializes the FundingPool contract
 @param _usdc USDC contract address
 @param _ideaRegistry IdeaRegistry contract address
 @custom:emits FundingPoolInitialized
 @custom:requires All addresses must be non-zero

### Function: `initializeConditionalPledges`

```solidity
function initializeConditionalPledges(uint256 initialFeeBps) external reinitializer(2) onlyAdmin;
```

@notice Initializes conditional-pledge configuration on an already initialized legacy proxy.
 @dev `initialize` cannot run during a proxy upgrade, so this one-time migration sets the
      first fee used by newly opened rounds without touching existing pool accounting.

### Function: `initializeCommunityFactoryAllowlist`

```solidity
function initializeCommunityFactoryAllowlist() external reinitializer(3) onlyAdmin;
```

@notice Seeds the V3 Factory allowlist from the legacy configured Factory after upgrade.
 @dev This one-time migration preserves V3.0 reserve routing before a V3.1 Factory is added.
      It may initialize an empty allowlist when no legacy Factory was configured.
 @custom:emits CommunityFactoryApprovalUpdated

### Function: `deposit`

```solidity
function deposit(uint256 amount) external nonReentrant whenNotPaused;
```

@notice Deposits USDC into the funding pool
 @dev Transfers tokens from caller to contract, updates donor balance
 @param amount Amount of tokens to deposit
 @custom:emits FundsDeposited
 @custom:emits PoolBalanceUpdated
 @custom:requires amount > 0
 @custom:reentrancy protected

### Function: `receiveCommunityReserve`

```solidity
function receiveCommunityReserve(uint256 amount) external nonReentrant whenNotPaused;
```

@notice Pulls USDC routed by an active BERT V3 CommunityTreasury into protocol reserve
 @dev Unlike `deposit`, this does not create a donor balance because V3 outcomes are protocol revenue.
 @param amount Amount of USDC to move from the calling CommunityTreasury
 @custom:requires At least one V3 Factory allowlisted and caller active in one of them

### Function: `depositAuthorStakeFrom`

```solidity
function depositAuthorStakeFrom(
        address from,
        uint256 ideaId,
        uint256 amount
    ) external onlyIdeaRegistry nonReentrant;
```

@notice Deposits author stake for a newly created idea
 @dev Can only be called by the IdeaRegistry contract.
      This is separate from voter deposits because the amount is locked
      against the idea itself and can later be slashed into `protocolReserve`
      if the idea is rejected.
 @param from Address from which tokens are transferred
 @param ideaId ID of the idea being created
 @param amount Amount of tokens to deposit

### Function: `openFundingRound`

```solidity
function openFundingRound(uint256 roundId) external onlyVotingSystem;
```

@notice Opens the escrow ledger for one funding round.
 @dev The voting system calls this before any user can deposit a pledge.

### Function: `recordPledgeFrom`

```solidity
function recordPledgeFrom(
        address from,
        uint256 roundId,
        uint256 ideaId,
        uint256 amount
    ) external onlyVotingSystem nonReentrant whenNotPaused;
```

@notice Pulls and records a refundable pledge made through a funding round.

### Function: `settleFundingRound`

```solidity
function settleFundingRound(
        uint256 roundId,
        uint256 winningIdeaId
    ) external onlyVotingSystem nonReentrant;
```

@notice Settles a funding round, retaining the configured fee only from its winner.
 @dev A zero winner makes every recorded pledge refundable.

### Function: `finalizeFundingRoundFee`

```solidity
function finalizeFundingRoundFee(uint256 roundId) external onlyDistributor nonReentrant;
```

@notice Finalizes a successful-round fee only after its author claims the grant.

### Function: `beginProgressiveFundingRoundFee`

```solidity
function beginProgressiveFundingRoundFee(uint256 roundId) external onlyDistributor nonReentrant;
```

@notice Starts V2.3 progressive fee vesting after the winning author starts their grant.
 @dev The legacy `finalizeFundingRoundFee` path remains unchanged for V2.2 grants.

### Function: `releaseProgressiveFundingRoundFee`

```solidity
function releaseProgressiveFundingRoundFee(
        uint256 roundId,
        uint256 cumulativeTrancheBps
    ) external onlyDistributor nonReentrant;
```

@notice Releases the earned portion of a V2.3 funding-round fee to protocol reserve.
 @dev `cumulativeTrancheBps` is monotonic. The caller supplies 2,000, 6,000, and
      10,000 for the fixed 20/40/40 grant schedule.

### Function: `cancelUnclaimedFundingRound`

```solidity
function cancelUnclaimedFundingRound(uint256 roundId) external onlyDistributor nonReentrant;
```

@notice Makes a never-claimed winning pledge fully refundable, including its pending fee.

### Function: `activateGrantRefund`

```solidity
function activateGrantRefund(uint256 roundId) external onlyDistributor nonReentrant;
```

@notice Opens proportional refunds for the unspent portion of an expired live grant.

### Function: `claimPledgeRefund`

```solidity
function claimPledgeRefund(uint256 roundId) external nonReentrant whenNotPaused returns (uint256 amount);
```

@notice Returns a losing pledge, a fully cancelled winning pledge, or an expired grant remainder.

### Function: `previewNetFunding`

```solidity
function previewNetFunding(uint256 grossAmount) external view returns (uint256);
```

@notice Previews the amount remaining for the author after the configured pledge fee.

### Function: `previewRoundNetFunding`

```solidity
function previewRoundNetFunding(uint256 roundId, uint256 grossAmount) external view returns (uint256);
```

@notice Previews net funding with the fee fixed when this round opened.

### Function: `getFundingRoundSettlement`

```solidity
function getFundingRoundSettlement(uint256 roundId)
        external
        view
        returns (bool opened, bool settled, uint256 winningIdeaId);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `getPledge`

```solidity
function getPledge(uint256 roundId, address voter)
        external
        view
        returns (uint256 ideaId, uint256 amount, bool refundClaimed);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `scheduleRevenuePolicy`

```solidity
function scheduleRevenuePolicy(address treasury, uint256 shareBps) external onlyAdmin;
```

@notice Announces a future-round fee split, without changing any existing round.
 @param treasury Receiver bound to this proxy and USDC; zero disables revenue.
 @param shareBps Share of earned fees, at most 10,000; zero requires zero receiver.
 @dev Replacing a proposal restarts its full delay. Once scheduled, the token
      remains pinned even if the proposal is cancelled. A receiver's identity
      getters are validation, not proof of trustworthy bytecode.

### Function: `cancelRevenuePolicy`

```solidity
function cancelRevenuePolicy() external onlyAdmin;
```

@notice Cancels a proposed policy without modifying active or round-local rules.
 @dev Restricted to protocol administrators; the token pin is not cleared.

### Function: `executeRevenuePolicy`

```solidity
function executeRevenuePolicy() external;
```

@notice Applies the exact announced policy after its public notice period.
 @dev Permissionless execution, including while paused. It never rewrites a round.

### Function: `claimProtocolRevenue`

```solidity
function claimProtocolRevenue(uint256 amount) external nonReentrant whenNotPaused;
```

@notice Pays only the calling Treasury's already earned success-fee entitlement.
 @param amount Amount to transfer to msg.sender, never an arbitrary recipient.
 @dev Separate pull operation: a failed collection cannot block a grant tranche.
      Reserve, grants, bonds, pending fees and donations never mint entitlement.

### Function: `getTreasuryAccounting`

```solidity
function getTreasuryAccounting() external view returns (
        uint256 actual, uint256 accounted, uint256 reserve, uint256 revenue,
        uint256 otherFunds, uint256 surplus, uint256 shortfall
    );
```

@notice Reports custody, reserve and revenue without labelling other funds as profit.
 @return actual Actual pool token balance.
 @return accounted Total recorded custody, including reserve and earned revenue.
 @return reserve Protocol reserve, not withdrawable team revenue.
 @return revenue Earned revenue still payable to immutable round receivers.
 @return otherFunds Other recorded capital: bonds, pledges, grant/fee escrow and donations.
 @return surplus Unrecorded direct token transfers, never automatically revenue.
 @return shortfall Amount by which actual custody is below its recorded total.
 @dev Historical per-category aggregate counters do not exist; otherFunds must
      not be presented as a full breakdown of historical liabilities.

### Function: `_accountEarnedFee`

```solidity
function _accountEarnedFee(uint256 roundId, uint256 amount, uint256 cumulativeFee)
        private returns (uint256 retained);
```

@dev Allocates only newly earned fees; cumulative rounding makes collection timing irrelevant.
 @param roundId Round whose policy was fixed before pledges were accepted.
 @param amount Newly earned fee amount.
 @param cumulativeFee Total fee earned across this round's released tranches.
 @return retained Portion of amount remaining in protocol reserve.

### Function: `_validateRevenuePolicy`

```solidity
function _validateRevenuePolicy(address treasury, uint256 shareBps) private view;
```

@dev Checks a proposed receiver without calling it from grant settlement or fee vesting.
 @param treasury Proposed receiver; zero must be paired with zero share.
 @param shareBps Proposed share of earned fees in basis points.

### Function: `setPledgeFeeBps`

```solidity
function setPledgeFeeBps(uint256 feeBps) external onlyAdmin;
```

@notice Configures the successful-round fee; 10% is the hard safety ceiling.

### Function: `distributeFunds`

```solidity
function distributeFunds(
        uint256 roundId,
        uint256 ideaId,
        uint256 amount
    ) external 
      onlyDistributor
      nonReentrant 
      whenNotPaused;
```

@notice Distributes funds to a winning idea (only distributor role can call)
 @dev Transfers tokens to idea author, records distribution
 @param roundId Grant round identifier
 @param ideaId Winning idea identifier
 @param amount Amount to distribute
 @custom:emits FundsDistributed
 @custom:emits PoolBalanceUpdated
 @custom:requires Only addresses with GRANT_ROLE can call
 @custom:requires round not previously distributed
 @custom:requires amount > 0 and ≤ pool balance for that idea in the round
 @custom:reentrancy protected

### Function: `slashAuthorStakeToReserve`

```solidity
function slashAuthorStakeToReserve(uint256 ideaId) external onlyIdeaRegistry;
```

@notice Slashes an author's stake into protocol reserve
 @dev Can only be called by the IdeaRegistry contract.
      If the stake is already zero, the function exits silently so repeated
      rejection handling does not break downstream state transitions.
 @param ideaId ID of the rejected idea

### Function: `releaseAuthorStakeToAuthor`

```solidity
function releaseAuthorStakeToAuthor(uint256 ideaId) external onlyIdeaRegistry nonReentrant;
```

@notice Releases the author bond once a winning proposal starts its grant lifecycle.

### Function: `getDistributionCount`

```solidity
function getDistributionCount() external view returns (uint256);
```

@notice Returns the total number of distributions made
 @return count Number of distribution records

### Function: `getDistribution`

```solidity
function getDistribution(uint256 index) external view returns (
        uint256 roundId,
        uint256 ideaId,
        uint256 amount,
        uint256 distributedAt
    );
```

@notice Returns distribution details by index
 @param index Position in distributionHistory array
 @return roundId Grant round identifier
 @return ideaId Winning idea identifier
 @return amount Distributed amount
 @return distributedAt Distribution timestamp
 @custom:requires index must be within bounds

### Function: `isDistributed`

```solidity
function isDistributed(uint256 roundId) external view returns (bool);
```

@notice Checks if funds have been distributed for a specific round
 @param roundId The ID of the round to check
 @return bool True if funds have been distributed for this round, false otherwise
 @custom:requires roundId > 0

### Function: `poolByRoundAndIdea`

```solidity
function poolByRoundAndIdea(uint256 roundId, uint256 ideaId) external view returns (uint256);
```

@notice Gets the pool balance for a specific idea in a specific round
 @param roundId The ID of the round
 @param ideaId The ID of the idea
 @return uint256 The amount of tokens allocated to this idea in this round
 @custom:requires roundId > 0
 @custom:requires ideaId > 0

### Function: `allocateReserveToIdea`

```solidity
function allocateReserveToIdea(uint256 roundId, uint256 ideaId, uint256 amount) external onlyAdmin;
```

@notice Allocates protocol reserve to a specific round/idea
 @dev Only callable by the admin
 @param roundId The ID of the round
 @param ideaId The ID of the idea
 @param amount Amount of reserve to allocate

### Function: `governanceToken`

```solidity
function governanceToken() external view returns (IERC20 token);
```

@notice Returns the deprecated governance-token compatibility getter
 @dev Older integrations still expect `governanceToken()`, but the protocol
      now settles exclusively in USDC.

### Function: `setUsdc`

```solidity
function setUsdc(address _newToken) public onlyAdmin;
```

@notice Updates the USDC contract address
 @dev Can only be called by the contract admin
 @param _newToken New USDC token address
 @custom:emits UsdcUpdated
 @custom:emits GovernanceTokenUpdated
 @custom:requires _newToken cannot be zero address

### Function: `setGovernanceToken`

```solidity
function setGovernanceToken(address _newToken) external onlyAdmin;
```

@notice Deprecated compatibility setter retained for older tooling
 @param _newToken New USDC token address

### Function: `setIdeaRegistry`

```solidity
function setIdeaRegistry(address _newRegistry) external onlyAdmin;
```

@notice Updates the idea registry contract address
 @dev Can only be called by the contract admin
 @param _newRegistry New idea registry address
 @custom:emits IdeaRegistryUpdated
 @custom:requires _newRegistry cannot be zero address

### Function: `setCommunityFactory`

```solidity
function setCommunityFactory(address _communityFactory) external onlyAdmin;
```

@notice Records the legacy primary V3 Factory and allows it to authenticate reserve contributors.
 @dev Retained for ABI compatibility. It never revokes a previously allowlisted Factory;
      use `setCommunityFactoryApproval` for explicit additive or revocation changes.
 @param _communityFactory Factory address for active CommunityTreasury validation.
 @custom:emits CommunityFactoryUpdated
 @custom:emits CommunityFactoryApprovalUpdated

### Function: `setCommunityFactoryApproval`

```solidity
function setCommunityFactoryApproval(address factory, bool approved) external onlyAdmin;
```

@notice Adds or revokes a Factory that may authenticate active CommunityTreasury callers.
 @dev Revocation blocks future reserve transfers from that Factory; it does not modify
      historical accounting or any Community Treasury balance.
 @param factory CommunityFactory registry address.
 @param approved Whether the Factory may authenticate reserve callers.
 @custom:emits CommunityFactoryApprovalUpdated

### Function: `isCommunityFactoryApproved`

```solidity
function isCommunityFactoryApproved(address factory) external view returns (bool);
```

@notice Reports whether a Factory may authenticate CommunityTreasury reserve callers.
 @param factory CommunityFactory registry address to inspect.
 @return True when the Factory is explicitly allowlisted.

### Function: `communityFactoryCount`

```solidity
function communityFactoryCount() external view returns (uint256);
```

@notice Returns the number of Factory addresses retained in the reserve-routing registry.
 @dev Includes revoked entries so an address can be reapproved without shifting indices.

### Function: `communityFactoryAt`

```solidity
function communityFactoryAt(uint256 index) external view returns (address);
```

@notice Returns a Factory address retained in the reserve-routing registry.
 @param index Zero-based Factory registry index.

### Function: `_setCommunityFactoryApproval`

```solidity
function _setCommunityFactoryApproval(address factory, bool approved) internal;
```

@dev Updates the Factory allowlist while preserving a bounded enumerable registry.
 @param factory CommunityFactory registry address.
 @param approved Desired allowlist status.

### Function: `_isActiveCommunityTreasury`

```solidity
function _isActiveCommunityTreasury(address treasury) internal view returns (bool);
```

@dev Returns true only when `treasury` is active in an explicitly approved Factory.
      A malformed/reverted third-party Factory response is ignored rather than blocking
      other approved Factories from authenticating their own Treasury.
 @param treasury CommunityTreasury caller attempting to route reserve USDC.

### Function: `syncBalance`

```solidity
function syncBalance() external onlyAdmin nonReentrant;
```

@notice Checks real pool balance
 @dev Can only be called by the contract admin.
      Records direct-transfer surplus without subtracting reserve, which is
      already included in total custody. Never writes off a token shortfall
      or classifies surplus as earned revenue. Old inconsistent sync snapshots
      require a separate pre-upgrade reconciliation; this is not a migration.

### Function: `pause`

```solidity
function pause() external onlyAdmin;
```

@notice Emergency pause the voting system
 @dev Only admin can pause. Stops all critical operations.
 @custom:requires Only admin can call

### Function: `unpause`

```solidity
function unpause() external onlyAdmin;
```

@notice Unpause the voting system
 @dev Only admin can unpause. Resumes normal operations.
 @custom:requires Only admin can call

### Function: `isPaused`

```solidity
function isPaused() external view returns (bool);
```

@notice Check if contract is paused
 @return bool True if contract is paused

### State: `__gap`

```solidity
uint256[19] private __gap
```

@notice Storage gap for future upgrades
 @dev Reserved storage space to allow for new variables in upgrades
 @dev Prevents storage collisions when adding new state variables
 
 @custom:upgrade-safety Reserve slots after newly added variables when upgrading
 @custom:warning Do not reorder existing storage variables in future versions

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AddressEmptyCode(address target)`
- `error AddressInsufficientBalance(address account)`
- `error CommunityFactoryNotConfigured()`
- `error EnforcedPause()`
- `error ExpectedPause()`
- `error FailedInnerCall()`
- `error FundingRoundStateInvalid(uint256 roundId)`
- `error IndexOutOfBounds()`
- `error InsufficientIdeaBalance(uint256 roundId, uint256 ideaId, uint256 available, uint256 requested)`
- `error InsufficientPoolBalance(uint256 available, uint256 requested)`
- `error InvalidAuthor()`
- `error InvalidId(string idType)`
- `error InvalidInitialization()`
- `error InvalidParameter(string paramName, string reason)`
- `error InvalidRevenueAccounting()`
- `error InvalidRevenuePolicy()`
- `error MathOverflowedMulDiv()`
- `error NotAdmin()`
- `error NotDistributor()`
- `error NotIdeaRegistry()`
- `error NotInitializing()`
- `error NotVotingSystem()`
- `error PledgeRefundAlreadyClaimed(uint256 roundId, address voter)`
- `error PledgeRefundUnavailable(uint256 roundId, address voter)`
- `error PoolBalanceShortfall(uint256 accounted, uint256 actual)`
- `error ReentrancyGuardReentrantCall()`
- `error RevenueAssetLocked()`
- `error RevenuePolicyNotReady()`
- `error RevenueUnavailable()`
- `error SafeERC20FailedOperation(address token)`
- `error UnauthorizedCommunityTreasury(address treasury)`
- `error UnsupportedRevenueTransfer()`
- `error ZeroAddress(string paramName)`
- `error ZeroAmount()`
- `event AuthorStakeDeposited(uint256 indexed ideaId, address indexed author, uint256 amount)`
- `event AuthorStakeReleased(uint256 indexed ideaId, address indexed author, uint256 amount)`
- `event AuthorStakeSlashed(uint256 indexed ideaId, uint256 amount)`
- `event CommunityFactoryApprovalUpdated(address indexed communityFactory, bool approved)`
- `event CommunityFactoryUpdated(address indexed communityFactory)`
- `event CommunityReserveReceived(address indexed communityTreasury, uint256 amount)`
- `event FundingPoolInitialized(address sender)`
- `event FundingRoundCancelled(uint256 indexed roundId, uint256 indexed winningIdeaId, uint256 restoredFee)`
- `event FundingRoundFeeFinalized(uint256 indexed roundId, uint256 amount)`
- `event FundingRoundFeeReleased(uint256 indexed roundId, uint256 amount, uint256 cumulativeTrancheBps)`
- `event FundingRoundOpened(uint256 indexed roundId, uint256 feeBps)`
- `event FundingRoundRevenueBaseSet(uint256 indexed roundId, uint256 eligibleFee, uint256 totalFee)`
- `event FundingRoundRevenueSnapshotted(uint256 indexed roundId, address indexed treasury, uint256 shareBps)`
- `event FundingRoundSettled(uint256 indexed roundId, uint256 indexed winningIdeaId, uint256 grossFunding, uint256 fee, uint256 netFunding)`
- `event FundsDeposited(address indexed donor, uint256 amount)`
- `event FundsDistributed(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount)`
- `event GovernanceTokenUpdated(address indexed newToken)`
- `event GrantRefundActivated(uint256 indexed roundId, uint256 indexed winningIdeaId, uint256 totalRefund)`
- `event IdeaFundsReserved(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount)`
- `event IdeaRegistryUpdated(address indexed newRegistry)`
- `event Initialized(uint64 version)`
- `event Paused(address account)`
- `event PledgeFeeUpdated(uint256 feeBps)`
- `event PledgeRecorded(uint256 indexed roundId, uint256 indexed ideaId, address indexed voter, uint256 amount)`
- `event PledgeRefundClaimed(uint256 indexed roundId, uint256 indexed ideaId, address indexed voter, uint256 amount)`
- `event PoolBalanceUpdated(uint256 newBalance)`
- `event ProgressiveFundingRoundFeeStarted(uint256 indexed roundId)`
- `event ProtocolReserveAllocated(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount)`
- `event ProtocolRevenueAccrued(uint256 indexed roundId, address indexed treasury, uint256 amount)`
- `event ProtocolRevenueClaimed(address indexed treasury, uint256 amount)`
- `event RevenuePolicyActivated(address indexed treasury, uint256 shareBps)`
- `event RevenuePolicyCancelled()`
- `event RevenuePolicyScheduled(address indexed treasury, uint256 shareBps, uint256 readyAt)`
- `event Unpaused(address account)`
- `event UnvestedFundingRoundFeeRestored(uint256 indexed roundId, uint256 amount)`
- `event UsdcUpdated(address indexed newToken)`
