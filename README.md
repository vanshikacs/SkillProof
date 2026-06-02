# SkillProof — Proof-of-Skill Network

SkillProof is a light, premium, institutional Web3 credential verification platform. Candidates create a Career Wallet, issuers verify credentials, and recruiters, banks, law firms, universities, and compliance teams can verify professional records with proof IDs.

## Positioning

**Don’t trust resumes. Verify talent.**

SkillProof turns professional achievements into issuer-backed, tamper-evident records using SHA-256 hashing, wallet identity, and blockchain-ready proof anchoring.

## Features

- Light minimal professional UI inspired by modern SaaS dashboards
- Candidate Career Wallet
- Credential upload with SHA-256 hashing
- Proof ID generation
- Issuer console with authorization guard
- Recruiter / institutional verifier page
- Trust score
- Public profile preview
- Local JSON database fallback
- Solidity smart contract
- ethers.js + MetaMask integration
- Local Proof Mode when no contract address is configured

## Tech Stack

Frontend: React, Vite, Tailwind CSS, Lucide React, Framer Motion  
Backend: Node.js, Express, Multer  
Proof: SHA-256 hashing  
Blockchain: Solidity + ethers.js  
Storage: Local uploads with IPFS-ready CID fallback

## Run Locally

From the root folder:

```bash
npm install
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:8080/api/health
```

## Environment

Create `frontend/.env` when using a deployed contract:

```env
VITE_API_URL=http://localhost:8080/api
VITE_CONTRACT_ADDRESS=0xYourContractAddress
```

If `VITE_CONTRACT_ADDRESS` is empty, the UI clearly shows:

```txt
Local proof mode enabled. Blockchain contract not connected.
```

## Demo Issuer Wallet

For local authorization testing, connect or use this demo issuer wallet in the database:

```txt
0x1111111111111111111111111111111111111111
```

## Demo Proof ID

```txt
SP-2026-1001
```

## Folder Structure

```txt
frontend/   React + Tailwind app
backend/    Express API, uploads, local database
contracts/  Solidity contract
scripts/    Demo and deployment notes
```
