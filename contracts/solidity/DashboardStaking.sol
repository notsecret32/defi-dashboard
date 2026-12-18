// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @notice Test ERC-20. `mint` gives the caller 1000 tokens. Rewards are minted by the pool.
contract TestToken {
    string public name = "Dashboard Test Token";
    string public symbol = "DTT";
    uint8 public decimals = 18;

    uint256 public totalSupply;
    address public minter;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 amount);
    event Approval(address indexed owner, address indexed spender, uint256 amount);

    function setMinter(address nextMinter) external {
        require(minter == address(0), "minter already set");
        require(nextMinter != address(0), "minter required");
        minter = nextMinter;
    }

    /// @dev Faucet. 1000 DTT, 18 decimals.
    function mint() external {
        _mint(msg.sender, 1000 ether);
    }

    function mintTo(address to, uint256 amount) external {
        require(msg.sender == minter, "not minter");
        _mint(to, amount);
    }

    function approve(address spender, uint256 amount) external returns (bool) {
        allowance[msg.sender][spender] = amount;
        emit Approval(msg.sender, spender, amount);
        return true;
    }

    function transfer(address to, uint256 amount) external returns (bool) {
        _transfer(msg.sender, to, amount);
        return true;
    }

    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        uint256 allowed = allowance[from][msg.sender];
        require(allowed >= amount, "allowance");
        if (allowed != type(uint256).max) {
          allowance[from][msg.sender] = allowed - amount;
        }
        _transfer(from, to, amount);
        return true;
    }

    function _mint(address to, uint256 amount) internal {
        totalSupply += amount;
        balanceOf[to] += amount;
        emit Transfer(address(0), to, amount);
    }

    function _transfer(address from, address to, uint256 amount) internal {
        require(balanceOf[from] >= amount, "balance");
        balanceOf[from] -= amount;
        balanceOf[to] += amount;
        emit Transfer(from, to, amount);
    }
}

/// @notice Single-token pool. Rewards accrue at a fixed APY and are minted on claim.
contract StakingPool {
    TestToken public immutable token;
    uint256 public immutable apyBps;

    mapping(address => uint256) public staked;
    mapping(address => uint256) public rewardDebt;
    mapping(address => uint256) public updatedAt;

    constructor(TestToken stakingToken, uint256 apyBasisPoints) {
        token = stakingToken;
        apyBps = apyBasisPoints;
    }

    function pendingReward(address account) public view returns (uint256) {
        uint256 amount = staked[account];
        if (amount == 0 || updatedAt[account] == 0) return rewardDebt[account];

        uint256 elapsed = block.timestamp - updatedAt[account];
        uint256 accrued = (amount * apyBps * elapsed) / (365 days * 10_000);
        return rewardDebt[account] + accrued;
    }

    function stake(uint256 amount) external {
        require(amount > 0, "amount");
        _checkpoint(msg.sender);
        require(token.transferFrom(msg.sender, address(this), amount), "transfer");
        staked[msg.sender] += amount;
    }

    function unstake(uint256 amount) external {
        require(amount > 0, "amount");
        _checkpoint(msg.sender);
        require(staked[msg.sender] >= amount, "staked");
        staked[msg.sender] -= amount;
        require(token.transfer(msg.sender, amount), "transfer");
    }

    function claim() external {
        _checkpoint(msg.sender);
        uint256 reward = rewardDebt[msg.sender];
        require(reward > 0, "nothing to claim");
        rewardDebt[msg.sender] = 0;
        token.mintTo(msg.sender, reward);
    }

    function _checkpoint(address account) internal {
        rewardDebt[account] = pendingReward(account);
        updatedAt[account] = block.timestamp;
    }
}
