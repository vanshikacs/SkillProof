import { ethers } from 'ethers';
import abi from './SkillProofRegistryABI.json';
export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '';
export const hasContract = Boolean(CONTRACT_ADDRESS && CONTRACT_ADDRESS.startsWith('0x'));
export async function getContract(){
  if(!hasContract) throw new Error('Local proof mode enabled. Blockchain contract not connected.');
  if(!window.ethereum) throw new Error('MetaMask is required for blockchain transactions.');
  const provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send('eth_requestAccounts', []);
  const signer = await provider.getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
}
export async function anchorCredentialOnChain(credential, wallet){ const c=await getContract(); const tx=await c.createAchievement(credential.proofId, wallet, credential.title, credential.category, credential.fileHash, credential.ipfsCid || 'local-cid'); const receipt=await tx.wait(); return receipt.hash; }
export async function verifyCredentialOnChain(proofId){ const c=await getContract(); const tx=await c.verifyAchievement(proofId); const receipt=await tx.wait(); return receipt.hash; }
export async function revokeCredentialOnChain(proofId){ const c=await getContract(); const tx=await c.revokeAchievement(proofId); const receipt=await tx.wait(); return receipt.hash; }
