# Deploy Contract Notes

Fastest hackathon path:

1. Open https://remix.ethereum.org
2. Create `SkillProofRegistry.sol` and paste the contract from `/contracts`.
3. Compile with Solidity 0.8.20 or later.
4. Connect MetaMask to Base Sepolia or Polygon Amoy.
5. Deploy the contract.
6. Copy deployed address.
7. Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8080/api
VITE_CONTRACT_ADDRESS=0xYourContractAddress
```

8. Restart `npm run dev`.
