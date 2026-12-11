# CommunityAdminActions

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V3/libraries/CommunityAdminActions.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `50c423238f4b552fbbbb829e02983a07d73ca550813626dd0ea93c67e3b6e5eb`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/libraries/CommunityTypes.sol](CommunityTypes.md)
- [utils/Errors.sol](../../V2/utils/Errors.md)
- [V3/utils/CommunityErrors.sol](../utils/CommunityErrors.md)

## ICommunityAdminActionTarget

Kind: **interface**.

@title ICommunityAdminActionTarget
 @notice Minimal Hub surface used by the quorum-control library through delegatecall.
 @dev Calls made by this library target address(this), which is the CommunityHub during execution.

### Function: `communityStatus`

```solidity
function communityStatus() external view returns (CommunityTypes.CommunityStatus);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `communityTime`

```solidity
function communityTime() external view returns (uint64);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `adminApprovalThreshold`

```solidity
function adminApprovalThreshold() external view returns (uint256);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `executeAdminAction`

```solidity
function executeAdminAction(
        CommunityTypes.AdminActionType action,
        address target,
        uint256 value
    ) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

## CommunityAdminActions

Kind: **library**.

@title CommunityAdminActions
 @notice Linked quorum engine for security-sensitive BERT V3 Community operations.
 @dev Uses an isolated unstructured-storage slot inside each calling CommunityHub. Keeping this
 logic linked avoids pushing every Hub above EVM's 24 KiB runtime-code limit while requests,
 approvals, and emitted events still belong to the Hub address through delegatecall.

### State: `REQUEST_DURATION`

```solidity
uint64 internal constant REQUEST_DURATION = 7 days
```

@notice Community-clock lifetime of a pending protected action request.

### State: `STORAGE_SLOT`

```solidity
bytes32 private constant STORAGE_SLOT = keccak256("bert.v3.community.admin-actions.storage.v1")
```

@notice Fixed storage slot dedicated to one Hub's control-plane request state.

### Struct: `Layout`

```solidity
struct Layout {
        uint256 requestCount;
        mapping(uint256 => CommunityTypes.AdminActionRequest) requests;
        mapping(uint256 => mapping(address => bool)) approvedBy;
        mapping(uint256 => uint256) cancellationActionByWithdrawalRequest;
    }
```

@notice Per-Hub storage layout accessed only through STORAGE_SLOT.

### Event: `AdminActionRequested`

```solidity
event AdminActionRequested(
        uint256 indexed requestId,
        CommunityTypes.AdminActionType action,
        address indexed proposer,
        address indexed target,
        uint256 value,
        uint256 expiresAt
    );
```

@notice Emitted from the calling CommunityHub when a protected action is requested.

### Event: `AdminActionApproved`

```solidity
event AdminActionApproved(uint256 indexed requestId, address indexed admin);
```

@notice Emitted from the calling CommunityHub when an Admin approves a protected action.

### Event: `AdminActionCancelled`

```solidity
event AdminActionCancelled(uint256 indexed requestId, address indexed proposer);
```

@notice Emitted from the calling CommunityHub when its proposer cancels an action.

### Event: `AdminActionExecuted`

```solidity
event AdminActionExecuted(
        uint256 indexed requestId,
        CommunityTypes.AdminActionType action,
        address indexed executor
    );
```

@notice Emitted from the calling CommunityHub after a quorum-approved action executes.

### Function: `create`

```solidity
function create(
        CommunityTypes.AdminActionType action,
        address target,
        uint256 value
    ) external returns (uint256 requestId);
```

@notice Opens a protected action and records the caller's first approval.
 @param action Security-sensitive operation to execute after quorum.
 @param target Role recipient or role holder; zero for non-role actions.
 @param value Withdrawal request ID for CancelWithdrawal; zero otherwise.
 @return requestId Newly created action request identifier.

### Function: `approve`

```solidity
function approve(uint256 requestId) external;
```

@notice Adds the caller's approval to a pending protected action.
 @param requestId Existing request identifier.

### Function: `execute`

```solidity
function execute(uint256 requestId) external;
```

@notice Executes an action after the Hub's immutable Admin quorum is met.
 @param requestId Existing request identifier.

### Function: `_layout`

```solidity
function _layout() private pure returns (Layout storage state);
```

@notice Resolves the isolated request storage for the calling CommunityHub.

### Function: `_openRequest`

```solidity
function _openRequest(uint256 requestId)
        private
        view
        returns (CommunityTypes.AdminActionRequest storage request);
```

@notice Returns a request that is neither terminal nor expired on the Community clock.

### Function: `_requireActionState`

```solidity
function _requireActionState(CommunityTypes.AdminActionType action) private view;
```

@notice Enforces the Hub lifecycle compatible with one protected action.

### Function: `_validateParameters`

```solidity
function _validateParameters(
        CommunityTypes.AdminActionType action,
        address target,
        uint256 value
    ) private pure;
```

@notice Validates the target/value representation of a protected action.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error AdminActionAlreadyApproved(uint256 requestId, address admin)`
- `error AdminActionApprovalThresholdNotMet(uint256 requestId, uint256 approvals, uint256 required)`
- `error AdminActionRequestClosed(uint256 requestId)`
- `error AdminActionRequestExpired(uint256 requestId)`
- `error AdminActionRequestNotFound(uint256 requestId)`
- `error CommunityIsArchived()`
- `error CommunityIsPaused()`
- `error CommunityNotActive()`
- `error InvalidAdminActionParameters()`
- `error WithdrawalCancellationAlreadyRequested(uint256 withdrawalRequestId, uint256 actionRequestId)`
- `event AdminActionApproved(uint256 indexed requestId, address indexed admin)`
- `event AdminActionCancelled(uint256 indexed requestId, address indexed proposer)`
- `event AdminActionExecuted(uint256 indexed requestId, uint8 action, address indexed executor)`
- `event AdminActionRequested(uint256 indexed requestId, uint8 action, address indexed proposer, address indexed target, uint256 value, uint256 expiresAt)`
