// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/// @notice Adversarial test-only getter source. NOT a supported revenue Treasury.
contract MockV4BeneficiarySource {
    IERC20 public immutable usdc;
    address[] private _payees;
    mapping(address => uint256) public shares;

    constructor(IERC20 token) {
        usdc = token;
    }

    function setRoster(address[] calldata payees, uint256[] calldata split) external {
        require(payees.length == split.length);

        for (uint256 i; i < _payees.length; ++i) {
            delete shares[_payees[i]];
        }
        _payees = payees;

        for (uint256 i; i < payees.length; ++i) {
            shares[payees[i]] = split[i];
        }
    }

    function payeeCount() external view returns (uint256) {
        return _payees.length;
    }

    function payeeAt(uint256 index) external view returns (address) {
        return _payees[index];
    }
}
