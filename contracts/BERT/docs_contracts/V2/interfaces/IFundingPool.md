# IFundingPool

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IFundingPool.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `3e0767bbc907780d5bef72516df136e2bb8a87bb431e21fe918a05000f42082c`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts/token/ERC20/IERC20.sol` (external dependency; see the pinned lockfile).

## IFundingPool

Kind: **interface**.

@title IFundingPool
 @notice Interface for FundingPool contract that manages USDC deposits and grant distributions
 @dev Provides external function declarations and event definitions for the funding pool system

### Error: `InvalidRevenuePolicy`

```solidity
error InvalidRevenuePolicy();
```

@notice Receiver identity or fee-share combination is invalid.

### Error: `RevenuePolicyNotReady`

```solidity
error RevenuePolicyNotReady();
```

@notice No proposed policy exists or its notice period has not elapsed.

### Error: `RevenueUnavailable`

```solidity
error RevenueUnavailable();
```

@notice The caller has insufficient earned revenue for the requested collection.

### Error: `RevenueAssetLocked`

```solidity
error RevenueAssetLocked();
```

@notice A revenue-enabled pool cannot change the token backing historical entitlements.

### Error: `PoolBalanceShortfall`

```solidity
error PoolBalanceShortfall(uint256 accounted, uint256 actual);
```

@notice Actual token custody is below the recorded total.
 @param accounted Recorded custody in token-native units.
 @param actual Observed token balance.

### Error: `InvalidRevenueAccounting`

```solidity
error InvalidRevenueAccounting();
```

@notice Reserve plus revenue exceeds recorded custody; reconciliation is required.

### Error: `UnsupportedRevenueTransfer`

```solidity
error UnsupportedRevenueTransfer();
```

@notice A revenue transfer did not credit the exact amount requested.

### Event: `RevenuePolicyScheduled`

```solidity
event RevenuePolicyScheduled(address indexed treasury, uint256 shareBps, uint256 readyAt);
```

@notice Announces a policy after which only future rounds can use the split.
 @param treasury Proposed revenue receiver; zero disables future revenue.
 @param shareBps Share of earned fees, not share of the pool balance.
 @param readyAt Earliest execution timestamp.

### Event: `RevenuePolicyCancelled`

```solidity
event RevenuePolicyCancelled();
```

@notice Cancels the outstanding proposal without changing current policy.

### Event: `RevenuePolicyActivated`

```solidity
event RevenuePolicyActivated(address indexed treasury, uint256 shareBps);
```

@notice Activates an announced policy for future round snapshots.
 @param treasury New current receiver.
 @param shareBps Share of earned fees.

### Event: `FundingRoundRevenueSnapshotted`

```solidity
event FundingRoundRevenueSnapshotted(uint256 indexed roundId, address indexed treasury, uint256 shareBps);
```

@notice Fixes a round's receiver and fee share, including zero-share rounds.
 @param roundId Newly opened round.
 @param treasury Fixed receiver.
 @param shareBps Fixed share of earned fees.

### Event: `FundingRoundRevenueBaseSet`

```solidity
event FundingRoundRevenueBaseSet(uint256 indexed roundId, uint256 eligibleFee, uint256 totalFee);
```

@notice Separates pledge-funded fees from fees on reserve-funded top-ups at settlement.
 @param roundId Settled round.
 @param eligibleFee Fee attributable to recorded winning pledges only.
 @param totalFee Total fee under the unchanged settlement rules.

### Event: `ProtocolRevenueAccrued`

```solidity
event ProtocolRevenueAccrued(uint256 indexed roundId, address indexed treasury, uint256 amount);
```

@notice Records an earned fee entitlement without making an external receiver call.
 @param roundId Source round.
 @param treasury Round-local receiver.
 @param amount Newly accrued entitlement.

### Event: `ProtocolRevenueClaimed`

```solidity
event ProtocolRevenueClaimed(address indexed treasury, uint256 amount);
```

@notice Records earned revenue actually paid to its receiver.
 @param treasury Caller and immutable destination of this collection.
 @param amount USDC paid.

### Event: `FundingPoolInitialized`

```solidity
event FundingPoolInitialized(address sender);
```

@notice Emmited when contract was initialized
 @param sender Address who initialized the contract

### Event: `FundsDeposited`

```solidity
event FundsDeposited(address indexed donor, uint256 amount);
```

@notice Emitted when funds are deposited into the pool
 @param donor Address of the depositor
 @param amount Amount of tokens deposited

### Event: `FundsDistributed`

```solidity
event FundsDistributed(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount);
```

@notice Emitted when funds are distributed to a winning idea
 @param roundId Identifier of the funding round
 @param ideaId Identifier of the winning idea
 @param amount Amount of tokens distributed

### Event: `PoolBalanceUpdated`

```solidity
event PoolBalanceUpdated(uint256 newBalance);
```

@notice Emitted when the total pool balance is updated
 @param newBalance New total balance of the pool

### Event: `FundingRoundOpened`

```solidity
event FundingRoundOpened(uint256 indexed roundId, uint256 feeBps);
```

@notice Emitted when a funding round locks its success fee.

### Event: `PledgeRecorded`

```solidity
event PledgeRecorded(
        uint256 indexed roundId,
        uint256 indexed ideaId,
        address indexed voter,
        uint256 amount
    );
