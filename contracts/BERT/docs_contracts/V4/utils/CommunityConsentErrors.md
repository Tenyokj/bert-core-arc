# CommunityConsentErrors

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/utils/CommunityConsentErrors.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `5016dbdcf2e8fae5dffaacd7ab938bc86624b6ef51371fdd5fdea12d2c95f373`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## InvalidCommunityConsent

@notice Consent context, current Hub status, time bound or captured threshold is invalid.

```solidity
error InvalidCommunityConsent();
```

## CommunityConsentExpired

@notice The exclusive wall-clock consent deadline has been reached.

```solidity
error CommunityConsentExpired();
```

## CommunityConsentUnavailable

@notice The Hub is not active or its current Admin threshold differs from the approved threshold.

```solidity
error CommunityConsentUnavailable();
```

## CommunityAdminRequired

@notice Caller does not currently hold the required Community Admin role.
 @param account Address whose membership/role/roster status is queried.

```solidity
error CommunityAdminRequired(address account);
```

## CommunityConsentAlreadyApproved

@notice The same current Admin role incarnation has already approved this consent.

```solidity
error CommunityConsentAlreadyApproved();
```

## CommunityConsentNotApproved

@notice Caller has no recorded approval to revoke.

```solidity
error CommunityConsentNotApproved();
```

## CommunityConsentConsumed

@notice The fixed consumer already used this consent; it cannot be reused or revoked.

```solidity
error CommunityConsentConsumed();
```

## CommunityConsentConsumerRequired

@notice Only the fixed policy consumer may consume the consent.

```solidity
error CommunityConsentConsumerRequired();
```

## CommunityConsentQuorumUnavailable

@notice The sorted current-Admin witness has wrong length, duplicate/invalid addresses, revoked approval or stale role nonce.

```solidity
error CommunityConsentQuorumUnavailable();
```
