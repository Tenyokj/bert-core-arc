// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/// @notice Test-only V2 boundary with no earned revenue. V4 must never pull from it.
contract MockV4RevenuePool {
    IERC20 public immutable usdc;

    constructor(IERC20 token) {
        usdc = token;
    }

    function pendingRevenueByTreasury(address) external pure returns (uint256) {
        return 0;
    }

    function claimProtocolRevenue(uint256) external pure {
        revert("No V2 entitlement");
    }
}
