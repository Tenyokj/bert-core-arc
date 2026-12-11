# IGrantManager

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../interfaces/IGrantManager.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `efb7129c96d1acfbf62d4273706594b8052d0b8c89cc3c5872685188def667b9`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## Dependencies

- [utils/IdeaStatus.sol](../utils/IdeaStatus.md)

## IGrantManager

Kind: **interface**.

@title IGrantManager
 @notice Interface for GrantManager contract - central coordinator for grant rounds, voting, and fund distribution
 @dev Orchestrates the complete DAO grant lifecycle from creation to funding

### Event: `GrantManagerInitialized`

```solidity
event GrantManagerInitialized(address sender);
```

@notice Emmited when contract was initialized
 @param sender Address who initialized the contract

### Event: `RoundFunded`

```solidity
event RoundFunded(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount);
```

@notice Emitted when funds are distributed for a round
 @param roundId Round identifier
 @param ideaId Winning idea ID
 @param amount Amount distributed to the author

### Event: `VotingSystemUpdated`

```solidity
event VotingSystemUpdated(address newVotingSystem);
```

@notice Emitted when VotingSystem address is updated
 @param newVotingSystem New VotingSystem contract address

### Event: `FundingPoolUpdated`

```solidity
event FundingPoolUpdated(address newFundingPool);
```

@notice Emitted when FundingPool address is updated
 @param newFundingPool New FundingPool contract address

### Event: `IdeaRegistryUpdated`

```solidity
event IdeaRegistryUpdated(address newIdeaRegistry);
```

@notice Emitted when IdeaRegistry address is updated
 @param newIdeaRegistry New IdeaRegistry contract address

### Event: `MilestoneProofSubmitted`

```solidity
event MilestoneProofSubmitted(
        uint256 indexed roundId,
        uint256 indexed ideaId,
        uint8 indexed stage,
        uint256 requestId
    );
```

@notice Emitted when a milestone proof request is submitted
 @param roundId Round identifier
 @param ideaId Winning idea ID
 @param stage Milestone stage identifier
 @param requestId Sequential request identifier for the stage

### Event: `MilestoneReviewed`

```solidity
event MilestoneReviewed(
        uint256 indexed roundId,
        uint8 indexed stage,
        address indexed reviewer,
        bool approved
    );
```

@notice Emitted when a reviewer votes on a milestone request
 @param roundId Round identifier
 @param stage Milestone stage identifier
 @param reviewer Reviewer address
 @param approved Whether the review vote approved the request

### Event: `MilestoneApproved`

```solidity
event MilestoneApproved(
        uint256 indexed roundId,
        uint256 indexed ideaId,
        uint8 indexed stage,
        uint256 amount
    );
```

@notice Emitted when a milestone payout is approved and released
 @param roundId Round identifier
 @param ideaId Winning idea ID
 @param stage Milestone stage identifier
 @param amount Amount released

### Event: `MilestoneRejected`

```solidity
event MilestoneRejected(
        uint256 indexed roundId,
        uint256 indexed ideaId,
        uint8 indexed stage,
        uint256 requestId
    );
```

@notice Emitted when a milestone request is rejected
 @param roundId Round identifier
 @param ideaId Winning idea ID
 @param stage Milestone stage identifier
 @param requestId Sequential request identifier for the stage

### Event: `UnclaimedGrantExpired`

