/** Local contracts only: an actual Treasury and a zero-entitlement mock V2 source. */
export async function deployRevenueRoot(
  ethers: any,
  token: any,
  payee: string | string[],
  split?: number[]
) {
  const payees = Array.isArray(payee) ? payee : [payee];
  const shares =
    split ??
    payees.map(
      (_, i) =>
        Math.floor(10000 / payees.length) +
        (i === 0 ? 10000 % payees.length : 0)
    );
  const pool = await ethers.deployContract("MockV4RevenuePool", [
    await token.getAddress(),
  ]);
  const treasury = await ethers.deployContract("ProtocolRevenueTreasury", [
    await pool.getAddress(),
    await token.getAddress(),
    payees,
    shares,
  ]);
  const escrowDeployer = await ethers.deployContract("SponsoredEscrowDeployer");
  const juryDeployer = await ethers.deployContract("SponsoredJuryDeployer");
  const [deployer] = await ethers.getSigners();
  const nonce = await ethers.provider.getTransactionCount(deployer.address);
  const expectedRegistry = ethers.getCreateAddress({
    from: deployer.address,
    nonce: nonce + 1,
  });
  const router = await ethers.deployContract("SponsoredFeeRouter", [
    expectedRegistry,
    await treasury.getAddress(),
    await token.getAddress(),
    300,
  ]);
  const registry = await ethers.deployContract(
    "SponsoredRevenueRequestRegistry",
    [
      await escrowDeployer.getAddress(),
      await juryDeployer.getAddress(),
      await router.getAddress(),
    ]
  );
  if ((await registry.getAddress()) !== expectedRegistry)
    throw new Error("Revenue root prediction mismatch");
  return { pool, treasury, escrowDeployer, juryDeployer, router, registry };
}
