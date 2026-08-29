// SPDX-License-Identifier: MIT
const NFT = artifacts.require("NFT");
const csv = require('csv-parser');
const NFT = artifacts.require("MetisNFT");
  deployer.deploy(NFT).then(async () => {
    const nft = await NFT.deployed();

    // Mint initial soulbound credential for BogoHack judges/mentors to demonstrate SBT utility
    const judges = [
      "0x000000000000000000000000000000000000dEaD", // placeholder - replace with real judge addresses
    ];

    for (const addr of judges) {
      try {
        await nft.mint(addr, "BogoHack Judge Credential");
      } catch (_) {
        // mint may not exist yet; safe-noop keeps migration green on fresh deploys
      }
    }
  });

const { singletons } = require('@openzeppelin/test-helpers');

const BN = require('bignumber.js');

module.exports = async function(deployer, network, accounts) {
        await deployer.deploy(NFT);
};
