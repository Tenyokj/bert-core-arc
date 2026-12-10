// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.28;

import {MockV3CommunityHub} from "./MockV3CommunityHub.sol";

/// @notice Test-only batching to exercise several real lifecycle changes in one block.
contract MockSnapshotLifecycleHub is MockV3CommunityHub {
    function batch(address target, bytes[] calldata calls) external {
        for (uint256 i; i < calls.length; ++i) {
            (bool success, bytes memory result) = target.call(calls[i]);

            if (!success) {
                assembly ("memory-safe") {
                    revert(add(result, 0x20), mload(result))
                }
            }
        }
    }
}
