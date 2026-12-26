require('dotenv').config({ path: '.env' });

const port = process.env.HOST_PORT || 9090;

const networkArgIndex = process.argv.indexOf('--network');
const networkArg = networkArgIndex >= 0
  ? process.argv[networkArgIndex + 1]
  : (process.argv.find((arg) => arg.startsWith('--network=')) || '').split('=')[1];

const isDeploymentCommand = process.argv.some((arg) =>
  ['migrate', 'deploy'].includes(arg.toLowerCase())
);

const privateKeyByNetwork = {
  mainnet: process.env.PRIVATE_KEY_MAINNET,
  shasta: process.env.PRIVATE_KEY_SHASTA,
  nile: process.env.PRIVATE_KEY_NILE,
  development: process.env.PRIVATE_KEY_DEVELOPMENT
};

if (isDeploymentCommand && networkArg) {
  if (!privateKeyByNetwork[networkArg]) {
    throw new Error(`Missing private key for selected network: ${networkArg}. Set the matching variable in your local .env file.`);
  }

  if (networkArg === 'mainnet' && process.env.ALLOW_MAINNET_DEPLOYMENT !== 'true') {
    throw new Error('Mainnet deployment blocked. Set ALLOW_MAINNET_DEPLOYMENT=true only after reviewing the deployment.');
  }
}

module.exports = {
  networks: {
    mainnet: {
      privateKey: privateKeyByNetwork.mainnet,
      userFeePercentage: 100,
      feeLimit: 1000 * 1e6,
      fullHost: 'https://api.trongrid.io',
      network_id: '1'
    },
    shasta: {
      privateKey: privateKeyByNetwork.shasta,
      userFeePercentage: 50,
      feeLimit: 1000 * 1e6,
      fullHost: 'https://api.shasta.trongrid.io',
      network_id: '2'
    },
    nile: {
      privateKey: privateKeyByNetwork.nile,
      userFeePercentage: 100,
      feeLimit: 1000 * 1e6,
      fullHost: 'https://api.nileex.io',
      network_id: '3'
    },
    development: {
      // TRON Quickstart local node. Start it separately before using this network.
      privateKey: privateKeyByNetwork.development,
      userFeePercentage: 0,
      feeLimit: 1000 * 1e6,
      fullHost: 'http://127.0.0.1:' + port,
      network_id: '9'
    }
  },
  compilers: {
    solc: {
      version: '0.8.6'
    }
  },
  solc: {
    optimizer: {
      enabled: true,
      runs: 200
    },
    evmVersion: 'istanbul'
  }
};
