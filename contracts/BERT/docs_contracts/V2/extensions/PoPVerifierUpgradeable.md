# PoPVerifierUpgradeable

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../extensions/PoPVerifierUpgradeable.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `2a7801a5f59ba5b2db09e81f6e4804d5385717f1ccfbf0c012251d4081b86423`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- `@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts-upgradeable/utils/cryptography/EIP712Upgradeable.sol` (external dependency; see the pinned lockfile).
- `@openzeppelin/contracts/utils/cryptography/ECDSA.sol` (external dependency; see the pinned lockfile).
- [extensions/Roles/RolesAwareUpgradeable.sol](Roles/RolesAwareUpgradeable.md)
- [interfaces/IHumanVerifier.sol](../interfaces/IHumanVerifier.md)
- [utils/Errors.sol](../utils/Errors.md)

## PoPVerifierUpgradeable

Kind: **contract**. Inherits: `Initializable`, `EIP712Upgradeable`, `RolesAwareUpgradeable`, `IHumanVerifier`.

@title PoPVerifierUpgradeable
 @notice Stores backend-signed proof-of-personhood attestations for voting access
 @dev Users submit an EIP-712 signature issued by a trusted backend after passing
      an external proof-of-personhood check. The resulting verified status is then
      consumed onchain by `VotingSystemUpgradeable`.
 @custom:version 1.0.0

### State: `SIGNING_DOMAIN`

```solidity
string public constant SIGNING_DOMAIN = "BERT PoP Verifier"
```

@notice Human-readable EIP-712 domain name

### State: `SIGNATURE_VERSION`

```solidity
string public constant SIGNATURE_VERSION = "1"
```

@notice EIP-712 domain version

### State: `VERIFICATION_TYPEHASH`

```solidity
bytes32 public constant VERIFICATION_TYPEHASH =
        keccak256(
            "Verification(address user,uint64 verifiedUntil,uint256 nonce,bytes32 provider,bytes32 credentialHash)"
        )
```

@notice Type hash for verification payloads signed by the trusted backend

### State: `trustedSigner`

```solidity
address public trustedSigner
```

@notice Backend signer authorized to attest proof-of-personhood results

### State: `verifiedUntil`

```solidity
mapping(address => uint64) public verifiedUntil
```

@notice Timestamp until which an address remains verified

### State: `latestNonce`

```solidity
mapping(address => uint256) public latestNonce
```

@notice Latest consumed nonce per address

### Event: `VerificationRecorded`

```solidity
event VerificationRecorded(
        address indexed user,
        uint64 verifiedUntilTimestamp,
        uint256 nonce,
        bytes32 provider
    );
```

@notice Emitted when a signed verification proof is recorded
 @param user Wallet whose verification was recorded
 @param verifiedUntilTimestamp Timestamp until which the verification remains valid
 @param nonce Consumed nonce for the verification payload
 @param provider Provider identifier, e.g. `keccak256("HUMAN_PASSPORT_STAMPS")`

### Event: `TrustedSignerUpdated`

```solidity
event TrustedSignerUpdated(address newSigner);
```

@notice Emitted when the backend signer is updated
 @param newSigner New trusted signer address

### Event: `VerificationRevoked`

```solidity
event VerificationRevoked(address indexed user);
```

@notice Emitted when a user's onchain verification is revoked
 @param user Wallet whose verification was revoked

### Function: `constructor`

```solidity
constructor();
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `initialize`

```solidity
function initialize(
        address _rolesRegistry,
        address _trustedSigner
    ) public initializer;
```

@notice Initializes the PoP verifier contract
 @param _rolesRegistry Address of the RolesRegistry contract
 @param _trustedSigner Backend signer authorized to issue verification proofs
 @custom:requires All addresses must be non-zero

### Function: `submitVerification`

```solidity
function submitVerification(
        uint64 verifiedUntil_,
        uint256 nonce,
        bytes32 provider,
        bytes32 credentialHash,
        bytes calldata signature
    ) external;
```

@notice Records a proof-of-personhood verification signed by the trusted backend
 @dev The signed payload is bound to `msg.sender`, so proofs cannot be replayed
      by another wallet. Each new proof must advance the user's nonce.
 @param verifiedUntil_ Expiration timestamp for the verification
 @param nonce User-specific nonce signed by the backend
 @param provider Provider identifier used for auditability
 @param credentialHash Hash of offchain verification metadata
 @param signature EIP-712 signature issued by `trustedSigner`
 @custom:emits VerificationRecorded

### Function: `revokeVerification`

```solidity
function revokeVerification(address user) external onlyAdmin;
```

@notice Revokes an address's recorded verification
 @param user Wallet to revoke
 @custom:emits VerificationRevoked
 @custom:requires Caller must be admin

### Function: `setTrustedSigner`

```solidity
function setTrustedSigner(address newSigner) external onlyAdmin;
```

@notice Updates the trusted backend signer
 @param newSigner New signer address
 @custom:emits TrustedSignerUpdated
 @custom:requires Caller must be admin

### Function: `isVerifiedHuman`

```solidity
function isVerifiedHuman(address account) public view returns (bool);
```

@notice Returns whether a wallet currently satisfies the verified-human requirement
 @param account Wallet to check
 @return bool True if the wallet's verification has not expired

### Function: `getVerification`

```solidity
function getVerification(address account)
        external
        view
        returns (bool verified, uint64 until, uint256 nonce);
```

@notice Returns the current verification state for a wallet
 @param account Wallet to query
 @return verified Whether the wallet is currently verified
 @return until Expiration timestamp of the current verification
 @return nonce Latest consumed nonce for the wallet

### Function: `domainSeparator`

```solidity
function domainSeparator() external view returns (bytes32);
```

@notice Exposes the domain separator used for backend signatures
 @return bytes32 Current EIP-712 domain separator

### State: `__gap`

```solidity
uint256[50] private __gap
```

@dev Reserved storage slots for future upgrades

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `error ECDSAInvalidSignature()`
- `error ECDSAInvalidSignatureLength(uint256 length)`
- `error ECDSAInvalidSignatureS(bytes32 s)`
- `error InvalidInitialization()`
- `error InvalidNonce(uint256 current, uint256 required)`
- `error InvalidSignatureSigner(address recoveredSigner, address expectedSigner)`
- `error NotAdmin()`
- `error NotInitializing()`
- `error VerifiedTimeExpired(address msgSender, uint64 current, uint64 required)`
- `error ZeroAddress(string paramName)`
- `event EIP712DomainChanged()`
- `event Initialized(uint64 version)`
- `event TrustedSignerUpdated(address newSigner)`
- `event VerificationRecorded(address indexed user, uint64 verifiedUntilTimestamp, uint256 nonce, bytes32 provider)`
- `event VerificationRevoked(address indexed user)`