```solidity
event UnclaimedGrantExpired(uint256 indexed roundId, uint256 indexed ideaId, uint256 deadline);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `MilestoneReviewExpired`

```solidity
event MilestoneReviewExpired(
        uint256 indexed roundId,
        uint256 indexed ideaId,
        uint8 indexed stage,
        uint256 requestId,
        uint256 deadline
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `GrantCancelled`

```solidity
event GrantCancelled(uint256 indexed roundId, uint256 indexed ideaId, uint256 deadline);
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `BackerMilestoneVoteCast`

```solidity
event BackerMilestoneVoteCast(
        uint256 indexed roundId,
        uint8 indexed stage,
        address indexed backer,
        bool approved,
        uint256 weight
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `BackerMilestoneGraceStarted`

```solidity
event BackerMilestoneGraceStarted(
        uint256 indexed roundId,
        uint8 indexed stage,
        uint256 requestId,
        uint256 graceDeadline
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Event: `BackerMilestoneProofHashCommitted`

```solidity
event BackerMilestoneProofHashCommitted(
        uint256 indexed roundId,
        uint8 indexed stage,
        uint256 indexed requestId,
        bytes32 proofHash
    );
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `claimGrant`

```solidity
function claimGrant(uint256 roundId) external;
```

@notice Claims author grant for a winning idea
 @dev Distributes funds to the author of the winning idea and updates idea status to Funded
 @param roundId The ID of the funding round

### Function: `expireUnclaimedGrant`

```solidity
function expireUnclaimedGrant(uint256 roundId) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `expireMilestoneReview`

```solidity
function expireMilestoneReview(uint256 roundId, uint8 stage) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `cancelExpiredGrant`

```solidity
function cancelExpiredGrant(uint256 roundId) external;
```

No local NatSpec is present. For inherited declarations, follow the dependency links; this reference does not infer a permission or safety guarantee.

### Function: `submitMilestoneProof`

```solidity
function submitMilestoneProof(
        uint256 roundId,
        uint8 stage,
        string memory metadataURI,
        string memory details
    ) external;
```

@notice Submits proof for the next eligible milestone payout stage
 @param roundId The ID of the funding round
 @param stage Milestone stage identifier
 @param metadataURI Off-chain metadata pointer with proof materials
 @param details Short human-readable summary of the submission

### Function: `submitBackerMilestoneProof`

```solidity
function submitBackerMilestoneProof(
        uint256 roundId,
        uint8 stage,
        string memory metadataURI,
        string memory details,
        bytes32 proofHash
    ) external;
```

@notice Submits a V2.3 proof package with a mandatory immutable content hash.

### Function: `reviewMilestoneProof`

```solidity
function reviewMilestoneProof(
        uint256 roundId,
        uint8 stage,
        bool approved
    ) external;
```

@notice Reviews the active milestone proof request for a round
 @param roundId The ID of the funding round
 @param stage Milestone stage identifier
 @param approved True to approve the request, false to reject

### Function: `castBackerMilestoneVote`

```solidity
function castBackerMilestoneVote(uint256 roundId, uint8 stage, bool approved) external;
```

@notice Casts or changes a weighted V2.3 backer milestone vote.

### Function: `finalizeBackerMilestone`

```solidity
function finalizeBackerMilestone(uint256 roundId, uint8 stage) external;
```

@notice Permissionlessly resolves a V2.3 backer milestone after its review window.

### Function: `previewGrant`

```solidity
function previewGrant(uint256 roundId, uint256 ideaId)
        external
        view
        returns (
            uint256 totalGrant,
            uint256 initialPayout,
            uint256 inProcessPayout,
            uint256 completionPayout
        );
```

@notice Previews the round's schedule: V2.3 20/40/40 or legacy 30/40/30.
 @dev The round fee is isolated from grant escrow and is excluded from this view.

### Function: `canClaimGrant`

```solidity
function canClaimGrant(uint256 roundId) 
        external 
        view 
        returns (
            bool canClaim, 
            string memory reason
        );
```

@notice Checks if a grant can be claimed for a specific round
 @dev Validates all conditions required for grant claiming
 @param roundId The ID of the funding round
 @return canClaim True if grant can be claimed
 @return reason Human-readable reason if cannot claim

### Function: `getRoundInfo`

```solidity
function getRoundInfo(uint256 roundId) 
        external 
        view 
        returns (
            uint256 winningIdeaId,
            address author,
            IdeaStatus ideaStatus
        );
```

@notice Gets the winning idea and author for a specific round
 @param roundId The ID of the funding round
 @return winningIdeaId The ID of the winning idea
 @return author The address of the winning idea's author
 @return ideaStatus The current status of the winning idea

### Function: `getGrantPayout`

```solidity
function getGrantPayout(uint256 roundId)
        external
        view
        returns (
            uint256 ideaId,
            address author,
            uint256 totalGrant,
            uint256 released,
            bool initialClaimed,
            bool inProcessPaid,
            bool completionPaid,
            uint256 initialClaimedAt,
            uint256 inProcessPaidAt,
            bool cancelled
        );
```

@notice Returns payout tracking information for a round

### Function: `getMilestoneRequest`

```solidity
function getMilestoneRequest(uint256 roundId, uint8 stage)
        external
        view
        returns (
            uint256 requestId,
            string memory metadataURI,
            string memory details,
            uint256 submittedAt,
            uint256 lastRejectedAt,
            uint8 approvals,
            uint8 rejections,
            uint8 maxReviewers,
            uint8 approvalThreshold,
            bool active
        );
```

@notice Returns the latest milestone request state for a round and stage

### Function: `getBackerMilestoneTally`

```solidity
function getBackerMilestoneTally(uint256 roundId, uint8 stage)
        external
        view
        returns (
            uint256 approveWeight,
            uint256 rejectWeight,
            uint256 approveBackerCount,
            uint256 graceDeadline
        );
```

@notice Returns V2.3 weighted vote totals for the latest milestone request.

### Function: `getBackerMilestoneProofHash`

```solidity
function getBackerMilestoneProofHash(uint256 roundId, uint8 stage)
        external
        view
        returns (bytes32 proofHash);
```

@notice Returns the immutable content hash for the latest V2.3 proof request.

### Function: `setFundingPool`

```solidity
function setFundingPool(address _newPool) external;
```

@notice Updates the funding pool contract address
 @dev Can only be called by the contract owner
 @param _newPool New FundingPool contract address

### Function: `setIdeaRegistry`

```solidity
function setIdeaRegistry(address _newRegistry) external;
```

@notice Updates the idea registry contract address
 @dev Can only be called by the contract owner
 @param _newRegistry New IdeaRegistry contract address

### Function: `setVotingSystem`

```solidity
function setVotingSystem(address _newVoting) external;
```

@notice Updates the voting system contract address
 @dev Can only be called by the contract owner
 @param _newVoting New VotingSystem contract address

### Complete ABI Events And Errors

Includes inherited declarations; events are observable history, not proof that a later transfer has occurred.

- `event BackerMilestoneGraceStarted(uint256 indexed roundId, uint8 indexed stage, uint256 requestId, uint256 graceDeadline)`
- `event BackerMilestoneProofHashCommitted(uint256 indexed roundId, uint8 indexed stage, uint256 indexed requestId, bytes32 proofHash)`
- `event BackerMilestoneVoteCast(uint256 indexed roundId, uint8 indexed stage, address indexed backer, bool approved, uint256 weight)`
- `event FundingPoolUpdated(address newFundingPool)`
- `event GrantCancelled(uint256 indexed roundId, uint256 indexed ideaId, uint256 deadline)`
- `event GrantManagerInitialized(address sender)`
- `event IdeaRegistryUpdated(address newIdeaRegistry)`
- `event MilestoneApproved(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 amount)`
- `event MilestoneProofSubmitted(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 requestId)`
- `event MilestoneRejected(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 requestId)`
- `event MilestoneReviewExpired(uint256 indexed roundId, uint256 indexed ideaId, uint8 indexed stage, uint256 requestId, uint256 deadline)`
- `event MilestoneReviewed(uint256 indexed roundId, uint8 indexed stage, address indexed reviewer, bool approved)`
- `event RoundFunded(uint256 indexed roundId, uint256 indexed ideaId, uint256 amount)`
- `event UnclaimedGrantExpired(uint256 indexed roundId, uint256 indexed ideaId, uint256 deadline)`
- `event VotingSystemUpdated(address newVotingSystem)`
