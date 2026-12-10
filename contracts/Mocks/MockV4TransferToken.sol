// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/** @notice Test-only taxed/surcharged token on BOTH transfer and transferFrom. Never a supported asset. */
contract MockV4TransferToken is ERC20 {
    uint256 public mode;
    address public blockedPayee;
    address public callbackTarget;
    bytes public callbackData;
    bytes public callbackResult;
    bool public callbackOnTransferFrom;
    bool public callbackAttempted;
    bool public lastCallbackSucceeded;

    constructor() ERC20("V4 failure token", "V4FT") {}
    function decimals() public pure override returns (uint8) { return 6; }
    function mint(address to, uint256 amount) external { _mint(to, amount); }
    function burn(address from, uint256 amount) external { _burn(from, amount); }
    function configure(uint256 nextMode, address blocked) external { mode = nextMode; blockedPayee = blocked; }

    function configureCallback(address target, bytes calldata data, bool onTransferFrom) external {
        callbackTarget = target;
        callbackData = data;
        callbackOnTransferFrom = onTransferFrom;
        callbackAttempted = false;
        lastCallbackSucceeded = false;
        delete callbackResult;
    }

    function transfer(address to, uint256 amount) public override returns (bool) {
        _attemptCallback(false);
        return super.transfer(to, amount);
    }

    function transferFrom(address from, address to, uint256 amount) public override returns (bool) {
        _attemptCallback(true);
        return super.transferFrom(from, to, amount);
    }

    function _attemptCallback(bool onTransferFrom) private {
        if (callbackAttempted || callbackTarget == address(0) || callbackOnTransferFrom != onTransferFrom) return;
        callbackAttempted = true;
        (lastCallbackSucceeded, callbackResult) = callbackTarget.call(callbackData);
    }

    function _update(address from, address to, uint256 amount) internal override {
        if (from != address(0) && to != address(0)) {
            require(to != blockedPayee, "blocked payee");
            if (mode == 1 && amount != 0) {
                super._update(from, address(0), 1);
                super._update(from, to, amount - 1);
                return;
            }
            if (mode == 2) super._update(from, address(0), 1);
        }
        super._update(from, to, amount);
    }
}
