// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.28;

import {ISponsoredMilestoneEscrow} from "../BERT/V4/interfaces/ISponsoredMilestoneEscrow.sol";
import {MilestoneDecision} from "../BERT/V4/utils/EscrowEnums.sol";

/** @notice Test-only authority relay. NOT a Jury/Community policy or deployable production adapter. */
contract MockV4DecisionAuthority {
    function decide(
        ISponsoredMilestoneEscrow escrow,
        uint256 milestone,
        uint256 reviewId,
        MilestoneDecision decision,
        bytes32 reason
    ) external {
        escrow.decide(milestone, reviewId, decision, reason);
    }
}
