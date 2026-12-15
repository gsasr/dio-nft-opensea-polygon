const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const { CONTRACT_ADDRESS, METADATA_URI, INSTRUCTOR_WALLET } = process.env;
  if (!CONTRACT_ADDRESS || !METADATA_URI || !INSTRUCTOR_WALLET) {
    throw new Error("Set CONTRACT_ADDRESS, METADATA_URI and INSTRUCTOR_WALLET in .env first.");
  }
  if (METADATA_URI.includes("REPLACE_WITH")) throw new Error("Replace the metadata placeholder with your pinned IPFS URI.");

  const [signer] = await hre.ethers.getSigners();
  const contract = await hre.ethers.getContractAt("GenesisOfInnovation", CONTRACT_ADDRESS, signer);
  console.log("Network:", hre.network.name);
  console.log("Minter:", signer.address);
  console.log("Recipient:", INSTRUCTOR_WALLET);
  console.log("Metadata:", METADATA_URI);
  console.log("This sends a real testnet transaction. Confirm the recipient and gas before proceeding.");

  const tx = await contract.mintTo(INSTRUCTOR_WALLET, METADATA_URI);
  console.log("Transaction:", tx.hash);
  const receipt = await tx.wait();
  console.log("Confirmed in block:", receipt.blockNumber);
  console.log("Explorer:", `https://amoy.polygonscan.com/tx/${tx.hash}`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
