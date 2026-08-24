// Deployment script extension for NFT Fractionalizer
const NFTFractionalizer = artifacts.require('NFTFractionalizer');
module.exports = function(deployer) {
  deployer.deploy(NFTFractionalizer);
};
const fs = require('fs');
const csv = require('csv-parser');
const NFT = artifacts.require("MetisNFT");
require('@openzeppelin/test-helpers/configure')({ provider: web3.currentProvider, environment: 'truffle' });

const { singletons } = require('@openzeppelin/test-helpers');

const BN = require('bignumber.js');

module.exports = async function(deployer, network, accounts) {
        await deployer.deploy(NFT);
};
