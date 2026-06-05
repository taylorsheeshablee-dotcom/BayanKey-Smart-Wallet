# BayanKey Smart Wallet

A low-bandwidth Stellar wallet guard for unbanked Filipinos with SMS commands, trustline onboarding, daily caps, and guardian recovery.

## Problem

Many rural and low-income Filipinos lack bank access, reliable mobile data, secure key custody, and affordable payment tools. A wallet for this audience must support SMS-first usage, simple recovery, and safe spending limits.

## How It Works

Barangay verifiers register a wallet profile with phone hash, barangay hash, daily cap, and guardian threshold. SMS commands are parsed into wallet operations. The Soroban guard enforces limits and recovery state before risky actions.

## How It Uses Stellar

- Soroban contract: `contracts/LiteWalletGuard`
- Stellar testnet RPC: `https://soroban-testnet.stellar.org`
- Asset plan: XLM, USDC, and PHPC-style trustline onboarding
- Contract functions: `register_wallet`, `queue_sms_payment`, `approve_recovery`, `get_wallet`
- Standards: SEP-0010, SEP-0030, SEP-0041, SEP-0045, fee-sponsorship design

## Track

Track 2 Financial Inclusion & Everyday Payments

## Tech Stack

- Framework: Next.js App Router
- Language: TypeScript, Rust
- Stellar SDK: `@stellar/stellar-sdk`
- Contract SDK: `soroban-sdk`
- Network: Stellar testnet

## Setup & Run

```powershell
npm install
npm run dev
```

## Build

```powershell
npm run build
```

## Contract Test

```powershell
cd contracts/LiteWalletGuard
cargo test
```

## Transaction Smoke Test

```powershell
npm run test:tx
```

The smoke test creates two Stellar testnet accounts, funds them through Friendbot, sends `1 XLM`, and writes `TRANSACTION_TEST_RESULT.json`.

## Network Details

- Network: testnet
- RPC URL: `https://soroban-testnet.stellar.org`
- Horizon URL: `https://horizon-testnet.stellar.org`
- Contract ID: not deployed yet; source included
- Asset issuers: XLM plus USDC/PHPC-style trustline plans

## Team

- iwanqnalangtalagabatakonagcode — @iwanqnalangtalagabatakonagcode

## License

MIT
