# IdeaStatus

> Generated from exact Solidity compiler input and AST. Do not edit this generated page; edit the Solidity NatSpec or the reference generator and regenerate.

[Source](../../../utils/IdeaStatus.sol) · [Reference index](../../README.md) · [Release status](../../../../../docs/CURRENT-RELEASE.md)

## Version And Trust Boundary

Current repository source reference. Check deployment manifests and the current-release document before treating this source as deployed bytecode. V2 proxy implementations and immutable V3 Community generations have different upgrade boundaries.

Source SHA-256: `9cf402567c7e8d7986b30511cc3cd08ddd90eed8cbe7e166221430a02a1f3514`. This fingerprint checks documentation freshness, not deployed runtime identity or security.

## IdeaStatus

@title IdeaStatus
 @notice Enumeration representing the lifecycle stages of an idea in the DAO
 @dev Used across multiple contracts to track idea progression

```solidity
enum IdeaStatus {
    /**
     * @notice Idea has been created but is not yet in a voting round
     * @dev Initial state after idea creation
     */
    Pending,
    
    /**
     * @notice Idea is currently participating in a voting round
     * @dev Active voting phase
     */
    Voting,
    
    /**
     * @notice Idea has won a voting round but has not yet received funding
     * @dev Transition state between winning votes and receiving funds
     */
    WonVoting,
    
    /**
     * @notice Idea has received funding from the grant pool
     * @dev Funds have been distributed to the idea author
     */
    Funded,
    
    /**
     * @notice Idea was rejected (lost voting or disqualified)
     * @dev Terminal state - idea will not proceed further
     */
    Rejected,
    
    /**
     * @notice Idea has completed its funded project
     * @dev Final terminal state - project delivered
     */
    Completed,

    /**
     * @notice Idea is in active development after the initial grant payout
     * @dev Intermediate milestone state used for staged grant release
     */
    InProcess,

    /**
     * @notice Grant lifecycle expired before all promised milestones were paid
     * @dev Terminal state. Any unspent winning pledge becomes refundable pro rata.
     */
    Cancelled
}
```
