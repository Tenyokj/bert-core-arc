# SponsoredCommunityConsent

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/policies/SponsoredCommunityConsent.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `d3879539f865c4b8936a157c1827846257f4135aa69e5650dbc1693966195b6c`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V3/interfaces/ICommunityHub.sol](../../V3/interfaces/ICommunityHub.md)
- [V3/libraries/CommunityTypes.sol](../../V3/libraries/CommunityTypes.md)
- [V4/interfaces/ISponsoredCommunityConsent.sol](../interfaces/ISponsoredCommunityConsent.md)
- [V4/interfaces/ICommunityAdminNonce.sol](../interfaces/ICommunityAdminNonce.md)
- [V4/utils/CommunityConsentErrors.sol](../utils/CommunityConsentErrors.md)

## SponsoredCommunityConsent

Kind: **contract**. Inherits: `ISponsoredCommunityConsent`.

@title SponsoredCommunityConsent
 @notice Non-custodial, single-use current-Admin consent to one immutable request.
 @dev This is a consent primitive, not complete Community governance. The consuming
 request policy must independently authenticate the supplied Hub/modules through its origin.
 No proxy, owner override, token custody, signature relay or arbitrary call.
 @custom:version 1.0.0

### State: `MAX_ADMIN_APPROVALS`

```solidity
uint256 public constant MAX_ADMIN_APPROVALS = 64
```

@notice Maximum bounded current-Admin witness length: 64 addresses.

### State: `MAX_CONSENT_WINDOW`

```solidity
uint256 public constant MAX_CONSENT_WINDOW = 90 days
```

@notice Maximum wall-clock consent lifetime from construction: 90 days.

### State: `community`

```solidity
address public immutable override community
```

@inheritdoc ISponsoredCommunityConsent

### State: `consumer`

```solidity
address public immutable override consumer
```

@inheritdoc ISponsoredCommunityConsent

### State: `requestCommitment`

```solidity
bytes32 public immutable override requestCommitment
```

@inheritdoc ISponsoredCommunityConsent

### State: `snapshotBlock`

```solidity
uint256 public immutable override snapshotBlock
```

@inheritdoc ISponsoredCommunityConsent

### State: `expiresAt`

```solidity
uint256 public immutable override expiresAt
```

@inheritdoc ISponsoredCommunityConsent

### State: `requiredApprovals`

```solidity
uint256 public immutable override requiredApprovals
```

@inheritdoc ISponsoredCommunityConsent

### State: `consentHash`

```solidity
bytes32 public immutable override consentHash
```

@inheritdoc ISponsoredCommunityConsent

### State: `approved`

```solidity
mapping(address => bool) public override approved
```

@inheritdoc ISponsoredCommunityConsent

### State: `approvalRoleNonce`

```solidity
mapping(address => uint256) public approvalRoleNonce
```

@notice Admin role-incarnation nonce captured by the latest approval; remove/readd invalidates the old witness.

### State: `consumed`

```solidity
bool public override consumed
```

@inheritdoc ISponsoredCommunityConsent

### Function: `constructor`

```solidity
constructor(
        address community_,
        address consumer_,
        bytes32 requestCommitment_,
        uint256 snapshotBlock_,
        uint256 expiresAt_
    );
```

@notice Pins one bounded single-use Admin consent; does not certify an arbitrary Hub or spend its funds.
 @param community_ Reviewed CommunityHub; getters alone do not authenticate it.
 @param consumer_ Fixed request adapter allowed to consume this consent once.
 @param requestCommitment_ Commitment to complete request and Community settings.
 @param snapshotBlock_ Strictly past cutoff agreed before applications open.
 @param expiresAt_ Fixed wall-clock deadline, at most 90 days from creation.

### Function: `approve`

```solidity
function approve() external;
```

@inheritdoc ISponsoredCommunityConsent

### Function: `revoke`

```solidity
function revoke() external;
```

@inheritdoc ISponsoredCommunityConsent

### Function: `consume`

```solidity
function consume(address[] calldata currentApprovers) external;
```

@inheritdoc ISponsoredCommunityConsent

### Function: `_checkAvailable`

```solidity
function _checkAvailable() private view;
```

@dev Requires unused, unexpired consent and an active Hub with the original captured Admin threshold.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error CommunityAdminRequired(address account)`
- `error CommunityConsentAlreadyApproved()`
- `error CommunityConsentConsumed()`
- `error CommunityConsentConsumerRequired()`
- `error CommunityConsentExpired()`
- `error CommunityConsentNotApproved()`
- `error CommunityConsentQuorumUnavailable()`
- `error CommunityConsentUnavailable()`
- `error InvalidCommunityConsent()`
- `event CommunityConsentApproved(address indexed admin)`
- `event CommunityConsentCreated(address indexed community, address indexed consumer, bytes32 indexed consentHash, bytes32 requestCommitment, uint256 snapshotBlock, uint256 expiresAt, uint256 requiredApprovals)`
- `event CommunityConsentRevoked(address indexed admin)`
- `event CommunityConsentUsed(bytes32 indexed consentHash, address[] currentApprovers)`
