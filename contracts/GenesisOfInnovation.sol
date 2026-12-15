// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title Genesis of Innovation
/// @notice Minimal ERC-721 collection for the DIO Polygon NFT lab.
/// @dev The contract owner is the only account allowed to mint. Tokens remain
///      transferable under the standard ERC-721 rules after minting.
contract GenesisOfInnovation is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId = 1;

    event NFTMinted(address indexed recipient, uint256 indexed tokenId, string tokenURI);

    constructor() ERC721("Genesis of Innovation", "GENESIS") Ownable(msg.sender) {}

    /// @notice Mint one NFT to `recipient` with its metadata URI.
    /// @dev Use a durable IPFS URI for production metadata. This call costs gas.
    function mintTo(address recipient, string calldata metadataURI)
        external
        onlyOwner
        returns (uint256 tokenId)
    {
        require(recipient != address(0), "Invalid recipient");
        require(bytes(metadataURI).length > 0, "Metadata URI required");

        tokenId = _nextTokenId++;
        _safeMint(recipient, tokenId);
        _setTokenURI(tokenId, metadataURI);

        emit NFTMinted(recipient, tokenId, metadataURI);
    }
}
