# ISponsoredCommunityConsent

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/interfaces/ISponsoredCommunityConsent.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `dee8e4332a8f13ebe93c49f704ff61b11b05d5a58ad10ee5703b5d6d3adcf22f`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## ISponsoredCommunityConsent

Kind: **interface**.

@title ISponsoredCommunityConsent
 @notice Current-admin consent to a fixed request commitment and historical cutoff.
 @dev Not a certificate of Hub authenticity, a spending permission or a Member vote.

### Event: `CommunityConsentCreated`

```solidity
event CommunityConsentCreated(
        address indexed community,
        address indexed consumer,
        bytes32 indexed consentHash,
        bytes32 requestCommitment,
        uint256 snapshotBlock,
        uint256 expiresAt,
        uint256 requiredApprovals
    );
```

@notice Emitted with the complete fixed Admin-consent context; not a Treasury spending authorization.
 @param community Fixed Community Hub whose current status/roles are consulted; identity needs an authenticated origin.
 @param consumer Only fixed policy address permitted to consume this consent once.
 @param consentHash Chain/instance-bound hash of Community, consumer, request, cutoff, expiry and threshold.
 @param requestCommitment Fixed request/policy commitment approved by current Admins.
 @param snapshotBlock Strictly past end-of-block electorate cutoff, fixed before intake.
 @param expiresAt Exclusive wall-clock deadline for approving or consuming consent; revocation remains possible before consumption.
 @param requiredApprovals Admin threshold captured at construction; current threshold must still match at consumption.

### Event: `CommunityConsentApproved`

```solidity
event CommunityConsentApproved(address indexed admin);
```

@notice Emitted when a current Admin records approval of this exact consent.
 @param admin Address with a recorded Admin approval; current role and nonce are checked separately.

### Event: `CommunityConsentRevoked`

```solidity
event CommunityConsentRevoked(address indexed admin);
```

@notice Emitted when an approval owner revokes its unused recorded approval.
 @param admin Address with a recorded Admin approval; current role and nonce are checked separately.

### Event: `CommunityConsentUsed`

```solidity
event CommunityConsentUsed(bytes32 indexed consentHash, address[] currentApprovers);
```

@notice Emitted when the fixed consumer validates and consumes the exact current-Admin witness once.
 @param consentHash Chain/instance-bound hash of Community, consumer, request, cutoff, expiry and threshold.
 @param currentApprovers Distinct sorted Admin witness actually validated at consumption.

### Function: `community`

```solidity
function community() external view returns (address);
```

@notice Fixed Community Hub whose current status/roles are consulted; identity needs an authenticated origin.
 @return Fixed Community Hub whose current status/roles are consulted; identity needs an authenticated origin.

### Function: `consumer`

```solidity
function consumer() external view returns (address);
```

@notice Only fixed policy address permitted to consume this consent once.
 @return Only fixed policy address permitted to consume this consent once.

### Function: `requestCommitment`

```solidity
function requestCommitment() external view returns (bytes32);
```

@notice Fixed request/policy commitment approved by current Admins.
 @return Fixed request/policy commitment approved by current Admins.

### Function: `snapshotBlock`

```solidity
function snapshotBlock() external view returns (uint256);
```

@notice Strictly past end-of-block electorate cutoff, fixed before intake.
 @return Strictly past end-of-block electorate cutoff, fixed before intake.

### Function: `expiresAt`

```solidity
function expiresAt() external view returns (uint256);
```

@notice Exclusive wall-clock deadline for approving or consuming consent; revocation remains possible before consumption.
 @return Exclusive wall-clock deadline for approving or consuming consent; revocation remains possible before consumption.

### Function: `requiredApprovals`

```solidity
function requiredApprovals() external view returns (uint256);
```

@notice Admin threshold captured at construction; current threshold must still match at consumption.
 @return Admin threshold captured at construction; current threshold must still match at consumption.

### Function: `consentHash`

```solidity
function consentHash() external view returns (bytes32);
```

@notice Chain/instance-bound hash of Community, consumer, request, cutoff, expiry and threshold.
 @return Chain/instance-bound hash of Community, consumer, request, cutoff, expiry and threshold.

### Function: `approved`

```solidity
function approved(address admin) external view returns (bool);
```

@notice Recorded Admin approval flag; validity additionally requires current role incarnation and availability.
 @param admin Address with a recorded Admin approval; current role and nonce are checked separately.
 @return Recorded Admin approval flag; validity additionally requires current role incarnation and availability.

### Function: `consumed`

```solidity
function consumed() external view returns (bool);
```

@notice Whether the fixed consumer has irreversibly used this consent.
 @return Whether the fixed consumer has irreversibly used this consent.

### Function: `approve`

```solidity
function approve() external;
```

@notice Current Admin approves this consent while available; a new role incarnation requires a fresh approval.

### Function: `revoke`

```solidity
function revoke() external;
```

@notice Approval owner revokes before consumption, even after role loss, pause or expiry.

### Function: `consume`

```solidity
function consume(address[] calldata currentApprovers) external;
```

@notice Fixed consumer consumes consent once using the exact sorted current-Admin witness; each role incarnation and threshold is rechecked.
 @dev Each must have approved and still hold Admin at consumption time.
 @param currentApprovers Exactly requiredApprovals distinct ascending addresses.

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event CommunityConsentApproved(address indexed admin)`
- `event CommunityConsentCreated(address indexed community, address indexed consumer, bytes32 indexed consentHash, bytes32 requestCommitment, uint256 snapshotBlock, uint256 expiresAt, uint256 requiredApprovals)`
- `event CommunityConsentRevoked(address indexed admin)`
- `event CommunityConsentUsed(bytes32 indexed consentHash, address[] currentApprovers)`
