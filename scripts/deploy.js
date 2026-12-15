const hre = require("hardhat");
const fs = require("node:fs");
const path = require("node:path");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  if (!deployer) throw new Error("No signer configured. Set DEPLOYER_PRIVATE_KEY in .env.");

  console.log("Network:", hre.network.name);
  console.log("Deployer:", deployer.address);
  console.log("Balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "native tokens");
  console.log("Deployment submits a blockchain transaction and requires testnet gas.");

  const Factory = await hre.ethers.getContractFactory("GenesisOfInnovation");
  const contract = await Factory.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  const record = {
    network: hre.network.name,
    chainId: Number((await hre.ethers.provider.getNetwork()).chainId),
    contractAddress: address,
    deployer: deployer.address,
    transactionHash: contract.deploymentTransaction().hash,
    deployedAt: new Date().toISOString()
  };

  const output = path.join(__dirname, "..", "deployment-addresses.json");
  fs.writeFileSync(output, JSON.stringify(record, null, 2) + "\n");
  console.log("Contract deployed:", address);
  console.log("Deployment record:", output);
  console.log("Verify the address on https://amoy.polygonscan.com before minting.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
