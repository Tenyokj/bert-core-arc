# V4Types

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../V4/libraries/V4Types.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

V4 source candidate; local tests are not evidence of a public deployment. Immutable orders have no proxy upgrade, built-in arbitration or global pause.

Source SHA-256: `f9e9e348dfc68b91bec373b3c0cd6da8f54127e4f9f2d108c2b3a096b35805ec`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [V4/utils/RequestEnums.sol](../utils/RequestEnums.md)

## V4Types

Kind: **library**.

@title V4Types
 @notice Shared ABI records; this library contains no delegated business logic.

### Struct: `EscrowTerms`

```solidity
struct EscrowTerms {
        /// @notice Fixed escrow funder and unapproved-budget refund beneficiary; may be a request contract.
        address sponsor;
        /// @notice Selected delivery address entitled only to approved net milestone credits.
        address executor;
        /// @notice Only address allowed to decide proofs; a contract address alone does not certify its policy.
        address decisionAuthority;
        /// @notice Immediate beneficiary of accepted fee credits, not necessarily its ultimate payee.
        address feeReceiver;
        /// @notice Commission in basis points of cumulative approved gross; 10000 equals 100 percent.
        uint256 feeBps;
        /// @notice Nonzero commitment to readable offchain agreement material, not proof of its availability.
        bytes32 agreementHash;
        /// @notice Exclusive wall-clock acceptance deadline in seconds since Unix epoch.
        uint256 acceptBy;
        /// @notice Primary review duration in seconds from each proof submission.
        uint256 reviewWindow;
        /// @notice Additional fixed seconds after primary review; never restarted by late execution.
        uint256 reviewGraceWindow;
        /// @notice Fresh delivery seconds after the first rejection; only one correction per stage.
        uint256 correctionWindow;
        /// @notice Seconds allowed after approval to claim prior net pay and start the next stage.
        uint256 nextMilestoneStartWindow;
    }
```

@notice Constructor-fixed delivery participants, fee policy, agreement and bounded wall-clock windows.

### Struct: `Milestone`

```solidity
struct Milestone {
        /// @notice Nonzero commitment to the offchain acceptance requirements of this stage.
        bytes32 requirementsHash;
        /// @notice Stage budget before commission, in settlement-token base units.
        uint256 grossAmount;
        /// @notice Seconds from explicit stage start to its exclusive proof deadline.
        uint256 deliveryWindow;
    }
```

@notice One immutable zero-based delivery stage, with its gross price and proof deadline duration.

### Struct: `JuryTally`

```solidity
struct JuryTally {
        /// @notice Distinct approving addresses counted for this proof attempt.
        uint256 approvals;
        /// @notice Distinct rejecting addresses counted for this proof attempt.
        uint256 rejections;
        /// @notice Order-sensitive hash commitment to the recorded ballots and rationale hashes.
        bytes32 ballotDigest;
        /// @notice Whether this proof decision was already relayed to the escrow.
        bool executed;
    }
```

@notice Per-proof tally; old correction ballots are never reused for a new review ID.

### Struct: `RequestTerms`

```solidity
struct RequestTerms {
        /// @notice Exact-transfer settlement token, not a native gas balance.
        address token;
        /// @notice Immediate beneficiary of accepted fee credits, not necessarily its ultimate payee.
        address feeReceiver;
        /// @notice Commission in basis points of cumulative approved gross; 10000 equals 100 percent.
        uint256 feeBps;
        /// @notice Nonzero commitment to the offchain sponsored brief.
        bytes32 briefHash;
        /// @notice Decision lane; Community uses a separate policy around an Organizer-mode child.
        DecisionMode mode;
        /// @notice Immutable gross budget ceiling, in settlement-token base units.
        uint256 budget;
        /// @notice Exclusive wall-clock end of intake and inclusive start of selection.
        uint256 applicationDeadline;
        /// @notice Exclusive wall-clock end of selection; silence does not appoint a contractor.
        uint256 selectionDeadline;
        /// @notice Seconds granted to the selected executor after the award.
        uint256 acceptanceWindow;
        /// @notice Primary review duration in seconds from each proof submission.
        uint256 reviewWindow;
        /// @notice Additional fixed seconds after primary review; never restarted by late execution.
        uint256 reviewGraceWindow;
        /// @notice Fresh delivery seconds after the first rejection; only one correction per stage.
        uint256 correctionWindow;
        /// @notice Seconds allowed after approval to claim prior net pay and start the next stage.
        uint256 nextMilestoneStartWindow;
    }
```

@notice Constructor-fixed sponsored brief, gross budget ceiling, decision lane and time limits.

### Struct: `Application`

```solidity
struct Application {
        /// @notice Applicant proposing this schedule; submission does not select a winner.
        address executor;
        /// @notice Nonzero commitment to the applicant approach, not a requirement to deliver the entire brief for free.
        bytes32 proposalHash;
        /// @notice Nonzero commitment to readable offchain agreement material, not proof of its availability.
        bytes32 agreementHash;
        /// @notice Commitment to the complete fixed ordered milestone array.
        bytes32 scheduleHash;
        /// @notice Sum of proposed gross milestone amounts, no greater than the funded request budget.
        uint256 price;
        /// @notice Whether the application was withdrawn; its one-address slot remains consumed.
        bool withdrawn;
    }
```

@notice One submitted approach and schedule commitment; withdrawal never restores the address application slot.
