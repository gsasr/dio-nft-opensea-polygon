const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GenesisOfInnovation", function () {
  async function deploy() {
    const [owner, recipient, other] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("GenesisOfInnovation");
    const nft = await Factory.deploy();
    await nft.waitForDeployment();
    return { nft, owner, recipient, other };
  }

  it("has the expected collection name and symbol", async function () {
    const { nft } = await deploy();
    expect(await nft.name()).to.equal("Genesis of Innovation");
    expect(await nft.symbol()).to.equal("GENESIS");
  });

  it("mints token #1 to the requested recipient and stores its URI", async function () {
    const { nft, recipient } = await deploy();
    const uri = "ipfs://bafy-example/metadata.json";
    await expect(nft.mintTo(recipient.address, uri))
      .to.emit(nft, "NFTMinted")
      .withArgs(recipient.address, 1, uri);
    expect(await nft.ownerOf(1)).to.equal(recipient.address);
    expect(await nft.tokenURI(1)).to.equal(uri);
  });

  it("only allows the owner to mint", async function () {
    const { nft, recipient, other } = await deploy();
    await expect(nft.connect(other).mintTo(recipient.address, "ipfs://metadata"))
      .to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount");
  });

  it("rejects a zero address and an empty metadata URI", async function () {
    const { nft } = await deploy();
    await expect(nft.mintTo(ethers.ZeroAddress, "ipfs://metadata"))
      .to.be.revertedWith("Invalid recipient");
    const [, recipient] = await ethers.getSigners();
    await expect(nft.mintTo(recipient.address, ""))
      .to.be.revertedWith("Metadata URI required");
  });
});
