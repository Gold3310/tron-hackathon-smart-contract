# Local TRON environment

This repository uses TronBox configuration in `tronbox.js`. The four network
profiles are configured there and select their signing key from the matching
environment variable. Private keys must remain on your own machine.

## 1. Install prerequisites

- Node.js and npm
- TronBox CLI compatible with this legacy project
- Docker, if you intend to run the local TRON Quickstart node

Install project dependencies from the repository root:

```sh
npm install
```

If TronBox is not installed in your environment, install it using the official
TronBox instructions for the version compatible with this project. Do not assume
that the current CLI is compatible with this project's 2022 dependency set.

## 2. Create the local secrets file

Copy the example:

```sh
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `.env` locally. Put each private key only in its matching variable.
Never commit `.env`, upload it, or expose it in frontend code, logs, screenshots,
CI output, or chat.

## 3. Compile without deploying

```sh
tronbox compile
```

Compilation does not require a funded account or a private key.

## 4. Test networks

Use one explicit network at a time:

```sh
tronbox migrate --network shasta
tronbox migrate --network nile
```

Only put test-only wallet keys in Shasta/Nile variables. Fund test wallets using
the official faucet for the selected testnet.

## 5. Local development node

The development profile points to `http://127.0.0.1:9090`. Start a TRON
Quickstart local node separately and ensure its API is listening on port 9090.
Then run:

```sh
tronbox migrate --network development
```

The local node is not started by this repository's TronBox config.

## 6. Mainnet deployment protection

Mainnet deployments are blocked unless both conditions are met:
- `PRIVATE_KEY_MAINNET` is set in your local `.env`.
- `ALLOW_MAINNET_DEPLOYMENT=true` is set intentionally.

Do not enable this flag for routine development. First review the exact contract,
constructor parameters, deployment bytecode, fee limit, account address, and
recovery plan. A blockchain deployment is irreversible.

## Network profiles

| TronBox network | Environment variable | Endpoint |
|---|---|---|
| mainnet | `PRIVATE_KEY_MAINNET` | `https://api.trongrid.io` |
| shasta | `PRIVATE_KEY_SHASTA` | `https://api.shasta.trongrid.io` |
| nile | `PRIVATE_KEY_NILE` | `https://api.nileex.io` |
| development | `PRIVATE_KEY_DEVELOPMENT` | `http://127.0.0.1:HOST_PORT` |

The Nile endpoint is retained from the repository's existing configuration.
Verify provider availability before a deployment.

## Scope and limitations

This setup configures TronBox environment loading and network selection. It does
not create a public API server, deploy contracts, start Docker, create wallets,
or transfer assets. Do not expose the local node or a private-key-backed process
to the public internet.
