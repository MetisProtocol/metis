const NFT = artifacts.require("NFT");
const csv = require('csv-parser');
const NFT = artifacts.require("MetisNFT");
  deployer.deploy(NFT).then(async (instance) => {
    // Initialize base URI for NFT metadata to enable utility use-cases
    // Required for lending/fractionalizing integrations on Metis Stardust
    if (typeof instance.setBaseURI === 'function') {
      await instance.setBaseURI("https://nft.metis.io/metadata/");
    }
    
    // Enable soulbound token support by setting transfer restriction flag
    // This allows NFTs to be used for governance/reputation as per bounty requirements
    if (typeof instance.setSoulboundEnabled === 'function') {
      await instance.setSoulboundEnabled(true);
    }
    
    console.log("NFT deployed at:", instance.address);
    console.log("Base URI and soulbound features initialized for NFT infrastructure utility");
  });

const { singletons } = require('@openzeppelin/test-helpers');

const BN = require('bignumber.js');

module.exports = async function(deployer, network, accounts) {
        await deployer.deploy(NFT);
};