```

@notice Emitted when a voter escrows a refundable pledge for an idea.

### Event: `FundingRoundSettled`

```solidity
event FundingRoundSettled(
        uint256 indexed roundId,
        uint256 indexed winningIdeaId,
        uint256 grossFunding,
        uint256 fee,
        uint256 netFunding
    );
```

@notice Emitted once a funding round selects its winner and fee outcome.

### Event: `FundingRoundFeeFinalized`

```solidity
event FundingRoundFeeFinalized(uint256 indexed roundId, uint256 amount);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `ProgressiveFundingRoundFeeStarted`

```solidity
event ProgressiveFundingRoundFeeStarted(uint256 indexed roundId);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `FundingRoundFeeReleased`

```solidity
event FundingRoundFeeReleased(
        uint256 indexed roundId,
        uint256 amount,
        uint256 cumulativeTrancheBps
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `UnvestedFundingRoundFeeRestored`

```solidity
event UnvestedFundingRoundFeeRestored(uint256 indexed roundId, uint256 amount);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `FundingRoundCancelled`

```solidity
event FundingRoundCancelled(uint256 indexed roundId, uint256 indexed winningIdeaId, uint256 restoredFee);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `GrantRefundActivated`

```solidity
event GrantRefundActivated(uint256 indexed roundId, uint256 indexed winningIdeaId, uint256 totalRefund);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `PledgeRefundClaimed`

```solidity
event PledgeRefundClaimed(
        uint256 indexed roundId,
        uint256 indexed ideaId,
        address indexed voter,
        uint256 amount
    );
```

@notice Emitted when a losing or unsuccessful pledge is returned to its voter.

### Event: `PledgeFeeUpdated`

```solidity
event PledgeFeeUpdated(uint256 feeBps);
```

@notice Emitted when the fee for future funding rounds is changed.

### Event: `AuthorStakeReleased`

```solidity
event AuthorStakeReleased(uint256 indexed ideaId, address indexed author, uint256 amount);
```

@notice Emitted when a funded proposal's author bond is returned.

### Event: `GovernanceTokenUpdated`

```solidity
event GovernanceTokenUpdated(address indexed newToken);
```

@notice Emitted when the USDC token address is updated
 @param newToken Address of the new USDC token contract

### Event: `UsdcUpdated`

```solidity
event UsdcUpdated(address indexed newToken);
```

@notice Emitted when the USDC token address is updated
 @param newToken Address of the new USDC token contract

### Event: `IdeaRegistryUpdated`

```solidity
event IdeaRegistryUpdated(address indexed newRegistry);
```

@notice Emitted when the idea registry address is updated
 @param newRegistry Address of the new idea registry contract

### Event: `ProtocolReserveAllocated`

```solidity
event ProtocolReserveAllocated(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount);
```

@notice Emitted when protocol reserve is allocated to a round/idea
 @param roundId Identifier of the funding round
 @param ideaId Identifier of the idea receiving the allocation
 @param amount Amount allocated from reserve

### Event: `AuthorStakeDeposited`

```solidity
event AuthorStakeDeposited(uint256 indexed ideaId, address indexed author, uint256 amount);
```

@notice Emitted when author stake is deposited for a new idea
 @param ideaId Identifier of the idea
 @param author Address that supplied the stake
 @param amount Amount staked

### Event: `AuthorStakeSlashed`

```solidity
event AuthorStakeSlashed(uint256 indexed ideaId, uint256 amount);
```

@notice Emitted when an author's stake is moved into protocol reserve
 @param ideaId Identifier of the idea
 @param amount Amount slashed into reserve

### Event: `IdeaFundsReserved`

```solidity
event IdeaFundsReserved(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount);
```

@notice Emitted when idea-specific round funds are moved into protocol reserve
 @param roundId Identifier of the funding round
 @param ideaId Identifier of the idea
 @param amount Amount moved into reserve

### Event: `CommunityFactoryUpdated`

```solidity
event CommunityFactoryUpdated(address indexed communityFactory);
```

@notice Emitted when the Factory authorized to authenticate V3 Treasuries is updated
 @param communityFactory BERT V3 CommunityFactory address

### Event: `CommunityFactoryApprovalUpdated`

```solidity
event CommunityFactoryApprovalUpdated(address indexed communityFactory, bool approved);
```

@notice Emitted when a Factory's authority to authenticate V3 Treasury reserve callers changes.
 @param communityFactory CommunityFactory registry address.
 @param approved Whether the Factory can currently authenticate an active Treasury caller.

### Event: `CommunityReserveReceived`

```solidity
event CommunityReserveReceived(address indexed communityTreasury, uint256 amount);
```

@notice Emitted when an active V3 Treasury contributes USDC to protocol reserve
 @param communityTreasury Authenticated V3 Treasury that supplied the reserve capital
 @param amount USDC amount routed to protocol reserve

### Function: `scheduleRevenuePolicy`

```solidity
function scheduleRevenuePolicy(address treasury, uint256 shareBps) external;
```

@notice Announces a fee split for future rounds after a 48-hour delay.
 @param treasury Receiver bound to this pool and token, or zero to disable.
 @param shareBps Share of earned fees in basis points, not share of user funds.

### Function: `cancelRevenuePolicy`

```solidity
function cancelRevenuePolicy() external;
```

@notice Cancels the outstanding announcement; only Admin may call.

### Function: `executeRevenuePolicy`

```solidity
function executeRevenuePolicy() external;
```

@notice Permissionlessly activates the announced policy after its delay.

### Function: `claimProtocolRevenue`

```solidity
function claimProtocolRevenue(uint256 amount) external;
```

@notice Collects only the calling receiver's earned entitlement.
 @param amount Amount to send to the caller itself.

### Function: `getTreasuryAccounting`

```solidity
function getTreasuryAccounting() external view returns (
        uint256 actual, uint256 accounted, uint256 reserve, uint256 revenue,
        uint256 otherFunds, uint256 surplus, uint256 shortfall
    );
```

@notice Reports recorded custody and limited accounting categories.
 @return actual Actual token custody.
 @return accounted Recorded custody, inclusive of reserve and revenue.
 @return reserve Reserve available for protocol allocation, not team withdrawal.
 @return revenue Earned but uncollected receiver entitlements.
 @return otherFunds Combined bonds, pledges, grants, fee escrow and donations.
 @return surplus Direct-transfer surplus not yet recorded.
 @return shortfall Recorded custody not backed by actual tokens.

### Function: `deposit`

```solidity
function deposit(uint256 amount) external;
```

@notice Deposits USDC into the funding pool
 @dev Transfers tokens from caller to contract, updates donor balance
 @param amount Amount of tokens to deposit

### Function: `receiveCommunityReserve`

```solidity
function receiveCommunityReserve(uint256 amount) external;
```

@notice Pulls and accounts for USDC routed from an active BERT V3 CommunityTreasury
 @dev The amount increases protocol reserve, not donor balances
 @param amount USDC amount in token-native units

### Function: `setCommunityFactory`

```solidity
function setCommunityFactory(address communityFactory) external;
```

@notice Records the legacy primary V3 Factory and adds it to the Factory allowlist.
 @param communityFactory V3 CommunityFactory address

### Function: `setCommunityFactoryApproval`

```solidity
function setCommunityFactoryApproval(address communityFactory, bool approved) external;
```

@notice Adds or revokes a V3 Factory used to authenticate CommunityTreasury callers.
 @param communityFactory V3 CommunityFactory address.
 @param approved Whether the Factory may authenticate reserve callers.

### Function: `isCommunityFactoryApproved`

```solidity
function isCommunityFactoryApproved(address communityFactory) external view returns (bool);
```

@notice Reports whether a Factory is approved to authenticate CommunityTreasury callers.
 @param communityFactory V3 CommunityFactory address.
 @return True when the Factory is allowlisted.

### Function: `depositAuthorStakeFrom`

```solidity
function depositAuthorStakeFrom(address from, uint256 ideaId, uint256 amount) external;
```

@notice Deposits author stake for an idea directly from the author
 @dev Can only be called by the IdeaRegistry contract
 @param from Author address that supplies the stake
 @param ideaId ID of the idea
 @param amount Amount of tokens to stake

### Function: `recordPledgeFrom`

```solidity
function recordPledgeFrom(
        address from,
        uint256 roundId,
        uint256 ideaId,
        uint256 amount
    ) external;
```

@notice Records one voter's refundable pledge for a funding round.

### Function: `openFundingRound`

```solidity
function openFundingRound(uint256 roundId) external;
```

@notice Opens a pledge ledger before voting starts.

### Function: `settleFundingRound`

```solidity
function settleFundingRound(uint256 roundId, uint256 winningIdeaId) external;
```

@notice Settles a pledge round and holds the successful-round fee in escrow.

### Function: `finalizeFundingRoundFee`

```solidity
function finalizeFundingRoundFee(uint256 roundId) external;
```

@notice Moves a successful round's pending fee to protocol reserve after grant claim.

### Function: `beginProgressiveFundingRoundFee`

```solidity
function beginProgressiveFundingRoundFee(uint256 roundId) external;
```

@notice Starts progressive fee vesting for a V2.3 backer-governed grant.

### Function: `releaseProgressiveFundingRoundFee`

```solidity
function releaseProgressiveFundingRoundFee(uint256 roundId, uint256 cumulativeTrancheBps) external;
```

@notice Releases the fee earned by completed grant tranches up to a cumulative share.
 @param roundId Funding round identifier
 @param cumulativeTrancheBps Cumulative completed net-grant share in basis points

### Function: `cancelUnclaimedFundingRound`

```solidity
function cancelUnclaimedFundingRound(uint256 roundId) external;
```

@notice Cancels an unclaimed winning grant and restores its fee for full refunds.

### Function: `activateGrantRefund`

```solidity
function activateGrantRefund(uint256 roundId) external;
```

@notice Opens pro-rata refunds for the unspent balance of an expired grant.

### Function: `claimPledgeRefund`

```solidity
function claimPledgeRefund(uint256 roundId) external returns (uint256 amount);
```

@notice Returns a losing or unsuccessful pledge to its original voter.

### Function: `previewNetFunding`

```solidity
function previewNetFunding(uint256 grossAmount) external view returns (uint256);
```

@notice Returns the net grant amount produced by a gross pledge total.

### Function: `previewRoundNetFunding`

```solidity
function previewRoundNetFunding(uint256 roundId, uint256 grossAmount) external view returns (uint256);
```

@notice Returns a round's net grant amount using its immutable fee snapshot.

### Function: `getFundingRoundSettlement`

```solidity
function getFundingRoundSettlement(uint256 roundId)
        external
        view
        returns (bool opened, bool settled, uint256 winningIdeaId);
```

@notice Returns whether the funding round is settled and its selected winner.

### Function: `getPledge`

```solidity
function getPledge(uint256 roundId, address voter)
        external
        view
        returns (uint256 ideaId, uint256 amount, bool refundClaimed);
```

@notice Returns a voter's pledge and refund state for one round.

### Function: `winningGrossPledgeByRound`

```solidity
function winningGrossPledgeByRound(uint256 roundId) external view returns (uint256);
```

@notice Returns the gross pledge total behind a settled winning grant.

### Function: `setPledgeFeeBps`

```solidity
function setPledgeFeeBps(uint256 feeBps) external;
```

@notice Configures the fee applied only to successful pledge rounds.

### Function: `initializeConditionalPledges`

```solidity
function initializeConditionalPledges(uint256 initialFeeBps) external;
```

@notice One-time proxy-upgrade initializer for conditional-pledge fee configuration.

### Function: `distributeFunds`

```solidity
function distributeFunds(
        uint256 roundId,
        uint256 ideaId,
        uint256 amount
    ) external;
```

@notice Distributes funds to a winning idea
 @dev Can only be called by addresses with GRANT_ROLE
 @param roundId Grant round identifier
 @param ideaId Winning idea identifier
 @param amount Amount to distribute

### Function: `slashAuthorStakeToReserve`

```solidity
function slashAuthorStakeToReserve(uint256 ideaId) external;
```

@notice Slashes an author's locked idea stake into protocol reserve
 @dev Can only be called by the IdeaRegistry contract
 @param ideaId ID of the rejected idea

### Function: `releaseAuthorStakeToAuthor`

```solidity
function releaseAuthorStakeToAuthor(uint256 ideaId) external;
```

@notice Returns a successful proposal author's bond when its grant begins.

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

### Function: `isDistributed`

```solidity
function isDistributed(uint256 roundId) external view returns (bool);
```

@notice Checks if funds have been distributed for a specific round
 @param roundId Identifier of the round to check
 @return isDistributed True if funds have been distributed for this round

### Function: `poolByRoundAndIdea`

```solidity
function poolByRoundAndIdea(uint256 roundId, uint256 ideaId) external view returns (uint256);
```

@notice Gets the pool balance for a specific idea in a specific round
 @param roundId The ID of the round
 @param ideaId The ID of the idea
 @return uint256 The amount of tokens allocated to this idea in this round

### Function: `authorStakeByIdea`

```solidity
function authorStakeByIdea(uint256 ideaId) external view returns (uint256);
```

@notice Gets the locked author stake for an idea
 @param ideaId The ID of the idea
 @return uint256 Locked author stake amount

### Function: `usdc`

```solidity
function usdc() external view returns (IERC20 token);
```

@notice Returns the USDC token used by the funding pool
 @return token ERC20 USDC contract

### Function: `governanceToken`

```solidity
function governanceToken() external view returns (IERC20 token);
```

@notice Deprecated compatibility getter retained for older integrations
 @return token ERC20 USDC contract

### Function: `setUsdc`

```solidity
function setUsdc(address _newToken) external;
```

@notice Updates the USDC token contract address
 @dev Can only be called by the contract owner
 @param _newToken New USDC token address

### Function: `setGovernanceToken`

```solidity
function setGovernanceToken(address _newToken) external;
```

@notice Deprecated compatibility setter retained for older integrations
 @dev Can only be called by the contract owner
 @param _newToken New USDC token address

### Function: `setIdeaRegistry`

```solidity
function setIdeaRegistry(address _newRegistry) external;
```

@notice Updates the idea registry contract address
 @dev Can only be called by the contract owner
 @param _newRegistry New idea registry address

### Function: `allocateReserveToIdea`

```solidity
function allocateReserveToIdea(uint256 roundId, uint256 ideaId, uint256 amount) external;
```

@notice Allocates protocol reserve to a specific round/idea
 @dev Can only be called by the admin
 @param roundId The ID of the round
 @param ideaId The ID of the idea
 @param amount Amount of reserve to allocate

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error InvalidRevenueAccounting()`
- `error InvalidRevenuePolicy()`
- `error PoolBalanceShortfall(uint256 accounted, uint256 actual)`
- `error RevenueAssetLocked()`
- `error RevenuePolicyNotReady()`
- `error RevenueUnavailable()`
- `error UnsupportedRevenueTransfer()`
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
- `event UnvestedFundingRoundFeeRestored(uint256 indexed roundId, uint256 amount)`
- `event UsdcUpdated(address indexed newToken)`
